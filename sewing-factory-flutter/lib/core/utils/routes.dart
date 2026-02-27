import 'package:flutter/material.dart';
import '../config/theme/app_theme.dart';

// Route names
class Routes {
  static const String splash = '/';
  static const String login = '/login';
  static const String register = '/register';
  static const String home = '/home';
  static const String dashboard = '/dashboard';
  static const String finance = '/finance';
  static const String personnel = '/personnel';
  static const String production = '/production';
  static const String qrScanner = '/qr-scanner';
  static const String settings = '/settings';
  static const String profile = '/profile';
  static const String notifications = '/notifications';
  static const String report = '/report';
  static const String materials = '/materials';
  static const String orders = '/orders';
  static const String employees = '/employees';
  static const String attendance = '/attendance';
  static const String salary = '/salary';
  static const String transactions = '/transactions';
  static const String budgets = '/budgets';
  static const String inventory = '/inventory';
  static const String performance = '/performance';
  static const String schedules = '/schedules';
}

// Route generator
Route<dynamic> onGenerateRoute(RouteSettings settings) {
  switch (settings.name) {
    case Routes.splash:
      return MaterialPageRoute(
        builder: (_) => const PlaceholderScreen(title: 'Splash Screen'),
      );
    case Routes.login:
      return MaterialPageRoute(
        builder: (_) => const PlaceholderScreen(title: 'Login Screen'),
      );
    case Routes.home:
      return MaterialPageRoute(
        builder: (_) => const PlaceholderScreen(title: 'Home Screen'),
      );
    case Routes.dashboard:
      return MaterialPageRoute(
        builder: (_) => const PlaceholderScreen(title: 'Dashboard Screen'),
      );
    case Routes.finance:
      return MaterialPageRoute(
        builder: (_) => const PlaceholderScreen(title: 'Finance Screen'),
      );
    case Routes.personnel:
      return MaterialPageRoute(
        builder: (_) => const PlaceholderScreen(title: 'Personnel Screen'),
      );
    case Routes.production:
      return MaterialPageRoute(
        builder: (_) => const PlaceholderScreen(title: 'Production Screen'),
      );
    case Routes.qrScanner:
      return MaterialPageRoute(
        builder: (_) => const PlaceholderScreen(title: 'QR Scanner Screen'),
      );
    default:
      return MaterialPageRoute(
        builder: (_) => const PlaceholderScreen(title: '404 Not Found'),
      );
  }
}

// Placeholder screen for routes not yet implemented
class PlaceholderScreen extends StatelessWidget {
  final String title;

  const PlaceholderScreen({Key? key, required this.title}) : super(key: key);

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(title),
      ),
      body: Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(
              AppIcons.dashboard,
              size: 100,
              color: AppColors.lightPrimary,
            ),
            const SizedBox(height: 24),
            Text(
              title,
              style: Theme.of(context).textTheme.displaySmall,
            ),
            const SizedBox(height: 16),
            Text(
              'Screen is under development',
              style: Theme.of(context).textTheme.bodyLarge,
            ),
          ],
        ),
      ),
    );
  }
}