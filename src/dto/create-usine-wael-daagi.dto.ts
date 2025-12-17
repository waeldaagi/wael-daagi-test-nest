import { ApiProperty } from '@nestjs/swagger';
import { Max } from 'class-validator';

export class CreateUsineWaelDaagiDto {
  @ApiProperty({
    example: 'Usine Textile Tunis',
    description: 'Nom de l\'usine',
  })
  nom: string;

  @ApiProperty({
    example: '2020-01-15',
    description: 'Date de construction de l\'usine',
    type: String,
    format: 'date-time',
  })
  dateConstruction: Date;

  @ApiProperty({
    example: true,
    description: 'Statut de l\'usine (active ou non)',
  })
  Status: boolean;

  @ApiProperty({
    example: 150,
    description: 'Nombre d\'employés',
  })
  @Max(100)
  nbrEmployee: number;
}
