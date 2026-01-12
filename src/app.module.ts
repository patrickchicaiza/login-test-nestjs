// src/app.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'patrick',
      password: 'patrick', // Cambia esto
      database: 'login_test_db',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true, // Usa true solo en desarrollo
    }),
    UsersModule,
    AuthModule,
  ],
})
export class AppModule {}