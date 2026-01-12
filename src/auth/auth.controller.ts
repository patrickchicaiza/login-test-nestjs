// src/auth/auth.controller.ts
import { Controller, Post, Body, Res, Req, Get } from '@nestjs/common';
import { AuthService } from './auth.service';
import type { Request, Response } from 'express';

// Extender la interfaz de sesión
declare module 'express-session' {
  interface Session {
    user?: {
      id: number;
      email: string;
      name: string;
      createdAt: Date;
    };
  }
}

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  async register(
    @Body() userData: { email: string; password: string; name: string },
  ) {
    return this.authService.register(userData);
  }

  @Post('login')
  async login(
    @Body() loginData: { email: string; password: string },
    @Req() req: Request,
    @Res() res: Response,
  ) {
    const user = await this.authService.validateUser(
      loginData.email,
      loginData.password,
    );

    if (!user) {
      return res.status(401).json({ message: 'Credenciales incorrectas' });
    }

    // Guardar usuario en sesión
    req.session.user = user;
    return res.json({ message: 'Login exitoso', user });
  }

  @Get('profile')
  getProfile(@Req() req: Request) {
    return req.session.user || { message: 'No hay sesión activa' };
  }

  @Post('logout')
  logout(@Req() req: Request, @Res() res: Response) {
    req.session.destroy((err) => {
      if (err) {
        return res.status(500).json({ message: 'Error al cerrar sesión' });
      }
      res.clearCookie('connect.sid');
      return res.json({ message: 'Sesión cerrada exitosamente' });
    });
  }
}