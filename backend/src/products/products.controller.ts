import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post, Query, UseGuards } from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { Roles } from '../common/roles.decorator';
import { RolesGuard } from '../common/roles.guard';
import { ProductDto } from './product.dto';
import { ProductsService } from './products.service';

@ApiTags('products')
@Controller('products')
export class ProductsController {
  constructor(private readonly products: ProductsService) {}

  @Get()
  @ApiOperation({ summary: 'Lister les produits, éventuellement filtrés par rayon' })
  @ApiQuery({ name: 'collection', required: false, example: 'coffee', description: 'Slug du rayon' })
  @ApiOkResponse({ description: 'Tableau de produits (id, name, description, image, prix, category).' })
  findAll(@Query('collection') collection?: string) {
    return this.products.findAll(collection);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Détail d’un produit' })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOkResponse({ description: 'Produit trouvé.' })
  @ApiBadRequestResponse({ description: 'Identifiant qui n’est pas un UUID.' })
  @ApiNotFoundResponse({ description: 'Produit introuvable.' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.products.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Créer un produit (admin)' })
  @ApiCreatedResponse({ description: 'Produit créé.' })
  @ApiBadRequestResponse({ description: 'Corps invalide.' })
  @ApiUnauthorizedResponse({ description: 'Jeton manquant ou invalide.' })
  @ApiForbiddenResponse({ description: 'Réservé à l’administrateur.' })
  @ApiNotFoundResponse({ description: 'Catégorie inconnue.' })
  create(@Body() dto: ProductDto) {
    return this.products.create(dto);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Modifier un produit (admin)' })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOkResponse({ description: 'Produit mis à jour.' })
  @ApiBadRequestResponse({ description: 'Corps ou identifiant invalide.' })
  @ApiUnauthorizedResponse({ description: 'Jeton manquant ou invalide.' })
  @ApiForbiddenResponse({ description: 'Réservé à l’administrateur.' })
  @ApiNotFoundResponse({ description: 'Produit ou catégorie introuvable.' })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: ProductDto) {
    return this.products.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Supprimer un produit (admin)' })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOkResponse({ description: 'Produit supprimé.' })
  @ApiUnauthorizedResponse({ description: 'Jeton manquant ou invalide.' })
  @ApiForbiddenResponse({ description: 'Réservé à l’administrateur.' })
  @ApiNotFoundResponse({ description: 'Produit introuvable.' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.products.remove(id);
  }
}
