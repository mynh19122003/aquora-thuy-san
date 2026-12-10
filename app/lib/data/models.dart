// Model dữ liệu khớp với JSON của máy chủ (server.js). Đọc phòng thủ: thiếu trường thì dùng giá trị rỗng.

List<String> _strings(Object? v) => v is List ? v.map((e) => '$e').toList() : const [];
String _str(Object? v) => v == null ? '' : '$v';
int _int(Object? v) => v is num ? v.round() : int.tryParse('$v') ?? 0;
Map<String, dynamic> _map(Object? v) => v is Map ? v.cast<String, dynamic>() : const {};
List<Map<String, dynamic>> _maps(Object? v) =>
    v is List ? v.whereType<Map>().map((e) => e.cast<String, dynamic>()).toList() : const [];

class Subgroup {
  const Subgroup({required this.id, required this.name, required this.species});

  final String id;
  final String name;
  final List<String> species;

  factory Subgroup.fromJson(Map<String, dynamic> j) =>
      Subgroup(id: _str(j['id']), name: _str(j['name']), species: _strings(j['species']));
}

/// Nhóm đối tượng nuôi gồm một hoặc nhiều nhóm con.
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

/// Ảnh minh hoạ do chuyên gia tải lên (ảnh bệnh, bộ ảnh chạy). [path] là đường dẫn trên máy chủ.
class MediaImage {
  const MediaImage({required this.file, this.caption = ''});

  final String file, caption;

  String get path => '/api/media/$file';

  factory MediaImage.fromJson(Map<String, dynamic> j) => MediaImage(file: _str(j['file']), caption: _str(j['caption']));
}

List<MediaImage> _images(Object? v) => _maps(v).map(MediaImage.fromJson).where((m) => m.file.isNotEmpty).toList();

/// Kinh nghiệm điều trị do kỹ thuật viên nhập và đã được xuất bản (hiện nguyên văn cho người nuôi).
class AdvisorNote {
  const AdvisorNote({required this.title, required this.content, this.author = ''});

  final String title, content, author;

  factory AdvisorNote.fromJson(Map<String, dynamic> j) =>
      AdvisorNote(title: _str(j['title']), content: _str(j['content']), author: _str(j['author']));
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
    this.advisorNotes = const [],
    this.images = const [],
  });

  final String id, name, agent, group, severity, summary;
  final List<String> species, symptoms, causes, protocol, prevention, productIds;
  final List<AdvisorNote> advisorNotes;
  final List<MediaImage> images;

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
        advisorNotes: _maps(j['advisorNotes']).map(AdvisorNote.fromJson).toList(),
        images: _images(j['images']),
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

/// Thông tin liên hệ chuyên gia và nơi nhận mẫu xét nghiệm, do máy chủ cấu hình (đổi không cần cập nhật app).
class ContactInfo {
  const ContactInfo({this.hotline = '', this.zalo = '', this.labAddress = '', this.labNote = ''});

  final String hotline, zalo, labAddress, labNote;

