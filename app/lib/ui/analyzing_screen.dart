import 'package:flutter/material.dart';
import 'package:provider/provider.dart';

import '../data/api_client.dart';
import '../data/models.dart';
import '../state/app_state.dart';
import 'widgets.dart';

/// Màn chờ trong lúc máy chủ phân tích. Khi xong tự đóng và trả về [DiagnoseResponse];
/// nếu lỗi thì trả về [ApiException]; người dùng bấm quay lại thì trả về null (huỷ).
class AnalyzingScreen extends StatefulWidget {
  const AnalyzingScreen({super.key, required this.work, this.image});

  final Future<DiagnoseResponse> work;
  final PickedImage? image;

  @override
  State<AnalyzingScreen> createState() => _AnalyzingScreenState();
}

class _AnalyzingScreenState extends State<AnalyzingScreen> {
  @override
  void initState() {
    super.initState();
    widget.work.then<void>(
      (res) {
        if (mounted && ModalRoute.of(context)?.isCurrent == true) Navigator.of(context).pop<Object>(res);
      },
      onError: (Object e) {
        if (mounted && ModalRoute.of(context)?.isCurrent == true) Navigator.of(context).pop<Object>(e);
      },
    );
  }

  @override
  Widget build(BuildContext context) {
    final count = context.select<CatalogModel, int>((m) => m.catalog?.diseases.length ?? 0);
    return Scaffold(
      body: SafeArea(
        bottom: false,
        child: PageList(maxWidth: 580, children: [
          const BrandBar(),
          const ScreenHeader('Đang phân tích', subtitle: 'Bạn có thể chờ ở màn này để xem kết quả'),
          const SizedBox(height: 12),
          Center(
            child: Semantics(
              label: 'Đang phân tích',
              liveRegion: true,
              child: SizedBox.square(
                dimension: 168,
                child: Stack(alignment: Alignment.center, children: [
                  if (!MediaQuery.disableAnimationsOf(context))
                    const SizedBox.expand(child: CircularProgressIndicator(strokeWidth: 6)),
                  if (widget.image != null)
                    SizedBox.square(
                        dimension: 140,
                        child: ClipOval(
                            child: Image.memory(widget.image!.bytes,
                                semanticLabel: 'Ảnh đã gửi để phân tích', fit: BoxFit.cover)))
                  else
                    const IconTile(Icons.biotech_outlined, size: 132),
                ]),
              ),
            ),
          ),
          const SizedBox(height: 16),
          SectionCard(
              tint: true,
              child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                CheckLine(widget.image == null ? 'Đã gửi mô tả' : 'Đã gửi ảnh'),
                const Divider(),
                ListRowH(
                    title: count == 0 ? 'Đối chiếu thư viện bệnh' : 'Đối chiếu $count bệnh trong thư viện',
                    icon: Icons.menu_book_outlined),
              ])),
        ]),
      ),
      bottomNavigationBar: BottomActionBar(
          child: SoftButton(
        onPressed: () => Navigator.of(context).pop(),
        child: const Text('Huỷ'),
      )),
    );
  }
}
