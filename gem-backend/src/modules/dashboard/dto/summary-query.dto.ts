import { IsOptional, IsString, IsNumber, IsEnum } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export enum DateRange {
    CURRENT_MONTH = 'current',
    LAST_2_MONTHS = 'last2',
    LAST_3_MONTHS = 'last3',
}

export class SummaryQueryDto {
    @ApiProperty({ required: false, enum: DateRange })
    @IsOptional()
    @IsEnum(DateRange)
    range?: DateRange;

    @ApiProperty({ required: false })
    @IsOptional()
    @IsString()
    month?: string; // e.g. "2024-01"

    @ApiProperty({ required: false })
    @IsOptional()
    @Type(() => Number)
    @IsNumber()
    tripId?: number;
}
