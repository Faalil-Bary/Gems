import { IsNumber, IsPositive, IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePaymentDto {
    @ApiProperty()
    @IsNumber()
    @IsPositive()
    amount!: number;

    @ApiProperty({ required: false })
    @IsOptional()
    @IsString()
    paymentDate?: string;
}
