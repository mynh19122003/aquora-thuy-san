import 'package:flutter/material.dart';

import 'mau.dart';

const pa02 = Proposal(
  slug: '02-bento',
  tokens: Tokens(
    bg: Color(0xFFEFF2F5),
    paper: Colors.white,
    ink: Color(0xFF1D2935),
    muted: Color(0xFF42556B),
    primary: Color(0xFF233F72),
    onPrimary: Colors.white,
    soft: Color(0xFFE3EBFF),
    edge: Color(0xFF77899A),
    heading: beVietnam,
    body: beVietnam,
    radius: 22,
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
      d.gap(13),
      d.title('Việc ở ao hôm nay'),
      d.gap(12),
      IntrinsicHeight(
        child: Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          Expanded(
            flex: 6,
            child: d.panel(
              Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    d.imageBanner('ca', 85, radius: 13, alignment: const Alignment(0, .6)),
                    d.gap(12),
                    d.title('Chẩn đoán bằng ảnh', size: 23, color: d.t.onPrimary),
                    d.gap(8),
                    d.icon(Icons.arrow_outward_rounded, color: d.t.onPrimary),
                  ]),
              color: d.t.primary,
              padding: 12,
              onTap: d.diagnose,
              label: 'bento-diagnose',
            ),
          ),
          const SizedBox(width: 8),
          Expanded(
            flex: 5,
            child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
              d.toolTile(waterTool, height: 70, fill: const Color(0xFFDCEFEF)),
              d.gap(8),
              d.toolTile(feedTool, height: 67, fill: const Color(0xFFFFEBCC)),
            ]),
          ),
        ]),
      ),
      d.gap(8),
      d.linkRow(calcTool, fill: d.t.soft),
      d.gap(16),
      d.recent(),
    ];

List<Widget> _diagnosis(Design d) => [
      d.panel(
          Row(children: [
            Expanded(child: d.title('Gửi ảnh hoặc mô tả', size: 21)),
            const SizedBox(width: 8),
            SizedBox(width: 79, child: d.imageBanner('ca', 62, radius: 12)),
          ]),
          color: d.t.soft,
          padding: 10),
      d.gap(),
      d.species(card: true),
      d.gap(),
      d.upload(),
      d.gap(),
      d.symptoms(compact: true),
      d.gap(),
      d.contactFields(),
    ];

List<Widget> _result(Design d) => [
      d.panel(
          Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            d.assessmentLabel(),
            d.gap(8),
            d.condition(size: 30),
          ]),
          color: d.t.soft,
          padding: 17),
      d.gap(8),
      d.panel(d.confidence(Meter.bar), padding: 14),
      d.gap(8),
      d.panel(d.reason(), color: const Color(0xFFDCEFEF)),
      d.gap(16),
      d.recommendations(individual: true),
    ];
