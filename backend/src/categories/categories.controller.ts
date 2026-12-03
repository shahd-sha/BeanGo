import { Body, Controller, Delete, Get, Param, ParseUUIDPipe, Patch, Post, UseGuards } from '@nestjs/common';
import {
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
import { JwtAuthGuard } from '../common/jwt-auth.guard';
import { Roles } from '../common/roles.decorator';
import { RolesGuard } from '../common/roles.guard';
import { CategoriesService } from './categories.service';
import { CategoryDto } from './category.dto';

@ApiTags('categories')
@Controller('categories')
export class CategoriesController {
  constructor(private readonly categories: CategoriesService) {}

  @Get()
  @ApiOperation({ summary: 'Lister les rayons du catalogue' })
  @ApiOkResponse({ description: 'Catégories (slug, label, kind).' })
  findAll() {
    return this.categories.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Détail d’une catégorie' })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOkResponse({ description: 'Catégorie trouvée.' })
  @ApiNotFoundResponse({ description: 'Catégorie introuvable.' })
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.categories.findOne(id);
  }

  @Post()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Créer une catégorie (admin)' })
  @ApiCreatedResponse({ description: 'Catégorie créée.' })
  @ApiUnauthorizedResponse({ description: 'Jeton manquant ou invalide.' })
  @ApiForbiddenResponse({ description: 'Réservé à l’administrateur.' })
  create(@Body() dto: CategoryDto) {
    return this.categories.create(dto);
  }

  @Patch(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Modifier une catégorie (admin)' })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOkResponse({ description: 'Catégorie mise à jour.' })
  @ApiUnauthorizedResponse({ description: 'Jeton manquant ou invalide.' })
  @ApiForbiddenResponse({ description: 'Réservé à l’administrateur.' })
  @ApiNotFoundResponse({ description: 'Catégorie introuvable.' })
  update(@Param('id', ParseUUIDPipe) id: string, @Body() dto: CategoryDto) {
    return this.categories.update(id, dto);
  }

  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('admin')
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Supprimer une catégorie (admin)' })
  @ApiParam({ name: 'id', format: 'uuid' })
  @ApiOkResponse({ description: 'Catégorie supprimée.' })
  @ApiUnauthorizedResponse({ description: 'Jeton manquant ou invalide.' })
  @ApiForbiddenResponse({ description: 'Réservé à l’administrateur.' })
  @ApiNotFoundResponse({ description: 'Catégorie introuvable.' })
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.categories.remove(id);
  }
}
