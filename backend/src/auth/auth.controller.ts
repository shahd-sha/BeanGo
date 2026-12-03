import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { Request } from 'express';
import { AuthToken, JwtAuthGuard } from '../common/jwt-auth.guard';
import { LoginDto, RegisterDto } from './auth.dto';
import { AuthService } from './auth.service';

@ApiTags('auth')
@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post('register')
  @ApiOperation({ summary: 'Créer un compte client' })
  @ApiCreatedResponse({ description: 'Compte créé. Retourne le jeton JWT et le profil.' })
  @ApiBadRequestResponse({ description: 'Champs invalides, par exemple un mobile tunisien incorrect.' })
  @ApiConflictResponse({ description: 'Cet e-mail est déjà inscrit.' })
  register(@Body() dto: RegisterDto) {
    return this.auth.register(dto);
  }

  @Post('login')
  @ApiOperation({ summary: 'Connexion client ou administrateur' })
  @ApiOkResponse({ description: 'Jeton JWT et profil.' })
  @ApiUnauthorizedResponse({ description: 'Identifiants invalides.' })
  login(@Body() dto: LoginDto) {
    return this.auth.login(dto);
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Profil de l’utilisateur connecté' })
  @ApiUnauthorizedResponse({ description: 'Jeton manquant ou invalide.' })
  me(@Req() request: Request & { user: AuthToken }) {
    return {
      id: request.user.sub,
      email: request.user.email,
      fullName: request.user.fullName,
      role: request.user.role,
    };
  }
}
