import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post, Req, UseGuards } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { Request } from 'express';
import { AuthToken, JwtAuthGuard } from '../common/jwt-auth.guard';
import { Roles } from '../common/roles.decorator';
import { RolesGuard } from '../common/roles.guard';
import { CreateOrderDto, UpdateOrderDto } from './order.dto';
import { OrdersService } from './orders.service';

@ApiTags('orders')
@Controller('orders')
export class OrdersController {
  constructor(
    private readonly orders: OrdersService,
    private readonly jwt: JwtService,
  ) {}

  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Lister les commandes (admin)' })
  @ApiOkResponse({ description: 'Tableau des commandes pour la cuisine.' })
  @ApiUnauthorizedResponse({ description: 'Jeton manquant ou invalide.' })
  @ApiForbiddenResponse({ description: 'Réservé à l’administrateur.' })
  findAll() {
    return this.orders.findAll();
  }

  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Détail d’une commande (admin)' })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOkResponse({ description: 'Commande et ses lignes.' })
  @ApiNotFoundResponse({ description: 'Commande introuvable.' })
  @ApiUnauthorizedResponse({ description: 'Jeton manquant ou invalide.' })
  @ApiForbiddenResponse({ description: 'Réservé à l’administrateur.' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.orders.findOne(id);
  }

  @Post()
  @ApiOperation({ summary: 'Passer une commande. Le jeton client est facultatif.' })
  @ApiCreatedResponse({ description: 'Commande enregistrée.' })
  @ApiBadRequestResponse({ description: 'Panier vide ou corps invalide.' })
  create(@Body() dto: CreateOrderDto, @Req() request: Request) {
    return this.orders.create(dto, this.optionalUser(request));
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Changer le statut d’une commande (admin)' })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOkResponse({ description: 'Statut mis à jour.' })
  @ApiBadRequestResponse({ description: 'Statut inconnu.' })
  @ApiUnauthorizedResponse({ description: 'Jeton manquant ou invalide.' })
  @ApiForbiddenResponse({ description: 'Réservé à l’administrateur.' })
  @ApiNotFoundResponse({ description: 'Commande introuvable.' })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: UpdateOrderDto) {
    return this.orders.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Supprimer une commande (admin)' })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOkResponse({ description: 'Commande supprimée.' })
  @ApiUnauthorizedResponse({ description: 'Jeton manquant ou invalide.' })
  @ApiForbiddenResponse({ description: 'Réservé à l’administrateur.' })
  @ApiNotFoundResponse({ description: 'Commande introuvable.' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.orders.remove(id);
  }

  private optionalUser(request: Request): AuthToken | undefined {
    const header = request.headers.authorization ?? '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : '';
    if (!token) {
      return undefined;
    }
    try {
      return this.jwt.verify<AuthToken>(token);
    } catch {
      return undefined;
    }
  }
}
