import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
} from '@nestjs/swagger';
import { UsineWaelDaagiService } from './UsineWaelDaagi.service';
import { CreateUsineWaelDaagiDto } from './dto/create-usine-wael-daagi.dto';
import { UpdateUsineWaelDaagiDto } from './dto/update-usine-wael-daagi.dto';

@ApiTags('Usine')
@Controller('usine')
export class UsineWaelDaagiController {
  constructor(private readonly usineService: UsineWaelDaagiService) {}

  @Post('/ajouterUsine')
  @ApiOperation({ summary: 'Créer une nouvelle usine' })
  @ApiBody({ type: CreateUsineWaelDaagiDto })
  @ApiResponse({ status: 201, description: 'Usine créée avec succès' })
  @ApiResponse({ status: 400, description: 'Requête invalide' })
  create(@Body() createUsineDto: CreateUsineWaelDaagiDto) {
    return this.usineService.create(createUsineDto);
  }

  @Get('/Affichrer-tous-Usine')
  @ApiOperation({ summary: 'Récupérer toutes les usines' })
  @ApiResponse({ status: 200, description: 'Liste des usines' })
  findAll() {
    return this.usineService.findAll();
  }

  @Get('/rechercheUsine/:id')
  @ApiOperation({ summary: 'Récupérer une usine par ID' })
  @ApiParam({ name: 'id', description: 'ID de l\'usine' })
  @ApiResponse({ status: 200, description: 'Usine trouvée' })
  @ApiResponse({ status: 404, description: 'Usine non trouvée' })
  findOne(@Param('id') id: string) {
    return this.usineService.findOne(id);
  }

  @Patch('/ModifierUsine/:id')
  @ApiOperation({ summary: 'Modifier une usine' })
  @ApiParam({ name: 'id', description: 'ID de l\'usine' })
  @ApiBody({ type: UpdateUsineWaelDaagiDto })
  @ApiResponse({ status: 200, description: 'Usine modifiée avec succès' })
  @ApiResponse({ status: 404, description: 'Usine non trouvée' })
  update(
    @Param('id') id: string,
    @Body() updateUsineDto: UpdateUsineWaelDaagiDto,
  ) {
    return this.usineService.update(id, updateUsineDto);
  }

  @Delete('/SupprimerUsine/:id')
  @ApiOperation({ summary: 'Supprimer une usine' })
  @ApiParam({ name: 'id', description: 'ID de l\'usine' })
  @ApiResponse({ status: 200, description: 'Usine supprimée avec succès' })
  @ApiResponse({ status: 404, description: 'Usine non trouvée' })
  remove(@Param('id') id: string) {
    return this.usineService.remove(id);
  }
}
