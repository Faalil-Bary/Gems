import { Controller, Post, UseInterceptors, UploadedFile, UploadedFiles, Body, UseGuards, Req } from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { ApiTags, ApiConsumes, ApiBody, ApiBearerAuth } from '@nestjs/swagger';
import { SupabaseService } from './supabase.service';
import { JwtAuthGuard } from '../modules/auth/guards/jwt-auth.guard';
import { Request } from 'express';
import {AuthRequest} from "../modules/auth/dto/auth-request.interface";

@ApiTags('upload')
@Controller('upload')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class UploadController {
  constructor(private readonly supabaseService: SupabaseService) {}

  @Post('gem-image')
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @UseInterceptors(FileInterceptor('file'))
  async uploadGemImage(@UploadedFile() file: Express.Multer.File, @Req() req: AuthRequest) {
    const userId = req.user['userId'];
    const fileName = `${userId}_${Date.now()}_${file.originalname.replace(/\s+/g, '_')}`;
    
    try {
      const imageUrl = await this.supabaseService.uploadImage(
        file.buffer,
        'gems',
        fileName
      );
      
      return { url: imageUrl };
    } catch (error) {
      console.error('Error uploading image:', error);
      throw error;
    }
  }

  @Post('certificate-image')
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        file: {
          type: 'string',
          format: 'binary',
        },
      },
    },
  })
  @UseInterceptors(FileInterceptor('file'))
  async uploadCertificateImage(@UploadedFile() file: Express.Multer.File, @Req() req: AuthRequest) {
    const userId = req.user['userId'];
    const fileName = `cert_${userId}_${Date.now()}_${file.originalname.replace(/\s+/g, '_')}`;
    
    try {
      const imageUrl = await this.supabaseService.uploadImage(
        file.buffer,
        'certificates',
        fileName
      );
      
      return { url: imageUrl };
    } catch (error) {
      console.error('Error uploading certificate image:', error);
      throw error;
    }
  }

  @Post('multiple-gem-images')
  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        files: {
          type: 'array',
          items: {
            type: 'string',
            format: 'binary',
          },
        },
      },
    },
  })
  @UseInterceptors(FilesInterceptor('files', 5)) // Limit to 5 files
  async uploadMultipleGemImages(@UploadedFiles() files: Express.Multer.File[], @Req() req: AuthRequest) {
    const userId = req.user['userId'];
    
    try {
      const fileObjects = files.map(file => ({
        buffer: file.buffer,
        fileName: `${userId}_${Date.now()}_${file.originalname.replace(/\s+/g, '_')}`
      }));
      
      const imageUrls = await this.supabaseService.uploadImages(fileObjects, 'gems');
      
      return { urls: imageUrls };
    } catch (error) {
      console.error('Error uploading multiple images:', error);
      throw error;
    }
  }
}
