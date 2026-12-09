// Tính lượng thức ăn và hệ số thức ăn (FCR). Chạy trên máy, không cần mạng (bảng khẩu phần đã có trong catalog).
//
// Quy tắc điều chỉnh khớp với bài "Giảm ăn khi thời tiết, môi trường thay đổi" trong cẩm nang gốc ở máy chủ.

import 'models.dart';

/// Điều kiện ao lúc cho ăn. Bỏ trống nhiệt độ / oxy nghĩa là không đo.
class FeedConditions {
  const FeedConditions({this.temp, this.oxygen, this.sick = false, this.molting = false, this.badWeather = false});

  final double? temp, oxygen;
  final bool sick, molting, badWeather;
}

/// Một lý do điều chỉnh lượng ăn, ví dụ "Nước lạnh: giảm 30%".
class FeedAdjust {
  const FeedAdjust(this.reason, this.factor);

  final String reason;
  final double factor;

  int get percent => ((1 - factor) * 100).round();
}

class FeedPlan {
  const FeedPlan({
    required this.biomassKg,
    required this.stage,
    required this.baseKgPerDay,
    required this.adjusts,
    required this.factor,
  });

  /// Khối lượng đàn ước tính (kg).
  final double biomassKg;
  final FeedingStage stage;

  /// Lượng ăn theo bảng, chưa điều chỉnh.
  final double baseKgPerDay;
  final List<FeedAdjust> adjusts;

  /// Hệ số nhân sau mọi điều chỉnh (0 = ngưng cho ăn).
  final double factor;

  bool get stop => factor == 0;
  double get kgPerDay => baseKgPerDay * factor;
  double get kgPerMeal => kgPerDay / stage.meals;
}

/// Giảm tối đa 70% khi nhiều điều kiện xấu cùng lúc (trừ trường hợp phải ngưng cho ăn).
const minFactor = 0.3;

/// Khối lượng đàn (kg) = số con thả × tỉ lệ sống × cỡ con.
double biomassKg({required int count, required double survivalPct, required double weightG}) =>
    count * (survivalPct.clamp(0, 100) / 100) * weightG / 1000;

List<FeedAdjust> feedAdjustments(FeedingTable t, FeedConditions c) {
  final out = <FeedAdjust>[];
  final temp = c.temp, oxy = c.oxygen;
  String n(double v) => v == v.roundToDouble() ? v.toStringAsFixed(0) : v.toStringAsFixed(1);
  if (oxy != null && oxy < 3) {
    out.add(const FeedAdjust('Oxy dưới 3 mg/L: ngưng cho ăn, sục khí ngay', 0));
  } else if (oxy != null && oxy < 4) {
    out.add(const FeedAdjust('Oxy thấp (dưới 4 mg/L)', 0.7));
  }
  if (temp != null) {
    if (temp < t.tempMin - 4) {
      out.add(FeedAdjust('Nước rất lạnh (dưới ${n(t.tempMin - 4)}°C)', 0.5));
    } else if (temp < t.tempMin) {
      out.add(FeedAdjust('Nước lạnh (dưới ${n(t.tempMin)}°C)', 0.7));
    } else if (temp > t.tempMax + 2) {
      out.add(FeedAdjust('Nước rất nóng (trên ${n(t.tempMax + 2)}°C), cho ăn lúc mát', 0.6));
    } else if (temp > t.tempMax) {
      out.add(FeedAdjust('Nước nóng (trên ${n(t.tempMax)}°C)', 0.8));
    }
  }
  if (c.sick) out.add(const FeedAdjust('Đang bệnh: giảm theo phác đồ (xem thư viện bệnh)', 0.6));
  if (c.molting && t.molt) out.add(const FeedAdjust('Tôm lột xác đồng loạt', 0.8));
  if (c.badWeather) out.add(const FeedAdjust('Mưa lớn, trời âm u', 0.8));
  return out;
}

