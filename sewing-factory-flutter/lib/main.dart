import 'package:flutter/material.dart';
import 'package:flutter_bloc/flutter_bloc.dart';
import 'package:flutter_screenutil/flutter_screenutil.dart';
import 'package:firebase_core/firebase_core.dart';
import 'package:hive_flutter/hive_flutter.dart';
import 'core/config/theme/app_theme.dart';
import 'core/di/dependency_injection.dart';
import 'core/utils/routes.dart';
import 'features/auth/presentation/bloc/auth_bloc.dart';
import 'features/dashboard/presentation/bloc/dashboard_bloc.dart';
import 'features/finance/presentation/bloc/finance_bloc.dart';
import 'features/personnel/presentation/bloc/personnel_bloc.dart';
import 'features/production/presentation/bloc/production_bloc.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();

  // Initialize Firebase
  await Firebase.initializeApp();

  // Initialize Hive for local storage
  await Hive.initFlutter();

  await Hive.openBox('userBox');
  await Hive.openBox('settingsBox');

  // Initialize dependency injection
  await initDependencyInjection();

  runApp(const SewingFactoryApp());
}

class SewingFactoryApp extends StatelessWidget {
  const SewingFactoryApp({Key? key}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return MultiBlocProvider(
      providers: [
        BlocProvider(create: (_) => serviceLocator<AuthBloc>()),
        BlocProvider(create: (_) => serviceLocator<DashboardBloc>()),
        BlocProvider(create: (_) => serviceLocator<FinanceBloc>()),
        BlocProvider(create: (_) => serviceLocator<PersonnelBloc>()),
        BlocProvider(create: (_) => serviceLocator<ProductionBloc>()),
      ],
      child: ScreenUtilInit(
        designSize: const Size(375, 812),
        minTextAdapt: true,
        splitScreenMode: true,
        builder: (context, child) {
          return MaterialApp(
            title: 'Sewing Factory Management',
            debugShowCheckedModeBanner: false,
            theme: AppTheme.lightTheme,
            darkTheme: AppTheme.darkTheme,
            themeMode: ThemeMode.system,
            initialRoute: Routes.splash,
            onGenerateRoute: Routes.onGenerateRoute,
          );
        },
      ),
    );
  }
}