  factory ContactInfo.fromJson(Map<String, dynamic> j) => ContactInfo(
        hotline: _str(j['hotline']),
        zalo: _str(j['zalo']),
        labAddress: _str(j['labAddress']),
        labNote: _str(j['labNote']),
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
    this.shopEnabled = false,
    this.contact = const ContactInfo(),
    this.labThreshold = 60,
    this.galleries = const {},
    this.nutrition = const NutritionData(),
  })  : productById = {for (final p in products) p.id: p},
        diseaseById = {for (final d in diseases) d.id: d};

  final Map<String, String> species;
  final List<SpeciesGroup> groups;
  final String brand;
  final List<Disease> diseases;
  final List<Product> products;
  final bool aiEnabled;

  /// Cửa hàng, giỏ hàng: tắt mặc định (khách chưa đăng ký kinh doanh). Máy chủ bật lại bằng FEATURE_SHOP=true.
  final bool shopEnabled;
  final ContactInfo contact;

  /// Độ tin cậy từ mức này trở xuống thì gợi ý gửi mẫu xét nghiệm.
  final int labThreshold;

  /// Bộ ảnh chạy theo màn: 'home', 'diagnose', 'water'. Chuyên gia tải ảnh lên trong trang quản trị.
  final Map<String, List<MediaImage>> galleries;

  /// Bảng khẩu phần cho ăn và cẩm nang dinh dưỡng (chuyên gia sửa trong trang quản trị).
  final NutritionData nutrition;
  final Map<String, Product> productById;
  final Map<String, Disease> diseaseById;

  String speciesName(String id) => species[id] ?? id;

  List<Disease> diseasesFor(Iterable<String> speciesIds) {
    final ids = speciesIds.toSet();
    return diseases.where((d) => d.species.any(ids.contains)).toList();
  }

  /// Sản phẩm dùng cho các bệnh của nhóm loài, để lọc cửa hàng theo nhóm.
  Set<String> productIdsFor(Iterable<String> speciesIds) => {for (final d in diseasesFor(speciesIds)) ...d.productIds};

  factory Catalog.fromJson(Map<String, dynamic> j) {
    final species = _map(j['species']).map((k, v) => MapEntry(k, '$v'));
    final groups =
        j['groups'] is List ? _maps(j['groups']).map(SpeciesGroup.fromJson).toList() : _fallbackGroups(species.keys);
    return Catalog(
      species: species,
      groups: groups,
      brand: _str(j['brand']).isEmpty ? 'aquora.vn' : _str(j['brand']),
      diseases: _maps(j['diseases']).map(Disease.fromJson).toList(),
      products: _maps(j['products']).map(Product.fromJson).toList(),
      aiEnabled: j['aiEnabled'] == true,
      shopEnabled: _map(j['features'])['shop'] == true,
      contact: ContactInfo.fromJson(_map(j['contact'])),
      labThreshold: j['labThreshold'] is num ? (j['labThreshold'] as num).round() : 60,
      galleries: _map(j['galleries']).map((k, v) => MapEntry(k, _images(v))),
      nutrition: NutritionData.fromJson(_map(j['nutrition'])),
    );
  }

  // Máy chủ bản cũ chưa trả về "groups": tự chia theo mã loài.
  static List<SpeciesGroup> _fallbackGroups(Iterable<String> ids) {
    const marineFish = {'ca-mu', 'ca-chem', 'ca-bop', 'ca-keo', 'ca-chim-vay-vang', 'ca-hong', 'ca-trap'};
    const coldwaterFish = {'ca-tam', 'ca-hoi-van'};
    const crabs = {'cua-bien', 'cua-dong'};
    const shellfish = {
      'ngheu-so': 'Nghêu, sò huyết',
      'hau': 'Hàu',
      'tu-hai': 'Tu hài',
      'so-diep': 'Sò điệp',
      'vem-xanh': 'Vẹm xanh',
      'bao-ngu': 'Bào ngư',
    };
    return [
      SpeciesGroup(id: 'ca', name: 'Cá', subgroups: [
        Subgroup(
          id: 'ca-nuoc-ngot',
          name: 'Cá nước ngọt',
          species: ids
              .where((s) =>
                  s.startsWith('tram-') ||
                  (s.startsWith('ca-') && !marineFish.contains(s) && !coldwaterFish.contains(s)))
              .toList(),
        ),
        Subgroup(id: 'ca-nuoc-man', name: 'Cá biển, cá nước lợ', species: ids.where(marineFish.contains).toList()),
        if (coldwaterFish.any(ids.contains))
          Subgroup(id: 'ca-nuoc-lanh', name: 'Cá nước lạnh', species: ids.where(coldwaterFish.contains).toList()),
      ]),
      SpeciesGroup(id: 'tom', name: 'Tôm', subgroups: [
        Subgroup(id: 'tom', name: 'Tôm', species: ids.where((s) => s.startsWith('tom-')).toList()),
      ]),
      SpeciesGroup(id: 'oc', name: 'Ốc', subgroups: [
        Subgroup(id: 'oc', name: 'Ốc', species: ids.where((s) => s.startsWith('oc-')).toList()),
      ]),
      SpeciesGroup(id: 'ech', name: 'Ếch', subgroups: [
        Subgroup(id: 'ech', name: 'Ếch', species: [if (ids.contains('ech')) 'ech']),
      ]),
      if (crabs.any(ids.contains) || ids.contains('ghe-xanh'))
        SpeciesGroup(id: 'cua', name: 'Cua, ghẹ', subgroups: [
          if (crabs.any(ids.contains)) Subgroup(id: 'cua', name: 'Cua', species: ids.where(crabs.contains).toList()),
          if (ids.contains('ghe-xanh')) const Subgroup(id: 'ghe', name: 'Ghẹ', species: ['ghe-xanh']),
        ]),
      if (ids.contains('luon'))
        const SpeciesGroup(id: 'luon', name: 'Lươn', subgroups: [
          Subgroup(id: 'luon', name: 'Lươn đồng', species: ['luon']),
        ]),
      if (shellfish.keys.any(ids.contains))
        SpeciesGroup(id: 'nhuyen-the', name: 'Nhuyễn thể', subgroups: [
          for (final entry in shellfish.entries)
            if (ids.contains(entry.key)) Subgroup(id: entry.key, name: entry.value, species: [entry.key]),
        ]),
      if (ids.contains('ba-ba'))
        const SpeciesGroup(id: 'bo-sat', name: 'Bò sát', subgroups: [
          Subgroup(id: 'ba-ba', name: 'Ba ba', species: ['ba-ba']),
        ]),
    ];
  }
}

