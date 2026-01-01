import { IsString, IsNumber, IsDateString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateGemDto {
    @ApiProperty()
    @IsString()
    name!: string;

    @ApiProperty()
    @IsString()
    type!: string;

    @ApiProperty()
    @IsNumber()
    weight!: number;

    @ApiProperty()
    @IsString()
    color!: string;

    @ApiProperty()
    @IsNumber()
    purchasePrice!: number;

    @ApiProperty()
    @IsDateString()
    purchaseDate!: string;
}
