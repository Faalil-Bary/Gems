import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { SupabaseService } from './supabase.service';
import { UploadController } from './upload.controller';
import { AuthModule } from '../modules/auth/auth.module';

@Module({
  imports: [ConfigModule, AuthModule],
  controllers: [UploadController],
  providers: [SupabaseService],
  exports: [SupabaseService],
})
export class SupabaseModule {}
