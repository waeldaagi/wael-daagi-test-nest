import { Entity, Column, PrimaryGeneratedColumn, BeforeInsert, AfterLoad, ObjectIdColumn, ObjectId } from 'typeorm';
import { Min, Max } from 'class-validator';
@Entity()
export class UsineWaelDaagi {
    @ObjectIdColumn()
    id: ObjectId;
    @Column()
    nom: string;
    @Column()
    dateConstruction: Date;
    @Column()
    Status: boolean;
   @Column()
    @Min(1)
    @Max(100)
    nbrEmployee: number;
}