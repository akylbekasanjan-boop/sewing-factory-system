// API Constants
class ApiConstants {
  static const String baseUrl = 'https://api.sewing-factory.com';
  static const String apiVersion = '/v1';

  // Endpoints
  static const String login = '/auth/login';
  static const String register = '/auth/register';
  static const String logout = '/auth/logout';
  static const String refreshToken = '/auth/refresh';
  static const String resetPassword = '/auth/reset-password';

  // Endpoints - Finance
  static const String transactions = '/transactions';
  static const String budgets = '/budgets';
  static const String reports = '/reports';

  // Endpoints - Personnel
  static const String employees = '/employees';
  static const String attendance = '/attendance';
  static const String salary = '/salary';
  static const String schedules = '/schedules';

  // Endpoints - Production
  static const String products = '/products';
  static const String orders = '/orders';
  static const String materials = '/materials';
  static const String inventory = '/inventory';
  static const String performance = '/performance';

  // Timeouts
  static const Duration connectTimeout = Duration(seconds: 30);
  static const Duration receiveTimeout = Duration(seconds: 30);
  static const Duration sendTimeout = Duration(seconds: 30);
}

// Storage Keys
class StorageKeys {
  static const String accessToken = 'access_token';
  static const String refreshToken = 'refresh_token';
  static const String userId = 'user_id';
  static const String userName = 'user_name';
  static const String userRole = 'user_role';
  static const String themeMode = 'theme_mode';
  static const String language = 'language';
  static const String lastSync = 'last_sync';
  static const String isLoggedIn = 'is_logged_in';
}

// App Constants
class AppConstants {
  static const String appName = 'Sewing Factory';
  static const String appVersion = '1.0.0';

  // Pagination
  static const int defaultPageSize = 20;
  static const int maxPageSize = 100;

  // Animation durations
  static const Duration defaultAnimationDuration = Duration(milliseconds: 300);
  static const Duration fastAnimationDuration = Duration(milliseconds: 150);
  static const Duration slowAnimationDuration = Duration(milliseconds: 600);

  // Debounce times
  static const Duration searchDebounceTime = Duration(milliseconds: 500);
  static const Duration autoSaveDebounceTime = Duration(milliseconds: 1000);
}

// Product Categories
class ProductCategories {
  static const List<String> all = [
    'Аксессуары',
    'Сумки',
    'Рюкзаки',
    'Кошельки',
    'Перчатки',
    'Пояса',
    'Ремни',
    'Портфели',
  ];
}

// Workshop Types
class WorkshopTypes {
  static const List<String> all = [
    'Раскройный цех',
    'Пошивочный цех №1',
    'Пошивочный цех №2',
    'Сборочный цех',
    'Упаковочный цех',
    'Склад',
  ];
}

// Employee Positions
class EmployeePositions {
  static const List<String> all = [
    'Директор',
    'Начальник цеха',
    'Бригадир',
    'Мастер пошива',
    'Закройщик',
    'Швея',
    'Сборщик изделий',
    'Упаковщик',
    'Контролер качества',
    'Менеджер',
    'Бухгалтер',
    'Уборщик',
  ];
}

// Finance Categories
class FinanceCategories {
  static const List<String> income = [
    'Продажи',
    'Услуги',
    'Прочее',
  ];

  static const List<String> expense = [
    'Материалы',
    'Зарплата',
    'Электричество',
    'Аренда',
    'Реклама',
    'Оборудование',
    'Прочее',
  ];
}

// Payment Methods
class PaymentMethods {
  static const List<String> all = [
    'Наличные',
    'Безналичный',
    'Карта',
    'Перевод',
  ];
}

// Order Statuses
class OrderStatus {
  static const String pending = 'pending';
  static const String inProgress = 'in-progress';
  static const String cutting = 'cutting';
  static const String sewing = 'sewing';
  static const String assembly = 'assembly';
  static const String qc = 'qc';
  static const String completed = 'completed';
  static const String cancelled = 'cancelled';

  static const Map<String, String> labels = {
    pending: 'В ожидании',
    inProgress: 'В процессе',
    cutting: 'Раскраивание',
    sewing: 'Шитьё',
    assembly: 'Сборка',
    qc: 'Проверка качества',
    completed: 'Завершен',
    cancelled: 'Отменен',
  };
}

