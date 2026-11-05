// Model dữ liệu khớp với JSON của máy chủ (server.js). Đọc phòng thủ: thiếu trường thì dùng giá trị rỗng.

List<String> _strings(Object? v) => v is List ? v.map((e) => '$e').toList() : const [];
String _str(Object? v) => v == null ? '' : '$v';
int _int(Object? v) => v is num ? v.round() : int.tryParse('$v') ?? 0;
Map<String, dynamic> _map(Object? v) => v is Map ? v.cast<String, dynamic>() : const {};
List<Map<String, dynamic>> _maps(Object? v) => v is List ? v.whereType<Map>().map((e) => e.cast<String, dynamic>()).toList() : const [];

class Subgroup {
  const Subgroup({required this.id, required this.name, required this.species});

  final String id;
  final String name;
  final List<String> species;

  factory Subgroup.fromJson(Map<String, dynamic> j) =>
      Subgroup(id: _str(j['id']), name: _str(j['name']), species: _strings(j['species']));
}

/// Nhóm lớn: Cá (nước ngọt, nước mặn), Tôm, Ốc, Ếch.
class SpeciesGroup {
  const SpeciesGroup({required this.id, required this.name, required this.subgroups});

  final String id;
  final String name;
  final List<Subgroup> subgroups;

  List<String> get species => [for (final s in subgroups) ...s.species];

  factory SpeciesGroup.fromJson(Map<String, dynamic> j) => SpeciesGroup(
        id: _str(j['id']),
        name: _str(j['name']),
        subgroups: _maps(j['subgroups']).map(Subgroup.fromJson).toList(),
      );
}

class Disease {
  const Disease({
    required this.id,
    required this.name,
    required this.agent,
    required this.group,
    required this.species,
    required this.severity,
    required this.summary,
    required this.symptoms,
    required this.causes,
    required this.protocol,
    required this.prevention,
    required this.productIds,
  });

  final String id, name, agent, group, severity, summary;
  final List<String> species, symptoms, causes, protocol, prevention, productIds;

  factory Disease.fromJson(Map<String, dynamic> j) => Disease(
        id: _str(j['id']),
        name: _str(j['name']),
        agent: _str(j['agent']),
        group: _str(j['group']),
        species: _strings(j['species']),
        severity: _str(j['severity']),
        summary: _str(j['summary']),
        symptoms: _strings(j['symptoms']),
        causes: _strings(j['causes']),
        protocol: _strings(j['protocol']),
        prevention: _strings(j['prevention']),
        productIds: _strings(j['productIds']),
      );
}

class Product {
  const Product({
    required this.id,
    required this.name,
    required this.category,
    required this.unit,
    required this.price,
    required this.dose,
    required this.description,
  });

  final String id, name, category, unit, dose, description;
  final int price;

  factory Product.fromJson(Map<String, dynamic> j) => Product(
        id: _str(j['id']),
        name: _str(j['name']),
        category: _str(j['category']),
        unit: _str(j['unit']),
        price: _int(j['price']),
        dose: _str(j['dose']),
        description: _str(j['description']),
      );
}

class Catalog {
  Catalog({
    required this.species,
    required this.groups,
    required this.brand,
    required this.diseases,
    required this.products,
    required this.aiEnabled,
  })  : productById = {for (final p in products) p.id: p},
        diseaseById = {for (final d in diseases) d.id: d};

  final Map<String, String> species;
  final List<SpeciesGroup> groups;
  final String brand;
  final List<Disease> diseases;
  final List<Product> products;
  final bool aiEnabled;
  final Map<String, Product> productById;
  final Map<String, Disease> diseaseById;

  String speciesName(String id) => species[id] ?? id;

  List<Disease> diseasesFor(Iterable<String> speciesIds) {
    final ids = speciesIds.toSet();
    return diseases.where((d) => d.species.any(ids.contains)).toList();
  }

  /// Sản phẩm dùng cho các bệnh của nhóm loài, để lọc cửa hàng theo nhóm.
  Set<String> productIdsFor(Iterable<String> speciesIds) =>
      {for (final d in diseasesFor(speciesIds)) ...d.productIds};

  factory Catalog.fromJson(Map<String, dynamic> j) {
    final species = _map(j['species']).map((k, v) => MapEntry(k, '$v'));
    final groups = j['groups'] is List
        ? _maps(j['groups']).map(SpeciesGroup.fromJson).toList()
        : _fallbackGroups(species.keys);
    return Catalog(
      species: species,
      groups: groups,
      brand: _str(j['brand']).isEmpty ? 'aquora.vn' : _str(j['brand']),
      diseases: _maps(j['diseases']).map(Disease.fromJson).toList(),
      products: _maps(j['products']).map(Product.fromJson).toList(),
      aiEnabled: j['aiEnabled'] == true,
    );
  }

