import 'package:flutter/material.dart';

import 'mau.dart';

const pa03 = Proposal(
  slug: '03-mat-nuoc-kinh',
  tokens: Tokens(
    bg: Color(0xFFEAF4F5),
    paper: Colors.white,
    ink: Color(0xFF11313B),
    muted: Color(0xFF37545F),
    primary: Color(0xFF10556A),
    onPrimary: Colors.white,
    soft: Color(0xFFD9ECEF),
    edge: Color(0xFF62808A),
    heading: beVietnam,
    body: arimo,
    radius: 24,
    gutter: 16,
    gap: 12,
    elevation: 1,
    dock: Dock.float,
  ),
  hero: _hero,
  home: _home,
  diagnosis: _diagnosis,
  result: _result,
);

Widget _hero(Design d) => Stack(children: [
      Positioned.fill(child: d.photo('nuoc')),
      Padding(
        padding: const EdgeInsets.fromLTRB(16, 18, 16, 18),
        child: Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          Align(alignment: Alignment.centerLeft, child: d.frost(d.brand(), padding: 7, radius: 14)),
          d.gap(13),
          d.frost(
            Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
              d.title('Quan sát ao nuôi', size: 32),
              d.gap(5),
              d.text('Mở camera khi tôm, cá có dấu hiệu lạ.', color: d.t.muted),
              d.gap(11),
              d.button('Chẩn đoán bằng ảnh', Icons.center_focus_weak_rounded,
                  minHeight: Tokens.mainButton, onTap: d.diagnose),
            ]),
          ),
        ]),
      ),
    ]);

List<Widget> _home(Design d) => [
      d.gap(3),
      d.toolRows(),
      d.gap(16),
      d.recent(),
    ];

List<Widget> _diagnosis(Design d) => [
      ClipRRect(
        borderRadius: BorderRadius.circular(d.t.radius),
        child: Stack(children: [
          Positioned.fill(child: d.photo('nuoc')),
          Padding(padding: const EdgeInsets.all(10), child: d.frost(d.species(), padding: 12)),
        ]),
      ),
      d.gap(),
      d.upload(darkFrame: true),
      d.gap(),
      d.symptoms(compact: true),
      d.gap(),
      d.contactFields(),
    ];

List<Widget> _result(Design d) => [
      ClipRRect(
        borderRadius: BorderRadius.circular(d.t.radius),
        child: Stack(children: [
          Positioned.fill(child: d.photo('nuoc')),
          Padding(padding: const EdgeInsets.all(12), child: d.frost(d.assessment(card: false), padding: 14)),
        ]),
      ),
      d.gap(15),
      d.recommendations(boxed: true),
    ];