FeedPlan planFeeding(
  FeedingTable table, {
  required int count,
  required double survivalPct,
  required double weightG,
  FeedConditions conditions = const FeedConditions(),
}) {
  final biomass = biomassKg(count: count, survivalPct: survivalPct, weightG: weightG);
  final stage = table.stageFor(weightG);
  final adjusts = feedAdjustments(table, conditions);
  var factor = adjusts.fold(1.0, (f, a) => f * a.factor);
  if (factor > 0 && factor < minFactor) factor = minFactor;
  return FeedPlan(
    biomassKg: biomass,
    stage: stage,
    baseKgPerDay: biomass * stage.rate / 100,
    adjusts: adjusts,
    factor: factor,
  );
}

/// Hiển thị khối lượng thức ăn: dưới 1 kg thì ra gam, còn lại 1 chữ số thập phân (trên 100 kg thì số nguyên).
String formatKg(double kg) {
  if (kg <= 0) return '0 kg';
  if (kg < 1) return '${(kg * 1000).round()} g';
  final s = kg >= 100 ? kg.round().toString() : kg.toStringAsFixed(1).replaceAll('.', ',');
  return '${s.endsWith(',0') ? s.substring(0, s.length - 2) : s} kg';
}

/// Số thực từ ô nhập: chấp nhận dấu phẩy thập phân và dấu chấm ngăn cách hàng nghìn ("1.200" = 1200).
double? parseNum(String v) {
  var s = v.trim().replaceAll(' ', '');
  if (s.isEmpty) return null;
  if (s.contains(',')) {
    s = s.replaceAll('.', '').replaceAll(',', '.');
  } else if (RegExp(r'^\d{1,3}(\.\d{3})+$').hasMatch(s)) {
    s = s.replaceAll('.', '');
  }
  return double.tryParse(s);
}

// ---------- Ao nuôi và nhật ký cho ăn (lưu trên máy) ----------

class FeedLog {
  FeedLog({required this.date, required this.kg, this.note = '', String? id})
      : id = id ?? '${date.microsecondsSinceEpoch}-${kg.toStringAsFixed(3)}';

  /// Mã của lần ghi, để gộp nhật ký giữa các máy không bị trùng hay mất. Bản ghi cũ chưa có mã thì tạo từ ngày và
  /// lượng (cùng một lần ghi trên hai máy cho ra cùng mã).
  final String id;
  final DateTime date;
  final double kg;
  final String note;

  Map<String, dynamic> toJson() => {'id': id, 'date': date.toUtc().toIso8601String(), 'kg': kg, 'note': note};

  factory FeedLog.fromJson(Map<String, dynamic> j) {
    final date = DateTime.tryParse('${j['date']}')?.toLocal() ?? DateTime.now();
    final kg = j['kg'] is num ? (j['kg'] as num).toDouble() : 0.0;
    final id = '${j['id'] ?? ''}';
    return FeedLog(date: date, kg: kg, note: '${j['note'] ?? ''}', id: id.isEmpty ? null : id);
  }
}

/// Một lần đo nước của ao (các chỉ tiêu theo mã trong water_standards.dart: temp, ph, alk, do, nh3, no2, sal).
class WaterLog {
  WaterLog({required this.date, required this.values, String? id}) : id = id ?? 'w${date.microsecondsSinceEpoch}';

  final String id;
  final DateTime date;
  final Map<String, double> values;

  Map<String, dynamic> toJson() => {'id': id, 'date': date.toUtc().toIso8601String(), 'values': values};

  factory WaterLog.fromJson(Map<String, dynamic> j) => WaterLog(
        id: '${j['id'] ?? ''}'.isEmpty ? null : '${j['id']}',
        date: DateTime.tryParse('${j['date']}')?.toLocal() ?? DateTime.now(),
        values: {
          for (final e in (j['values'] is Map ? (j['values'] as Map) : const {}).entries)
            if (e.value is num) '${e.key}': (e.value as num).toDouble(),
        },
      );
}

/// Một lần cân mẫu: cỡ con trung bình (g/con) và tỉ lệ sống ước tính (%).
class WeightLog {
  WeightLog({required this.date, required this.weight, required this.survival, String? id})
      : id = id ?? 'c${date.microsecondsSinceEpoch}';

  final String id;
  final DateTime date;
  final double weight, survival;

  Map<String, dynamic> toJson() =>
      {'id': id, 'date': date.toUtc().toIso8601String(), 'weight': weight, 'survival': survival};

