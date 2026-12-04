import 'package:flutter/material.dart';

import 'mau.dart';

const _bubble = Color(0xFF172E57);

const pa10 = Proposal(
  slug: '10-tro-ly',
  tokens: Tokens(
    bg: Color(0xFFF1F5FC),
    paper: Colors.white,
    ink: Color(0xFF142C4D),
    muted: Color(0xFF465A76),
    primary: Color(0xFF2454A5),
    onPrimary: Colors.white,
    soft: Color(0xFFDFEAFC),
    edge: Color(0xFF7489A8),
    heading: lexend,
    body: arimo,
    radius: 23,
    gutter: 16,
    gap: 12,
    elevation: 1,
    dock: Dock.bar,
  ),
  home: _home,
  diagnosis: _diagnosis,
  result: _result,
);

Widget _composer(Design d) => d.panel(
      Row(children: [
        Expanded(
            child: TextFormField(
          style: TextStyle(fontFamily: d.t.body, color: d.t.ink, fontSize: 16),
          textInputAction: TextInputAction.send,
          onFieldSubmitted: (_) => d.diagnose(),
          decoration: InputDecoration(
            labelText: 'Mô tả dấu hiệu',
            labelStyle: TextStyle(color: d.t.muted),
            border: InputBorder.none,
            focusedBorder: UnderlineInputBorder(borderSide: BorderSide(color: d.t.primary, width: 2)),
            contentPadding: const EdgeInsets.fromLTRB(5, 2, 8, 3),
          ),
        )),
        d.iconButton('Mở chẩn đoán', Icons.arrow_upward_rounded, d.diagnose),
      ]),
      padding: 7,
      radius: 22,
    );

List<Widget> _home(Design d) => [
      d.brand(),
      d.gap(13),
      d.panel(
        Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
          d.title('Hôm nay ao của\nanh/chị thế nào?', size: 29, color: Colors.white),
          d.gap(7),
          d.text('Mô tả dấu hiệu hoặc bắt đầu bằng ảnh.', color: const Color(0xFFDCE8FF)),
          d.gap(10),
          _composer(d),
        ]),
        color: _bubble,
        radius: 26,
      ),
      d.gap(9),
      d.button('Chẩn đoán bằng ảnh', Icons.add_a_photo_outlined, minHeight: Tokens.mainButton, onTap: d.diagnose),
      d.gap(10),
      d.toolRows(badge: false),
      d.gap(13),
      d.recent(dense: true),
    ];

List<Widget> _diagnosis(Design d) => [
      d.panel(
        Row(children: [
          d.badgeIcon(Icons.auto_awesome_outlined, size: 36),
          const SizedBox(width: 10),
          Expanded(child: d.text('Bạn đang nuôi loài nào? Có ảnh thì gửi kèm để dễ xem dấu hiệu.')),
        ]),
        color: d.t.soft,
        padding: 11,
      ),
      d.gap(9),
      d.species(),
      d.gap(9),
      d.upload(),
      d.gap(9),
      d.symptoms(compact: true),
      d.gap(),
      d.contactFields(),
    ];

List<Widget> _result(Design d) => [
      Align(
        alignment: Alignment.centerRight,
        child: d.panel(d.text('Tôm có đốm trắng, ăn ít.', heavy: true), color: d.t.soft, radius: 28, padding: 12),
      ),
      d.gap(12),
      d.panel(
          Column(crossAxisAlignment: CrossAxisAlignment.stretch, children: [
            d.assessmentLabel(),
            d.gap(8),
            d.condition(size: 29),
            d.gap(9),
            d.reason(),
            d.gap(13),
            d.confidence(Meter.bar),
            d.gap(14),
            d.recommendations(line: true),
          ]),
          padding: 16),
    ];
