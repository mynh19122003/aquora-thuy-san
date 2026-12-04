import 'package:flutter/material.dart';

import 'mau.dart';

const _aqua = Color(0xFFCFF2E8);
const _blue = Color(0xFFD6E1FF);
const _mist = Color(0xFFEEF3FF);
const _pool = Color(0xFFC3E6F8);

const pa06 = Proposal(
  slug: '06-dai-mau-nuoc',
  tokens: Tokens(
    bg: Color(0xFFF0F5FF),
    paper: Colors.white,
    ink: Color(0xFF112E56),
    muted: Color(0xFF415778),
    primary: Color(0xFF134D93),
    onPrimary: Colors.white,
    soft: Color(0xFFDCEAFB),
    edge: Color(0xFF687CA4),
    heading: beVietnam,
    body: beVietnam,
    radius: 28,
    gutter: 16,
    gap: 12,
    elevation: 2,
    dock: Dock.float,
  ),
  home: _home,
  diagnosis: _diagnosis,
  result: _result,
);

Widget _mesh(Design d, Widget content) => ClipRRect(
      borderRadius: BorderRadius.circular(30),
      child: Stack(children: [
        const Positioned.fill(
          child: DecoratedBox(
            decoration: BoxDecoration(
                gradient: LinearGradient(
              begin: Alignment.topLeft,
              end: Alignment.bottomRight,
              colors: [_aqua, _mist, _blue],
            )),
          ),
        ),
        const Positioned.fill(
          child: DecoratedBox(
            decoration: BoxDecoration(
                gradient: RadialGradient(
              center: Alignment(.95, -.95),
              radius: 1.15,
              colors: [_pool, Color(0x00C3E6F8)],
            )),
          ),
        ),
        Padding(padding: const EdgeInsets.all(17), child: content),
      ]),
    );

List<Widget> _home(Design d) => [
      d.brand(),
      d.gap(12),
      _mesh(
          d,
          Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            Row(children: [
              Expanded(
                child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                  d.title('Hiểu ao nuôi', size: 36),
                  d.gap(6),
                  d.text('Kiểm tra từ ảnh tôm, cá.', color: d.t.muted),
                ]),
              ),
              const SizedBox(width: 8),
              SizedBox(
                width: 94,
                child: d.imageBanner('nuoc', 94, radius: 60),
              ),
            ]),
            d.gap(11),
            d.panel(
              Row(children: [
                d.badgeIcon(Icons.camera_alt_outlined, size: 43, radius: 22),
                const SizedBox(width: 10),
                Expanded(child: d.text('Chẩn đoán bằng ảnh', heavy: true)),
                d.icon(Icons.arrow_outward_rounded, size: 18),
              ]),
              radius: 21,
              padding: 8,
              onTap: d.diagnose,
              label: 'mesh-diagnose',
            ),
          ])),
      d.gap(12),
      d.recent(),
      d.gap(13),
      d.toolRows(badge: false),
    ];

List<Widget> _diagnosis(Design d) => [
      _mesh(
          d,
          Row(children: [
            d.badgeIcon(Icons.center_focus_weak_rounded, fill: Colors.white, size: 48, radius: 23),
            const SizedBox(width: 12),
            Expanded(child: d.title('Chụp rõ toàn thân tôm, cá', size: 21)),
          ])),
      d.gap(9),
      d.species(card: true),
      d.gap(9),
      d.upload(),
      d.gap(9),
      d.symptoms(),
      d.gap(),
      d.contactFields(),
    ];

List<Widget> _result(Design d) => [
      _mesh(
          d,
          Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            d.assessmentLabel(),
            d.gap(8),
            d.condition(size: 30),
            d.gap(12),
            d.confidence(Meter.ring),
          ])),
      d.gap(),
      d.panel(d.reason(), padding: 15),
      d.gap(),
      d.recommendations(boxed: true),
    ];