  factory WeightLog.fromJson(Map<String, dynamic> j) => WeightLog(
        id: '${j['id'] ?? ''}'.isEmpty ? null : '${j['id']}',
        date: DateTime.tryParse('${j['date']}')?.toLocal() ?? DateTime.now(),
        weight: j['weight'] is num ? (j['weight'] as num).toDouble() : 0,
        survival: j['survival'] is num ? (j['survival'] as num).toDouble() : 100,
      );
}

/// Loại chi phí của ao (mã khớp máy chủ: src/user-data.js COST_KINDS).
const costKinds = {
  'feed': 'Thức ăn',
  'medicine': 'Thuốc, chế phẩm',
  'seed': 'Con giống',
  'power': 'Điện, nhiên liệu',
  'labor': 'Nhân công',
  'other': 'Khác',
};

/// Một khoản chi của ao (đồng).
class CostLog {
  CostLog({required this.date, required this.kind, required this.amount, this.note = '', String? id})
      : id = id ?? 'p${date.microsecondsSinceEpoch}';

  final String id;
  final DateTime date;
  final String kind;
  final double amount;
  final String note;

  String get kindLabel => costKinds[kind] ?? costKinds['other']!;

  Map<String, dynamic> toJson() =>
      {'id': id, 'date': date.toUtc().toIso8601String(), 'kind': kind, 'amount': amount, 'note': note};

  factory CostLog.fromJson(Map<String, dynamic> j) => CostLog(
        id: '${j['id'] ?? ''}'.isEmpty ? null : '${j['id']}',
        date: DateTime.tryParse('${j['date']}')?.toLocal() ?? DateTime.now(),
        kind: costKinds.containsKey(j['kind']) ? '${j['kind']}' : 'other',
        amount: j['amount'] is num ? (j['amount'] as num).toDouble() : 0,
        note: '${j['note'] ?? ''}',
      );
}

/// Tiền: 12.500.000 đ.
String formatVnd(double v) {
  final n = v.round().abs().toString();
  final b = StringBuffer();
  for (var i = 0; i < n.length; i++) {
    if (i > 0 && (n.length - i) % 3 == 0) b.write('.');
    b.write(n[i]);
  }
  return '${v < 0 ? '-' : ''}$b đ';
}

class Pond {
  Pond({
    required this.id,
    required this.name,
    required this.species,
    required this.stocked,
    required this.stockedAt,
    this.density,
    this.initialWeight = 0,
    this.survival = 100,
    double? avgWeight,
    this.weighedAt,
    List<FeedLog>? feeds,
    List<WaterLog>? water,
    List<WeightLog>? weights,
    this.harvestKg,
    this.harvestedAt,
    this.harvestSize,
    this.salePrice,
    List<CostLog>? costs,
    Set<String>? removedCostIds,
    DateTime? updatedAt,
    this.deleted = false,
    Set<String>? removedFeedIds,
  })  : avgWeight = avgWeight ?? initialWeight,
        costs = costs ?? [],
        removedCostIds = removedCostIds ?? {},
        feeds = feeds ?? [],
        water = water ?? [],
        weights = weights ?? [],
        updatedAt = updatedAt ?? DateTime.now(),
        removedFeedIds = removedFeedIds ?? {};

  final String id;
  String name, species;

  /// Số con thả.
  int stocked;
  DateTime stockedAt;

  /// Mật độ thả, con/m².
  double? density;

  /// Cỡ con lúc thả (g/con), để tính phần khối lượng tăng thêm.
  double initialWeight;

  /// Tỉ lệ sống ước tính (%) và cỡ con lần cân mẫu gần nhất (g/con).
  double survival, avgWeight;
  DateTime? weighedAt;
  final List<FeedLog> feeds;

  /// Các lần đo nước, mới nhất trước (tối đa 60).
  final List<WaterLog> water;

  /// Các lần cân mẫu, mới nhất trước (tối đa 60): dùng cho biểu đồ tăng trưởng.
  final List<WeightLog> weights;
  double? harvestKg;
  DateTime? harvestedAt;

