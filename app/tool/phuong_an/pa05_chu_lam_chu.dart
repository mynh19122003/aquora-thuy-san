import 'package:flutter/material.dart';

import 'mau.dart';

const pa05 = Proposal(
  slug: '05-chu-lam-chu',
  tokens: Tokens(
    bg: Color(0xFFFFFFFF),
    paper: Color(0xFFF7F8FC),
    ink: Color(0xFF101D34),
    muted: Color(0xFF4B5770),
    primary: Color(0xFF2246A6),
    onPrimary: Colors.white,
    soft: Color(0xFFE7EDFF),
    edge: Color(0xFF7786A1),
    heading: lexend,
    body: arimo,
    radius: 5,
    gutter: 20,
    gap: 16,
    elevation: 0,
    titleSize: 38,
    dock: Dock.line,
  ),
  home: _home,
  diagnosis: _diagnosis,
  result: _result,
);

List<Widget> _home(Design d) => [
      d.brand(),
      d.gap(16),
      d.title('Chăm ao\nmỗi ngày', size: 46),
      d.gap(9),
      d.text('Kiểm tra tôm, cá, nước ao và lượng ăn.', size: 17, color: d.t.muted),
      d.gap(15),
      d.button('Chụp ảnh chẩn đoán', Icons.arrow_forward_rounded, minHeight: 56, onTap: d.diagnose),
      d.gap(13),
      d.toolRows(ruled: true, badge: false),
      d.gap(),
      d.recent(dense: true, ruled: true),
    ];

List<Widget> _diagnosis(Design d) => [
      d.title('Kiểm tra\ntôm, cá', size: 36),
      d.gap(12),
      d.species(step: '01'),
      d.gap(13),
      d.upload(card: false, step: '02'),
      d.gap(13),
      d.symptoms(card: false, step: '03', compact: true),
      d.gap(),
      d.contactFields(),
    ];

List<Widget> _result(Design d) => [
      d.assessmentLabel(),
      d.gap(14),
      d.condition(size: 42, color: d.t.ink),
      d.gap(12),
      d.reason(),
      d.gap(18),
      d.confidence(Meter.bar),
      d.gap(17),
      Divider(color: d.t.edge),
      d.gap(12),
      d.recommendations(line: true),
    ];
