import { IsString, IsNumber, IsDateString, IsEnum, IsOptional, Min, Max, IsArray } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum AcquisitionType {
    BOUGHT = 'BOUGHT',
    CONSIGNMENT = 'CONSIGNMENT',
}

export enum PartnershipType {
    NONE = 'NONE',
    PARTNERED = 'PARTNERED',
}

export class CreateGemDto {
    @ApiProperty()
    @IsString()
    name!: string;

    @ApiProperty()
    @IsString()
    code!: string;

    @ApiProperty()
    @IsString()
    type!: string;

    @ApiProperty()
    @IsNumber()
    weight!: number;

    @ApiProperty()
    @IsString()
    color!: string;

    @ApiProperty({ enum: ['NATURAL', 'HEATED'] })
    @IsEnum(['NATURAL', 'HEATED'])
    treatment!: 'NATURAL' | 'HEATED';

    @ApiProperty({ required: false })
    @IsOptional()
    @IsString()
    description?: string;

    @ApiProperty()
    @IsNumber()
    purchasePrice!: number;

    @ApiProperty()
    @IsDateString()
    purchaseDate!: string;

    @ApiProperty({ enum: AcquisitionType })
    @IsEnum(AcquisitionType)
    acquisitionType!: AcquisitionType;

    @ApiProperty({ required: false })
    @IsOptional()
    @IsString()
    ownerName?: string;

    @ApiProperty({ enum: PartnershipType })
    @IsEnum(PartnershipType)
    partnershipType!: PartnershipType;

    @ApiProperty()
    @IsNumber()
    @Min(0)
    @Max(100)
    myPercentage!: number;

    @ApiProperty({ required: false })
    @IsOptional()
    @IsString()
    location?: string;

    @ApiProperty({ required: false, type: [String] })
    @IsOptional()
    @IsArray()
    images?: string[];

    @ApiProperty({ required: false })
    @IsOptional()
    @IsString()
    certificateImage?: string;
}
