import { IsString, IsNumber, IsOptional, IsArray, ValidateNested, IsEnum } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

enum CostType {
    CERTIFICATE = 'CERTIFICATE',
    TRAVEL = 'TRAVEL',
    OTHER = 'OTHER'
}

class AdditionalCostDto {
    @ApiProperty({ enum: CostType })
    @IsEnum(CostType)
    type!: CostType;

    @ApiProperty()
    @IsNumber()
    amount!: number;

    @ApiProperty({ required: false })
    @IsOptional()
    @IsString()
    notes?: string;
}

export class CreateSaleDto {
    @ApiProperty()
    @IsNumber()
    soldPrice!: number;

    @ApiProperty()
    @IsString()
    buyerName!: string;

    @ApiProperty({ required: false })
    @IsOptional()
    @IsNumber()
    tripId?: number;

    @ApiProperty({ required: false })
    @IsOptional()
    @IsString()
    soldDate?: string;

    @ApiProperty({ required: false })
    @IsOptional()
    paymentReceived?: boolean;

    @ApiProperty({ type: [AdditionalCostDto], required: false })
    @IsOptional()
    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => AdditionalCostDto)
    costs?: AdditionalCostDto[];
}
