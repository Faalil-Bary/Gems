import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { GemModule } from './modules/gem/gem.module';
import { AuthModule } from './modules/auth/auth.module';
import { SaleModule } from './modules/sale/sale.module';
import { PaymentModule } from './modules/payment/payment.module';
import { TripModule } from './modules/trip/trip.module';
import { DashboardModule } from './modules/dashboard/dashboard.module';
import { PrismaModule } from './prisma/prisma.module';
import { SupabaseModule } from './supabase/supabase.module';

@Module({
    imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        PrismaModule,
        AuthModule,
        GemModule,
        SaleModule,
        PaymentModule,
        TripModule,
        DashboardModule,
        SupabaseModule,
    ],
})
export class AppModule { }
