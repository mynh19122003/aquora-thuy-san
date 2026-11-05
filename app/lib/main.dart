import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:shared_preferences/shared_preferences.dart';

import 'config.dart';
import 'data/api_client.dart';
import 'state/app_state.dart';
import 'theme.dart';
import 'ui/shell.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  final prefs = await SharedPreferences.getInstance();
  final api = ApiClient();

  runApp(MultiProvider(
    providers: [
      Provider<ApiClient>.value(value: api),
      ChangeNotifierProvider(create: (_) => CatalogModel(api)..load()),
      ChangeNotifierProvider(create: (_) => NavModel()),
      ChangeNotifierProvider(create: (_) => CartModel(prefs)),
      ChangeNotifierProvider(create: (_) => ProfileModel(prefs)),
      ChangeNotifierProvider(create: (_) => HistoryModel(prefs)),
    ],
    child: const AquoraApp(),
  ));
}

class AquoraApp extends StatelessWidget {
  const AquoraApp({super.key});

  @override
  Widget build(BuildContext context) => MaterialApp(
        title: appName,
        debugShowCheckedModeBanner: false,
        theme: buildTheme(),
        home: const AppShell(),
      );
}
