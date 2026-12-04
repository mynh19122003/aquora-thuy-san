import 'package:flutter/material.dart';

import 'mau.dart';

const pa04 = Proposal(
  slug: '04-dem-ao',
  tokens: Tokens(
    bg: Color(0xFF0E1D29),
    paper: Color(0xFF172B39),
    ink: Color(0xFFF4FCFC),
    muted: Color(0xFFBDCED8),
    primary: Color(0xFF84EACD),
    onPrimary: Color(0xFF092821),
    soft: Color(0xFF254452),
    edge: Color(0xFF859DA8),
    heading: lexend,
    body: beVietnam,
    radius: 14,
    gutter: 17,
    gap: 12,
    elevation: 0,
    dark: true,
    dock: Dock.line,
  ),
  home: _home,
  diagnosis: _diagnosis,
  result: _result,
);

List<Widget> _home(Design d) => [
      d.brand(),
      d.gap(12),
      d.title('Kiểm tra ao nuôi', size: 33),
      d.gap(7),
      d.text('Gửi ảnh khi tôm, cá có dấu hiệu lạ.', color: d.t.muted),
      d.gap(13),
      d.imageBanner('nuoc', 96, frame: true, radius: 12),
      d.gap(10),
      d.button('Chẩn đoán bằng ảnh', Icons.photo_camera_outlined, minHeight: Tokens.mainButton, onTap: d.diagnose),
      d.gap(12),
      d.toolRows(ruled: true, badge: false),
      d.gap(12),
      d.recent(dense: true, ruled: true),
    ];

List<Widget> _diagnosis(Design d) => [
      d.species(),
      d.gap(10),
      d.upload(darkFrame: true),
      d.gap(10),
      d.symptoms(),
      d.gap(),
      d.contactFields(),
    ];

List<Widget> _result(Design d) => [
      d.assessment(centered: true, fill: d.t.paper),
      d.gap(17),
      d.recommendations(individual: true),
    ];