// Employee Statuses
class EmployeeStatus {
  static const String active = 'active';
  static const String onVacation = 'on-vacation';
  static const String onSickLeave = 'on-sick-leave';
  static const String inactive = 'inactive';

  static const Map<String, String> labels = {
    active: 'Активен',
    onVacation: 'В отпуске',
    onSickLeave: 'На больничном',
    inactive: 'Неактивен',
  };
}

// Attendance Status
class AttendanceStatus {
  static const String present = 'present';
  static const String absent = 'absent';
  static const String late = 'late';
  static const String onVacation = 'on-vacation';
  static const String onSickLeave = 'on-sick-leave';

  static const Map<String, String> labels = {
    present: 'Присутствует',
    absent: 'Отсутствует',
    late: 'Опоздал',
    onVacation: 'Отпуск',
    onSickLeave: 'Больничный',
  };
}

// Transaction Status
class TransactionStatus {
  static const String completed = 'completed';
  static const String pending = 'pending';
  static const String cancelled = 'cancelled';

  static const Map<String, String> labels = {
    completed: 'Выполнен',
    pending: 'В ожидании',
    cancelled: 'Отменен',
  };
}

// Material Units
class MaterialUnits {
  static const List<String> all = [
    'кг',
    'шт',
    'м',
    'м²',
    'рулон',
    'упаковка',
  ];
}

// Report Types
class ReportTypes {
  static const List<String> all = [
    'Ежедневный',
    'Еженедельный',
    'Ежемесячный',
    'Ежегодный',
    'Периодический',
  ];
}

// Export Formats
class ExportFormats {
  static const String pdf = 'PDF';
  static const String excel = 'Excel';
  static const String csv = 'CSV';
}

// Priority Levels
class Priority {
  static const String low = 'low';
  static const String medium = 'medium';
  static const String high = 'high';
  static const String urgent = 'urgent';

  static const Map<String, String> labels = {
    low: 'Низкий',
    medium: 'Средний',
    high: 'Высокий',
    urgent: 'Срочный',
  };
}

// Notification Types
class NotificationTypes {
  static const String info = 'info';
  static const String warning = 'warning';
  static const String error = 'error';
  static const String success = 'success';
}

// Error Messages
class ErrorMessages {
  static const String networkError = 'Ошибка сети. Проверьте интернет-соединение';
  static const String serverError = 'Ошибка сервера. Попробуйте позже';
  static const String unauthorized = 'Не авторизован. Войдите снова';
  static const String forbidden = 'Доступ запрещен';
  static const String notFound = 'Данные не найдены';
  static const String validationError = 'Ошибка валидации данных';
  static const String unknownError = 'Неизвестная ошибка';
  static const String cacheError = 'Ошибка кэша';
  static const String timeoutError = 'Превышено время ожидания';
}

// Success Messages
class SuccessMessages {
  static const String dataSaved = 'Данные успешно сохранены';
  static const String dataDeleted = 'Данные успешно удалены';
  static const String dataUpdated = 'Данные успешно обновлены';
  static const String loginSuccess = 'Успешный вход';
  static const String logoutSuccess = 'Успешный выход';
  static const String exportSuccess = 'Данные успешно экспортированы';
  static const String importSuccess = 'Данные успешно импортированы';
}

// Validation Messages
class ValidationMessages {
  static const String requiredField = 'Это поле обязательно';
  static const String invalidEmail = 'Неверный email';
  static const String invalidPhone = 'Неверный номер телефона';
  static const String passwordTooShort = 'Пароль должен быть минимум 8 символов';
  static const String passwordsNotMatch = 'Пароли не совпадают';
  static const String invalidNumber = 'Неверное число';
  static const String invalidDate = 'Неверная дата';
  static const String invalidUrl = 'Неверный URL';
}

// Supported Languages
class SupportedLanguages {
  static const List<String> all = [
    'ru',
    'kk',
    'en',
  ];

  static const Map<String, String> labels = {
    'ru': 'Русский',
    'kk': 'Қазақша',
    'en': 'English',
  };
}