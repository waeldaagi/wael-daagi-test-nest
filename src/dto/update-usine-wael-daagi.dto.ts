import { ApiPropertyOptional } from '@nestjs/swagger';

export class UpdateUsineWaelDaagiDto {
  @ApiPropertyOptional({
    example: 'Usine Textile Tunis',
    description: 'Nom de l\'usine',
  })
  nom?: string;

  @ApiPropertyOptional({
    example: '2020-01-15',
    description: 'Date de construction de l\'usine',
    type: String,
    format: 'date-time',
  })
  dateConstruction?: Date;

  @ApiPropertyOptional({
    example: true,
    description: 'Statut de l\'usine (active ou non)',
  })
  Status?: boolean;

  @ApiPropertyOptional({
    example: 150,
    description: 'Nombre d\'employés',
  })
  nbrEmployee?: number;
}
