import { Module } from '@nestjs/common';
import { GemService } from './gem.service';
import { GemController } from './gem.controller';
import { JwtModule } from '@nestjs/jwt';
import { SaleModule } from '../sale/sale.module';

@Module({
    imports: [JwtModule, SaleModule],
    controllers: [GemController],
    providers: [GemService],
})
export class GemModule { }
