// Ngưỡng chất lượng nước — giống trang quan-ly-nuoc.html của website.

class WaterParam {
  const WaterParam(this.key, this.label, this.unit);

  final String key, label, unit;
}

const waterParams = [
  WaterParam('temp', 'Nhiệt độ', '°C'),
  WaterParam('ph', 'pH', ''),
  WaterParam('alk', 'Kiềm', 'mg/L'),
  WaterParam('do', 'Oxy hoà tan', 'mg/L'),
  WaterParam('nh3', 'NH₃', 'mg/L'),
  WaterParam('no2', 'NO₂', 'mg/L'),
  WaterParam('sal', 'Độ mặn', '‰'),
];

/// [min tốt, max tốt, min chấp nhận, max chấp nhận]; null = không giới hạn.
const waterStandards = <String, Map<String, List<double?>>>{
  'tom-the': {'temp': [28, 32, 26, 34], 'ph': [7.5, 8.5, 7.2, 8.8], 'alk': [120, 180, 90, 220], 'do': [5, null, 4, null], 'nh3': [null, 0.1, null, 0.3], 'no2': [null, 1, null, 2], 'sal': [10, 25, 5, 35]},
  'tom-su': {'temp': [28, 30, 26, 33], 'ph': [7.5, 8.5, 7.2, 8.8], 'alk': [100, 150, 80, 200], 'do': [5, null, 4, null], 'nh3': [null, 0.1, null, 0.3], 'no2': [null, 1, null, 2], 'sal': [15, 25, 10, 35]},
  'ca-tra': {'temp': [26, 30, 24, 33], 'ph': [6.5, 8, 6, 8.5], 'alk': [60, 120, 40, 180], 'do': [3, null, 2, null], 'nh3': [null, 0.3, null, 0.5], 'no2': [null, 0.5, null, 1], 'sal': [0, 3, 0, 6]},
  'ca-ro-phi': {'temp': [25, 32, 22, 35], 'ph': [6.5, 8.5, 6, 9], 'alk': [50, 150, 30, 200], 'do': [4, null, 3, null], 'nh3': [null, 0.2, null, 0.5], 'no2': [null, 0.5, null, 1], 'sal': [0, 15, 0, 25]},
};

class WaterFix {
  const WaterFix(this.advice, this.productIds);

  final String advice;
  final List<String> productIds;
}

const waterFixes = <String, Map<String, WaterFix>>{
  'temp': {
    'low': WaterFix('Giữ mực nước sâu 1,2–1,5 m, che bạt hoặc nhà kính vào mùa lạnh, giảm thức ăn.', []),
    'high': WaterFix('Tăng mực nước, che mát một phần ao, tăng quạt khí buổi trưa, giảm ăn cữ trưa.', ['vitamin-c-25']),
  },
  'ph': {
    'low': WaterFix('Bón vôi Dolomite vào buổi tối để nâng pH và kiềm.', ['voi-dolomite']),
    'high': WaterFix('Thay 20–30% nước, cấy vi sinh xử lý nước để giảm tảo, tránh bón vôi.', ['men-vi-sinh-nuoc']),
  },
  'alk': {
    'low': WaterFix('Bón vôi Dolomite và khoáng tạt vào ban đêm, lặp lại sau 2–3 ngày đến khi đạt.', ['voi-dolomite', 'khoang-tat']),
    'high': WaterFix('Thay một phần nước ngọt, ngưng bón vôi và khoáng.', []),
  },
  'do': {
    'low': WaterFix('Bật thêm quạt khí ngay, nhất là 0–6 giờ sáng. Trường hợp nổi đầu dùng oxy viên.', ['oxy-vien']),
  },
  'nh3': {
    'high': WaterFix('Giảm 30% thức ăn, siphon đáy, dùng vi sinh xử lý đáy và Zeolite hấp thụ khí độc.', ['men-vi-sinh-day', 'zeolite-hat']),
  },
  'no2': {
    'high': WaterFix('Tăng quạt khí, cấy vi sinh xử lý nước, thay 20% nước. Bổ sung khoáng giúp giảm độc NO₂.', ['men-vi-sinh-nuoc', 'khoang-tat']),
  },
  'sal': {
    'low': WaterFix('Bổ sung khoáng tạt để bù khoáng, hạn chế thay nước ngọt.', ['khoang-tat']),
    'high': WaterFix('Cấp thêm nước ngọt từ từ, mỗi ngày giảm không quá 2–3‰.', []),
  },
};

enum Level { ok, warn, bad }

class Judgement {
  const Judgement(this.level, this.direction);

  final Level level;

  /// 'low', 'high' hoặc null khi nằm trong khoảng tối ưu.
  final String? direction;
}

Judgement judgeWater(double v, List<double?> range) {
  final [a, b, a2, b2] = range;
  bool below(double? limit) => limit != null && v < limit;
  bool above(double? limit) => limit != null && v > limit;
  if (below(a2) || above(b2)) return Judgement(Level.bad, below(a2) ? 'low' : 'high');
  if (below(a) || above(b)) return Judgement(Level.warn, below(a) ? 'low' : 'high');
  return const Judgement(Level.ok, null);
}

String formatNumber(num n) {
  final s = n == n.roundToDouble() ? n.round().toString() : n.toString();
  return s.replaceAll('.', ',');
}

String rangeText(List<double?> range) {
  final a = range[0], b = range[1];
  if (a == null) return '< ${formatNumber(b!)}';
  if (b == null) return '≥ ${formatNumber(a)}';
  return '${formatNumber(a)} – ${formatNumber(b)}';
}

double? parseNumber(String raw) => double.tryParse(raw.trim().replaceAll(',', '.'));