// ---------- Dinh dưỡng ----------

double _double(Object? v) => v is num ? v.toDouble() : double.tryParse('$v'.replaceAll(',', '.')) ?? 0;

/// Một mức trong bảng khẩu phần: áp dụng cho con có cỡ tới [upTo] gam.
class FeedingStage {
  const FeedingStage({required this.upTo, required this.rate, required this.meals, this.feed = '', this.protein = ''});

  final double upTo;

  /// % khối lượng thân mỗi ngày.
  final double rate;
  final int meals;
  final String feed, protein;

  factory FeedingStage.fromJson(Map<String, dynamic> j) => FeedingStage(
        upTo: _double(j['upTo']),
        rate: _double(j['rate']),
        meals: _int(j['meals']).clamp(1, 8).toInt(),
        feed: _str(j['feed']),
        protein: _str(j['protein']),
      );
}

/// Bảng khẩu phần của một loài.
class FeedingTable {
  const FeedingTable(
      {required this.stages, this.tempMin = 26, this.tempMax = 32, this.molt = false, this.check = '', this.note = ''});

  final List<FeedingStage> stages;

  /// Khoảng nhiệt độ ăn mạnh (°C).
  final double tempMin, tempMax;

  /// Loài có lột xác (tôm): có lựa chọn "đang lột xác".
  final bool molt;
  final String check, note;

  /// Mức áp dụng cho con nặng [weightG] gam (lớn hơn mức cuối thì dùng mức cuối).
  FeedingStage stageFor(double weightG) => stages.firstWhere((s) => weightG <= s.upTo, orElse: () => stages.last);

  factory FeedingTable.fromJson(Map<String, dynamic> j) {
    final t = j['temp'] is List ? (j['temp'] as List) : const [];
    final stages = _maps(j['stages']).map(FeedingStage.fromJson).where((s) => s.upTo > 0 && s.rate > 0).toList()
      ..sort((a, b) => a.upTo.compareTo(b.upTo));
    return FeedingTable(
      stages: stages,
      tempMin: t.length == 2 ? _double(t[0]) : 26,
      tempMax: t.length == 2 ? _double(t[1]) : 32,
      molt: j['molt'] == true,
      check: _str(j['check']),
      note: _str(j['note']),
    );
  }
}

/// Một bài trong cẩm nang dinh dưỡng.
class NutritionGuide {
  const NutritionGuide(
      {required this.id,
      required this.title,
      this.species = const [],
      this.summary = '',
      this.points = const [],
      this.images = const []});

  final String id, title, summary;

  /// Rỗng: dùng cho mọi loài.
  final List<String> species;
  final List<String> points;
  final List<MediaImage> images;

  bool appliesTo(String speciesId) => species.isEmpty || species.contains(speciesId);

  factory NutritionGuide.fromJson(Map<String, dynamic> j) => NutritionGuide(
        id: _str(j['id']),
        title: _str(j['title']),
        species: _strings(j['species']),
        summary: _str(j['summary']),
        points: _strings(j['points']),
        images: _images(j['images']),
      );
}

class NutritionData {
  const NutritionData({this.feeding = const {}, this.guides = const []});

  final Map<String, FeedingTable> feeding;
  final List<NutritionGuide> guides;

  factory NutritionData.fromJson(Map<String, dynamic> j) => NutritionData(
        feeding: {
          for (final e in _map(j['feeding']).entries)
            if (FeedingTable.fromJson(_map(e.value)).stages.isNotEmpty) e.key: FeedingTable.fromJson(_map(e.value)),
        },
        guides: _maps(j['guides']).map(NutritionGuide.fromJson).where((g) => g.title.isNotEmpty).toList(),
      );
}