  // Máy chủ bản cũ chưa trả về "groups": tự chia theo mã loài.
  static List<SpeciesGroup> _fallbackGroups(Iterable<String> ids) => [
        SpeciesGroup(id: 'ca', name: 'Cá', subgroups: [
          Subgroup(id: 'ca-nuoc-ngot', name: 'Cá nước ngọt', species: ids.where((s) => s.startsWith('ca-')).toList()),
          const Subgroup(id: 'ca-nuoc-man', name: 'Cá nước mặn, lợ', species: []),
        ]),
        SpeciesGroup(id: 'tom', name: 'Tôm', subgroups: [
          Subgroup(id: 'tom', name: 'Tôm', species: ids.where((s) => s.startsWith('tom-')).toList()),
        ]),
        const SpeciesGroup(id: 'oc', name: 'Ốc', subgroups: [Subgroup(id: 'oc', name: 'Ốc', species: [])]),
        const SpeciesGroup(id: 'ech', name: 'Ếch', subgroups: [Subgroup(id: 'ech', name: 'Ếch', species: [])]),
      ];
}

// ---------- Chẩn đoán bệnh ----------

class Differential {
  const Differential(this.diseaseId, this.probability);

  final String diseaseId;
  final int probability;
}

class DiagnosisResult {
  const DiagnosisResult({
    required this.species,
    required this.diseaseId,
    required this.confidence,
    required this.summary,
    required this.observedSigns,
    required this.differentials,
    required this.imageQuality,
    required this.needsLabTest,
    required this.immediateActions,
    required this.photoTips,
    required this.demo,
    required this.aiError,
  });

  final String species, diseaseId, summary, imageQuality, photoTips;
  final int confidence;
  final List<String> observedSigns, immediateActions;
  final List<Differential> differentials;
  final bool needsLabTest, demo, aiError;

  factory DiagnosisResult.fromJson(Map<String, dynamic> j) => DiagnosisResult(
        species: _str(j['species']),
        diseaseId: _str(j['disease_id']),
        confidence: _int(j['confidence']).clamp(0, 100).toInt(),
        summary: _str(j['summary']),
        observedSigns: _strings(j['observed_signs']),
        differentials: _maps(j['differentials'])
            .map((d) => Differential(_str(d['disease_id']), _int(d['probability'])))
            .toList(),
        imageQuality: _str(j['image_quality']),
        needsLabTest: j['needs_lab_test'] == true,
        immediateActions: _strings(j['immediate_actions']),
        photoTips: _str(j['photo_tips']),
        demo: j['demo'] == true,
        aiError: j['aiError'] == true,
      );
}

class DiagnoseResponse {
  const DiagnoseResponse({required this.id, required this.result, required this.disease, required this.products, required this.raw});

  final String id;
  final DiagnosisResult result;
  final Disease? disease;
  final List<Product> products;
  final Map<String, dynamic> raw;

  factory DiagnoseResponse.fromJson(Map<String, dynamic> j) => DiagnoseResponse(
        id: _str(j['id']),
        result: DiagnosisResult.fromJson(_map(j['result'])),
        disease: j['disease'] is Map ? Disease.fromJson(_map(j['disease'])) : null,
        products: _maps(j['products']).map(Product.fromJson).toList(),
        raw: j,
      );
}

// ---------- Chẩn đoán nước qua ảnh ----------

class WaterReading {
  const WaterReading(this.param, this.value);

  final String param, value;
}

class WaterAiResult {
  const WaterAiResult({
    required this.imageType,
    required this.waterColor,
    required this.status,
    required this.confidence,
    required this.summary,
    required this.issues,
    required this.readings,
    required this.actions,
    required this.demo,
    required this.aiError,
  });

  final String imageType, waterColor, status, summary;
  final int confidence;
  final List<String> issues, actions;
  final List<WaterReading> readings;
  final bool demo, aiError;

  factory WaterAiResult.fromJson(Map<String, dynamic> j) => WaterAiResult(
        imageType: _str(j['image_type']),
        waterColor: _str(j['water_color']),
        status: _str(j['status']),
        confidence: _int(j['confidence']).clamp(0, 100).toInt(),
        summary: _str(j['summary']),
        issues: _strings(j['issues']),
        readings: _maps(j['readings']).map((r) => WaterReading(_str(r['param']), _str(r['value']))).toList(),
        actions: _strings(j['actions']),
        demo: j['demo'] == true,
        aiError: j['aiError'] == true,
      );
}

class WaterDiagnoseResponse {
  const WaterDiagnoseResponse({required this.id, required this.result, required this.products, required this.raw});

  final String id;
  final WaterAiResult result;
  final List<Product> products;
  final Map<String, dynamic> raw;

  factory WaterDiagnoseResponse.fromJson(Map<String, dynamic> j) => WaterDiagnoseResponse(
        id: _str(j['id']),
        result: WaterAiResult.fromJson(_map(j['result'])),
        products: _maps(j['products']).map(Product.fromJson).toList(),
        raw: j,
      );
}

// ---------- Lịch sử trên máy ----------

enum HistoryKind { disease, water }

class HistoryEntry {
  const HistoryEntry({required this.kind, required this.createdAt, required this.raw});

  final HistoryKind kind;
  final DateTime createdAt;

  /// Nguyên văn phản hồi của máy chủ, để mở lại màn kết quả.
  final Map<String, dynamic> raw;

  Map<String, dynamic> toJson() => {'kind': kind.name, 'createdAt': createdAt.toIso8601String(), 'raw': raw};

  factory HistoryEntry.fromJson(Map<String, dynamic> j) => HistoryEntry(
        kind: j['kind'] == 'water' ? HistoryKind.water : HistoryKind.disease,
        createdAt: DateTime.tryParse(_str(j['createdAt'])) ?? DateTime.now(),
        raw: _map(j['raw']),
      );
}