  /// Cỡ lúc thu hoạch (con/kg) và giá bán (đồng/kg), không bắt buộc.
  double? harvestSize, salePrice;

  /// Các khoản chi, mới nhất trước; và mã các khoản đã xoá (để đồng bộ không làm chúng quay lại).
  final List<CostLog> costs;
  final Set<String> removedCostIds;

  /// Lần sửa cuối (để gộp giữa các máy: bản mới hơn thắng), ao đã xoá (giữ dấu xoá để máy khác không làm sống lại),
  /// và các lần ghi thức ăn đã xoá.
  DateTime updatedAt;
  bool deleted;
  final Set<String> removedFeedIds;

  bool get harvested => harvestKg != null;
  double get totalFeedKg => feeds.fold(0, (s, f) => s + f.kg);
  double get totalCost => costs.fold(0, (s, c) => s + c.amount);

  /// Tỉ lệ sống thực tế khi thu hoạch (%) = sản lượng × cỡ (con/kg) ÷ số con thả.
  double? get actualSurvival {
    final kg = harvestKg, size = harvestSize;
    if (kg == null || size == null || size <= 0 || stocked <= 0) return null;
    return (kg * size / stocked * 100).clamp(0, 100).toDouble();
  }

  /// Doanh thu = sản lượng × giá bán; lãi = doanh thu − tổng chi phí; giá thành = tổng chi phí ÷ sản lượng.
  double? get revenue => harvestKg != null && salePrice != null ? harvestKg! * salePrice! : null;
  double? get profit => revenue == null ? null : revenue! - totalCost;
  double? get costPerKg => harvestKg != null && harvestKg! > 0 && totalCost > 0 ? totalCost / harvestKg! : null;

  /// Ngày nuôi tính tới hôm nay (hoặc tới ngày thu hoạch).
  int daysOfCulture([DateTime? now]) {
    final end = harvestedAt ?? now ?? DateTime.now();
    final d =
        DateTime(end.year, end.month, end.day).difference(DateTime(stockedAt.year, stockedAt.month, stockedAt.day));
    return d.inDays + 1;
  }

  double get initialBiomassKg => stocked * initialWeight / 1000;
  double get biomassNowKg => biomassKg(count: stocked, survivalPct: survival, weightG: avgWeight);

  /// FCR = tổng thức ăn ÷ khối lượng tăng thêm. Đã thu hoạch thì dùng sản lượng thực, chưa thì dùng ước tính.
  double? get fcr {
    final gain = (harvestKg ?? biomassNowKg) - initialBiomassKg;
    if (gain <= 0 || totalFeedKg <= 0) return null;
    return totalFeedKg / gain;
  }

  /// Lượng đã ghi trong ngày [day].
  double fedOn(DateTime day) => feeds
      .where((f) => f.date.year == day.year && f.date.month == day.month && f.date.day == day.day)
      .fold(0, (s, f) => s + f.kg);

  Map<String, dynamic> toJson() => {
        'id': id,
        'name': name,
        'species': species,
        'stocked': stocked,
        if (density != null) 'density': density,
        'stockedAt': stockedAt.toUtc().toIso8601String(),
        'initialWeight': initialWeight,
        'survival': survival,
        'avgWeight': avgWeight,
        'weighedAt': weighedAt?.toUtc().toIso8601String(),
        'feeds': feeds.map((f) => f.toJson()).toList(),
        'water': water.map((w) => w.toJson()).toList(),
        'weights': weights.map((w) => w.toJson()).toList(),
        'harvestKg': harvestKg,
        'harvestedAt': harvestedAt?.toUtc().toIso8601String(),
        'harvestSize': harvestSize,
        'salePrice': salePrice,
        'costs': costs.map((c) => c.toJson()).toList(),
        'removedCostIds': removedCostIds.toList(),
        'updatedAt': updatedAt.toUtc().toIso8601String(),
        'deleted': deleted,
        'removedFeedIds': removedFeedIds.toList(),
      };