/// AI trả lời câu hỏi dinh dưỡng.
class NutritionAnswer {
  const NutritionAnswer({
    required this.answer,
    this.tips = const [],
    this.askExpert = false,
    this.id = '',
    this.feedbackToken = '',
  });

  final String id, answer, feedbackToken;
  final List<String> tips;
  final bool askExpert;

  factory NutritionAnswer.fromJson(Map<String, dynamic> j) => NutritionAnswer(
        id: _str(j['id']),
        answer: _str(j['answer']),
        feedbackToken: _str(j['feedbackToken']),
        tips: _strings(j['tips']),
        askExpert: j['askExpert'] == true,
      );
}

// ---------- Trò chuyện ----------

typedef ChatCaseContext = ({String species, String disease, int confidence});

/// Một tin nhắn. [from]: 'user' (người nuôi), 'ai' (trợ lý AI), 'staff' (chuyên gia).
class ChatMessage {
  const ChatMessage(
      {required this.from,
      required this.text,
      this.id = '',
      this.at,
      this.by = '',
      this.feedbackToken = '',
      this.tips = const [],
      this.askExpert = false});

  final String id, from, text, by, feedbackToken;
  final DateTime? at;
  final List<String> tips;

  /// AI gợi ý chuyển sang chuyên gia.
  final bool askExpert;

  bool get mine => from == 'user';

  factory ChatMessage.fromJson(Map<String, dynamic> j) => ChatMessage(
        id: _str(j['id']),
        from: _str(j['from']),
        text: _str(j['text']),
        by: _str(j['by']),
        at: DateTime.tryParse(_str(j['at']))?.toLocal(),
      );
}

// ---------- Chẩn đoán bệnh ----------

class Differential {
  const Differential(this.diseaseId, this.probability);

  final String diseaseId;
  final int probability;
}

class OutsideCatalogDiagnosis {
  const OutsideCatalogDiagnosis({
    required this.name,
    required this.agent,
    required this.signs,
    required this.actions,
    required this.confidence,
  });

  final String name, agent;
  final List<String> signs, actions;
  final int confidence;

  static OutsideCatalogDiagnosis? fromJson(Object? value) {
    final json = _map(value);
    final name = _str(json['name']).trim();
    if (name.isEmpty) return null;
    return OutsideCatalogDiagnosis(
      name: name,
      agent: _str(json['agent']),
      signs: _strings(json['signs']),
      actions: _strings(json['actions']),
      confidence: _int(json['confidence']).clamp(0, 100).toInt(),
    );
  }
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
    this.outsideCatalog,
  });

  final String species, diseaseId, summary, imageQuality, photoTips;
  final int confidence;
  final List<String> observedSigns, immediateActions;
  final List<Differential> differentials;
  final bool needsLabTest, demo, aiError;
  final OutsideCatalogDiagnosis? outsideCatalog;

  factory DiagnosisResult.fromJson(Map<String, dynamic> j) => DiagnosisResult(
        species: _str(j['species']),
        diseaseId: _str(j['disease_id']),
        confidence: _int(j['confidence']).clamp(0, 100).toInt(),
        summary: _str(j['summary']),
        observedSigns: _strings(j['observed_signs']),
        differentials:
            _maps(j['differentials']).map((d) => Differential(_str(d['disease_id']), _int(d['probability']))).toList(),
        imageQuality: _str(j['image_quality']),
        needsLabTest: j['needs_lab_test'] == true,
        immediateActions: _strings(j['immediate_actions']),
        photoTips: _str(j['photo_tips']),
        demo: j['demo'] == true,
        aiError: j['aiError'] == true,
        outsideCatalog: j['disease_id'] == 'unknown' ? OutsideCatalogDiagnosis.fromJson(j['outside_catalog']) : null,
      );
}

class DiagnoseResponse {
  const DiagnoseResponse(
      {required this.id, required this.result, required this.disease, required this.products, required this.raw});

  final String id;
  final DiagnosisResult result;
  final Disease? disease;
  final List<Product> products;
  final Map<String, dynamic> raw;

  String get outsideCatalogNotice {
    final notice = _str(raw['outside_catalog_notice']);
    return notice.isNotEmpty ? notice : 'Chưa có trong thư viện — nhận định tham khảo của AI, cần chuyên gia xác nhận';
  }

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
  HistoryEntry({required this.kind, required this.createdAt, required this.raw, String? id})
      : id = id ?? 'h${createdAt.microsecondsSinceEpoch}';

