import 'package:flutter/material.dart';

import 'mau.dart';

const pa01 = Proposal(
  slug: '01-xanh-ngoc',
  tokens: Tokens(
    bg: Color(0xFFF6FAFA),
    paper: Colors.white,
    ink: Color(0xFF102F36),
    muted: Color(0xFF435D63),
    primary: Color(0xFF00676A),
    onPrimary: Colors.white,
    soft: Color(0xFFDAEFEC),
    edge: Color(0xFF6D8888),
    heading: beVietnam,
    body: arimo,
    radius: 16,
    gutter: 18,
    gap: 14,
    elevation: 0,
  ),
  hero: _hero,
  home: _home,
  diagnosis: _diagnosis,
  result: _result,
);

Widget _hero(Design d) => Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
      Padding(padding: const EdgeInsets.fromLTRB(18, 5, 18, 10), child: d.brand()),
      d.imageBanner('ao', 139, radius: 0, alignment: const Alignment(0, -.17)),
    ]);

List<Widget> _home(Design d) => [
      d.gap(2),
      d.title('Chăm ao mỗi ngày', size: 32),
      d.gap(6),
      d.text('Kiểm tra tôm, cá và nước ao.', color: d.t.muted),
      d.gap(12),
      d.button('Chẩn đoán bằng ảnh', Icons.photo_camera_outlined, minHeight: Tokens.mainButton, onTap: d.diagnose),
      d.gap(14),
      IntrinsicHeight(
        child: Row(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          for (final (index, link) in otherTools.indexed) ...[
            if (index > 0) const SizedBox(width: 8),
            Expanded(child: d.toolTile(link, height: 78, withPhoto: true)),
          ],
        ]),
      ),
      d.gap(14),
      d.recent(),
    ];

List<Widget> _diagnosis(Design d) => [
      d.imageBanner('ca', 114, frame: true, alignment: const Alignment(0, .5)),
      d.gap(12),
      d.species(),
      d.gap(12),
      d.upload(),
      d.gap(12),
      d.symptoms(),
      d.gap(),
      d.contactFields(),
    ];

List<Widget> _result(Design d) => [
      d.imageBanner('ca', 111, alignment: const Alignment(0, .4)),
      d.gap(12),
      d.assessment(),
      d.gap(16),
      d.recommendations(line: true),
    ];