  factory Pond.fromJson(Map<String, dynamic> j) {
    double d(Object? v, double def) => v is num ? v.toDouble() : def;
    return Pond(
      id: '${j['id']}',
      name: '${j['name'] ?? ''}',
      species: '${j['species'] ?? ''}',
      stocked: j['stocked'] is num ? (j['stocked'] as num).round() : 0,
      density: j['density'] is num ? (j['density'] as num).toDouble() : null,
      stockedAt: DateTime.tryParse('${j['stockedAt']}')?.toLocal() ?? DateTime.now(),
      initialWeight: d(j['initialWeight'], 0),
      survival: d(j['survival'], 100),
      avgWeight: d(j['avgWeight'], d(j['initialWeight'], 0)),
      weighedAt: DateTime.tryParse('${j['weighedAt']}')?.toLocal(),
      feeds: (j['feeds'] is List ? j['feeds'] as List : const [])
          .whereType<Map>()
          .map((e) => FeedLog.fromJson(e.cast<String, dynamic>()))
          .toList(),
      water: (j['water'] is List ? j['water'] as List : const [])
          .whereType<Map>()
          .map((e) => WaterLog.fromJson(e.cast<String, dynamic>()))
          .toList(),
      weights: (j['weights'] is List ? j['weights'] as List : const [])
          .whereType<Map>()
          .map((e) => WeightLog.fromJson(e.cast<String, dynamic>()))
          .toList(),
      harvestKg: j['harvestKg'] is num ? (j['harvestKg'] as num).toDouble() : null,
      harvestedAt: DateTime.tryParse('${j['harvestedAt']}')?.toLocal(),
      harvestSize: j['harvestSize'] is num ? (j['harvestSize'] as num).toDouble() : null,
      salePrice: j['salePrice'] is num ? (j['salePrice'] as num).toDouble() : null,
      costs: (j['costs'] is List ? j['costs'] as List : const [])
          .whereType<Map>()
          .map((e) => CostLog.fromJson(e.cast<String, dynamic>()))
          .toList(),
      removedCostIds: {for (final x in (j['removedCostIds'] is List ? j['removedCostIds'] as List : const [])) '$x'},
      updatedAt: DateTime.tryParse('${j['updatedAt']}')?.toLocal(),
      deleted: j['deleted'] == true,
      removedFeedIds: {for (final x in (j['removedFeedIds'] is List ? j['removedFeedIds'] as List : const [])) '$x'},
    );
  }
}

/// Tóm tắt ao để gửi kèm chẩn đoán (AI và chuyên gia có thêm dữ kiện): loài, ngày nuôi, mật độ, cỡ con, lượng ăn
/// 3 ngày gần nhất, lần đo nước gần nhất (trong 7 ngày). [labels] là tên chỉ tiêu nước theo mã.
String pondSummary(Pond p, String speciesName, Map<String, String> labels, {DateTime? now}) {
  final today = now ?? DateTime.now();
  String n(double v) => formatKg(v).replaceAll(' kg', '');
  String d(DateTime x) => '${x.day.toString().padLeft(2, '0')}/${x.month.toString().padLeft(2, '0')}';
  final parts = <String>[
    'Ao "${p.name}", $speciesName',
    'ngày nuôi ${p.daysOfCulture(today)}',
    'thả ${p.stocked} con, tỉ lệ sống ước ${p.survival.round()}%',
    if (p.avgWeight > 0)
      'cỡ ${p.avgWeight.toStringAsFixed(p.avgWeight < 10 ? 1 : 0).replaceAll('.', ',')} g/con${p.weighedAt != null ? ' (cân ${d(p.weighedAt!)})' : ''}',
  ];
  final days = [for (var i = 0; i < 3; i++) DateTime(today.year, today.month, today.day).subtract(Duration(days: i))];
  final fed = [for (final day in days) p.fedOn(day)];
  if (fed.any((v) => v > 0)) parts.add('thức ăn 3 ngày gần nhất (hôm nay trước): ${fed.map(n).join('; ')} kg');
  final w = p.water.where((x) => today.difference(x.date).inDays <= 7).firstOrNull;
  if (w != null && w.values.isNotEmpty) {
    parts.add(
        'nước đo ${d(w.date)}: ${w.values.entries.map((e) => '${labels[e.key] ?? e.key} ${e.value.toString().replaceAll('.', ',')}').join(', ')}');
  }
  return parts.join('; ');
}
