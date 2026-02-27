import 'package:intl/intl.dart';

class AppFormatters {
  // Money formatter
  static String formatMoney(dynamic amount, {String currency = 'KZT'}) {
    double value = 0.0;
    if (amount is num) {
      value = amount.toDouble();
    } else if (amount is String) {
      value = double.tryParse(amount.replaceAll(RegExp(r'[^\d.-]'), '')) ?? 0.0;
    }

    return NumberFormat.currency(
      locale: 'ru_KZ',
      symbol: currency == 'KZT' ? '₸' : currency,
      decimalDigits: 0,
    ).format(value);
  }

  // Number formatter
  static String formatNumber(dynamic value, {int decimals = 0}) {
    double numValue = 0.0;
    if (value is num) {
      numValue = value.toDouble();
    } else if (value is String) {
      numValue = double.tryParse(value) ?? 0.0;
    }

    return NumberFormat(
      '#,##0.${ '#' * decimals }',
      'ru_KZ',
    ).format(numValue);
  }

  // Date formatter
  static String formatDate(DateTime date) {
    return DateFormat('dd.MM.yyyy', 'ru').format(date);
  }

  // Date formatter with input string
  static String formatDateFromString(String dateString) {
    try {
      final date = DateTime.parse(dateString);
      return formatDate(date);
    } catch (e) {
      return dateString;
    }
  }

  // Date and time formatter
  static String formatDateTime(DateTime dateTime) {
    return DateFormat('dd.MM.yyyy, HH:mm', 'ru').format(dateTime);
  }

  // Time formatter
  static String formatTime(DateTime dateTime) {
    return DateFormat('HH:mm', 'ru').format(dateTime);
  }

  // Percentage formatter
  static String formatPercentage(double value, {int decimals = 1}) {
    return '${value.toStringAsFixed(decimals)}%';
  }

  // Phone number formatter
  static String formatPhoneNumber(String phone) {
    String formatted = phone.replaceAll(RegExp(r'[^\d]'), '');
    if (formatted.length == 11) {
      return '+${formatted.substring(0, 1)} (${formatted.substring(1, 4)}) ${formatted.substring(4, 7)}-${formatted.substring(7, 9)}-${formatted.substring(9)}';
    } else if (formatted.length == 10) {
      return '+7 (${formatted.substring(0, 3)}) ${formatted.substring(3, 6)}-${formatted.substring(6, 8)}-${formatted.substring(8)}';
    }
    return phone;
  }

  // Relative time formatter (e.g., "2 hours ago")
  static String formatRelativeTime(DateTime dateTime) {
    final now = DateTime.now();
    final difference = now.difference(dateTime);

    if (difference.inSeconds < 60) {
      return 'только что';
    } else if (difference.inMinutes < 60) {
      return '${difference.inMinutes} мин. назад';
    } else if (difference.inHours < 24) {
      return '${difference.inHours} ч. назад';
    } else if (difference.inDays < 7) {
      return '${difference.inDays} дн. назад';
    } else if (difference.inDays < 30) {
      return '${(difference.inDays / 7).floor()} нед. назад';
    } else if (difference.inDays < 365) {
      return '${(difference.inDays / 30).floor()} мес. назад';
    } else {
      return '${(difference.inDays / 365).floor()} г. назад';
    }
  }

  // Duration formatter
  static String formatDuration(Duration duration) {
    String twoDigits(int n) => n.toString().padLeft(2, '0');
    String hours = twoDigits(duration.inHours.remainder(24));
    String minutes = twoDigits(duration.inMinutes.remainder(60));
    String seconds = twoDigits(duration.inSeconds.remainder(60));

    if (duration.inHours > 0) {
      return '$hours:$minutes:$seconds';
    } else if (duration.inMinutes > 0) {
      return '$minutes:$seconds';
    } else {
      return '$seconds с';
    }
  }

  // File size formatter
  static String formatFileSize(int bytes) {
    const suffixes = ['Б', 'КБ', 'МБ', 'ГБ', 'ТБ'];
    var i = 0;
    double value = bytes.toDouble();

    while (value >= 1024 && i < suffixes.length - 1) {
      value /= 1024;
      i++;
    }

    return '${value.toStringAsFixed(2)} ${suffixes[i]}';
  }

  // Truncate text with ellipsis
  static String truncateText(String text, {int maxLength = 20}) {
    if (text.length <= maxLength) return text;
    return '${text.substring(0, maxLength)}...';
  }

  // Capitalize first letter
  static String capitalize(String text) {
    if (text.isEmpty) return text;
    return text[0].toUpperCase() + text.substring(1).toLowerCase();
  }
}

// Enum for time formats
enum TimeFormat {
  hhmm_24,
  hhmm_12,
  hmm,
}

// Extension for DateTime formatting
extension DateTimeFormatting on DateTime {
  String toFormattedDate() => AppFormatters.formatDate(this);
  String toFormattedTime() => AppFormatters.formatTime(this);
  String toFormattedDateTime() => AppFormatters.formatDateTime(this);
  String toRelativeTime() => AppFormatters.formatRelativeTime(this);
}

// Extension for Number formatting
extension NumberFormatting on num {
  String toFormattedMoney({String currency = 'KZT'}) =>
      AppFormatters.formatMoney(this, currency: currency);
  String toFormattedNumber({int decimals = 0}) =>
      AppFormatters.formatNumber(this, decimals: decimals);
  String toFormattedPercentage({int decimals = 1}) =>
      AppFormatters.formatPercentage(this.toDouble(), decimals: decimals);
}