  /// Mã để gộp lịch sử giữa các máy (mục cũ chưa có mã thì tạo từ thời điểm).
  final String id;
  final HistoryKind kind;
  final DateTime createdAt;

  /// Nguyên văn phản hồi của máy chủ, để mở lại màn kết quả.
  final Map<String, dynamic> raw;

  Map<String, dynamic> toJson() =>
      {'id': id, 'kind': kind.name, 'createdAt': createdAt.toUtc().toIso8601String(), 'raw': raw};

  factory HistoryEntry.fromJson(Map<String, dynamic> j) => HistoryEntry(
        id: _str(j['id']).isEmpty ? null : _str(j['id']),
        kind: j['kind'] == 'water' ? HistoryKind.water : HistoryKind.disease,
        createdAt: DateTime.tryParse(_str(j['createdAt']))?.toLocal() ?? DateTime.now(),
        raw: _map(j['raw']),
      );
}

// ---------- Tài khoản và ảnh đã gửi ----------

class AppUser {
  const AppUser({
    required this.id,
    required this.phone,
    this.name = '',
    this.mustChangePassword = false,
    this.chatMemory = true,
  });

  final String id, phone, name;

  /// Đang dùng mật khẩu tạm do chuyên gia đặt (khi quên mật khẩu): phải đổi mật khẩu mới trước khi dùng tiếp.
  final bool mustChangePassword, chatMemory;

  factory AppUser.fromJson(Map<String, dynamic> j) => AppUser(
        id: _str(j['id']),
        phone: _str(j['phone']),
        name: _str(j['name']),
        mustChangePassword: j['mustChangePassword'] == true,
        chatMemory: j['chatMemory'] != false,
      );

  Map<String, dynamic> toJson() => {
        'id': id,
        'phone': phone,
        'name': name,
        if (mustChangePassword) 'mustChangePassword': true,
        if (!chatMemory) 'chatMemory': false,
      };
}

/// Kết quả xét nghiệm do chuyên gia nhập cho một ca.
class LabResult {
  const LabResult({required this.labelName, this.method = '', this.note = '', this.at});

  final String labelName, method, note;
  final DateTime? at;

  factory LabResult.fromJson(Map<String, dynamic> j) => LabResult(
        labelName: _str(j['labelName']),
        method: _str(j['method']),
        note: _str(j['note']),
        at: DateTime.tryParse(_str(j['at'])),
      );
}

/// Một ca người dùng đã gửi khi đăng nhập (ảnh của tôi).
class MyCase {
  const MyCase({
    required this.id,
    required this.createdAt,
    required this.type,
    this.imagePath,
    this.aiName = '',
    this.aiConfidence,
    this.lab,
    this.description = '',
    this.status = 'moi',
    this.reply = '',
    this.replyAt,
    this.caseId = '',
  });

  final String id, type, aiName, description;

  /// Trạng thái xử lý của chuyên gia: moi, da-lien-he, dang-theo-doi, hoan-tat.
  final String status;

  /// Lời nhắn của chuyên gia cho người nuôi (rỗng nếu chưa có).
  final String reply;
  final DateTime? replyAt;

  /// Yêu cầu chuyên gia gửi kèm mã một ca chẩn đoán.
  final String caseId;

  bool get isRequest => type == 'tu-van';
  final DateTime createdAt;

  /// Đường dẫn ảnh trên máy chủ (cần token đăng nhập để tải).
  final String? imagePath;
  final int? aiConfidence;
  final LabResult? lab;

  bool get isWater => type == 'nuoc';

  factory MyCase.fromJson(Map<String, dynamic> j) {
    final ai = _map(j['ai']);
    return MyCase(
      id: _str(j['id']),
      createdAt: DateTime.tryParse(_str(j['createdAt']))?.toLocal() ?? DateTime.now(),
      type: _str(j['type']),
      imagePath: j['image'] is String ? j['image'] as String : null,
      aiName: _str(ai['name']),
      aiConfidence: ai['confidence'] is num ? (ai['confidence'] as num).round() : null,
      lab: j['lab'] is Map ? LabResult.fromJson(_map(j['lab'])) : null,
      description: _str(j['description']),
      status: _str(j['status']).isEmpty ? 'moi' : _str(j['status']),
      reply: _str(_map(j['reply'])['text']),
      replyAt: DateTime.tryParse(_str(_map(j['reply'])['at']))?.toLocal(),
      caseId: _str(j['caseId']),
    );
  }
}
