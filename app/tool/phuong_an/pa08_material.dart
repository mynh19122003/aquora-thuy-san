import 'package:flutter/material.dart';

import 'mau.dart';

const _lavender = Color(0xFFE9DEFF);
const _peach = Color(0xFFFFDCCF);
const _mint = Color(0xFFD3F0DD);

const pa08 = Proposal(
  slug: '08-material',
  tokens: Tokens(
    bg: Color(0xFFFAF5FF),
    paper: Colors.white,
    ink: Color(0xFF2B1E47),
    muted: Color(0xFF574762),
    primary: Color(0xFF633DA0),
    onPrimary: Colors.white,
    soft: _lavender,
    edge: Color(0xFF857091),
    heading: lexend,
    body: beVietnam,
    radius: 32,
    gutter: 16,
    gap: 12,
    elevation: 0,
    dock: Dock.float,
  ),
  home: _home,
  diagnosis: _diagnosis,
  result: _result,
);

List<Widget> _home(Design d) => [
      d.brand(),
      d.gap(12),
      d.panel(
        Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          Row(children: [
            Expanded(child: d.title('Tôm, cá có dấu hiệu lạ?', size: 29)),
            const SizedBox(width: 8),
            _ShapeMark(d),
          ]),
          d.gap(12),
          d.button('Chẩn đoán bằng ảnh', Icons.photo_camera_outlined,
              radius: 40, minHeight: Tokens.mainButton, onTap: d.diagnose),
        ]),
        color: _lavender,
        radius: 36,
        padding: 15,
      ),
      d.gap(9),
      d.linkRow(waterTool, fill: _mint),
      d.gap(8),
      IntrinsicHeight(
          child: Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
        Expanded(child: d.toolTile(feedTool, height: 64, fill: _peach)),
        const SizedBox(width: 8),
        Expanded(child: d.toolTile(calcTool, height: 64, fill: _lavender)),
      ])),
      d.gap(13),
      d.recent(),
    ];

List<Widget> _diagnosis(Design d) => [
      d.panel(d.species(), color: _mint, padding: 13),
      d.gap(9),
      d.panel(d.upload(card: false, outlinedGallery: true), color: _lavender, padding: 14),
      d.gap(9),
      d.panel(d.symptoms(card: false), color: _peach, padding: 14),
      d.gap(),
      d.contactFields(),
    ];

List<Widget> _result(Design d) => [
      d.panel(
          Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            d.assessmentLabel(),
            d.gap(10),
            Row(children: [
              Expanded(child: d.condition(size: 29)),
              const SizedBox(width: 8),
              _ShapeMark(d),
            ]),
          ]),
          color: _lavender,
          radius: 36,
          padding: 16),
      d.gap(8),
      d.panel(d.confidence(Meter.bar), color: _mint, padding: 15),
      d.gap(8),
      d.panel(d.reason(), color: _peach, padding: 13),
      d.gap(13),
      d.recommendations(boxed: true),
    ];

class _ShapeMark extends StatelessWidget {
  const _ShapeMark(this.d);

  final Design d;

  @override
  Widget build(BuildContext context) => Transform.rotate(
        angle: -.16,
        child: Container(
          width: 67,
          height: 74,
          alignment: Alignment.center,
          decoration: const BoxDecoration(
            color: _peach,
            borderRadius: BorderRadius.only(
              topLeft: Radius.circular(38),
              topRight: Radius.circular(29),
              bottomLeft: Radius.circular(25),
              bottomRight: Radius.circular(40),
            ),
          ),
          child: d.icon(Icons.auto_awesome_outlined, size: 32),
        ),
      );
}
