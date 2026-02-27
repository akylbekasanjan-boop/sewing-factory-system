import 'package:get_it/get_it.dart';
import 'package:injectable/injectable.dart';
import 'injection_container.config.dart';

final serviceLocator = GetIt.instance;

@InjectableInit()
Future<void> initDependencyInjection() async {
  await serviceLocator.init();
}

// Uncomment and implement when ready
// import '../../features/auth/data/datasources/auth_remote_datasource.dart';
// import '../../features/auth/data/datasources/auth_local_datasource.dart';
// import '../../features/auth/data/repositories/auth_repository_impl.dart';
// import '../../features/auth/domain/repositories/auth_repository.dart';
// import '../../features/auth/domain/usecases/login.dart';
// import '../../features/auth/domain/usecases/logout.dart';
// import '../../features/auth/domain/usecases/get_current_user.dart';
// import '../../features/auth/presentation/bloc/auth_bloc.dart';
// 
// @module
// abstract class AuthInjectableModule {
//   @lazySingleton
//   Dio get dio => Dio(BaseOptions(
//     baseUrl: 'https://api.sewing-factory.com',
//     connectTimeout: const Duration(seconds: 30),
//     receiveTimeout: const Duration(seconds: 30),
//   ));
//
//   @lazySingleton
//   AuthRemoteDatasource get authRemoteDatasource => AuthRemoteDatasourceImpl(serviceLocator());
//
//   @lazySingleton
//   AuthLocalDatasource get authLocalDatasource => AuthLocalDatasourceImpl();
//
//   @lazySingleton
//   AuthRepository get authRepository => AuthRepositoryImpl(
//         remoteDatasource: serviceLocator(),
//         localDatasource: serviceLocator(),
//       );
//
//   @factory
//   LoginUseCase get loginUseCase => LoginUseCase(serviceLocator());
//
//   @factory
//   LogoutUseCase get logoutUseCase => LogoutUseCase(serviceLocator());
//
//   @factory
//   GetCurrentUserUseCase get getCurrentUserUseCase => GetCurrentUserUseCase(serviceLocator());
//
//   @lazySingleton
//   AuthBloc get authBloc => AuthBloc(
//         loginUseCase: serviceLocator(),
//         logoutUseCase: serviceLocator(),
//         getCurrentUserUseCase: serviceLocator(),
//       );
// }