import { Module } from '@nestjs/common';
import { SaleService } from './sale.service';
import { SaleController } from './sale.controller';
import { JwtModule } from '@nestjs/jwt';

@Module({
    imports: [JwtModule],
    controllers: [SaleController],
    providers: [SaleService],
    exports: [SaleService],
})
export class SaleModule { }
