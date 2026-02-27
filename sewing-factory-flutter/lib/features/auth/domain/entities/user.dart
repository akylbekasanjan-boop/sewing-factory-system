import 'package:equatable/equatable.dart';

class User extends Equatable {
  final String id;
  final String email;
  final String phoneNumber;
  final String firstName;
  final String lastName;
  final String? middleName;
  final String role;
  final String? avatar;
  final DateTime? createdAt;
  final DateTime? updatedAt;
  final bool isActive;

  String get fullName => '$lastName $firstName ${middleName ?? ''}'.trim();

  const User({
    required this.id,
    required this.email,
    required this.phoneNumber,
    required this.firstName,
    required this.lastName,
    this.middleName,
    required this.role,
    this.avatar,
    this.createdAt,
    this.updatedAt,
    required this.isActive,
  });

  @override
  List<Object?> get props => [
        id,
        email,
        phoneNumber,
        firstName,
        lastName,
        middleName,
        role,
        avatar,
        createdAt,
        updatedAt,
        isActive,
      ];

  User copyWith({
    String? id,
    String? email,
    String? phoneNumber,
    String? firstName,
    String? lastName,
    String? middleName,
    String? role,
    String? avatar,
    DateTime? createdAt,
    DateTime? updatedAt,
    bool? isActive,
  }) {
    return User(
      id: id ?? this.id,
      email: email ?? this.email,
      phoneNumber: phoneNumber ?? this.phoneNumber,
      firstName: firstName ?? this.firstName,
      lastName: lastName ?? this.lastName,
      middleName: middleName ?? this.middleName,
      role: role ?? this.role,
      avatar: avatar ?? this.avatar,
      createdAt: createdAt ?? this.createdAt,
      updatedAt: updatedAt ?? this.updatedAt,
      isActive: isActive ?? this.isActive,
    );
  }
}