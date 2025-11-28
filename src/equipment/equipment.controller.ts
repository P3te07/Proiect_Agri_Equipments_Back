import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request, UseInterceptors, UploadedFile, BadRequestException} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { EquipmentService } from './equipment.service';
import { CreateEquipmentDto, UpdateEquipmentDto } from './dto/create-equipment.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { equipmentImageStorage } from './equipment-upload.config';

@Controller('equipment')
export class EquipmentController {
  constructor(private equipmentService: EquipmentService) {}

  @Get()
  findAll() {
    return this.equipmentService.findAll();
  }

  @UseGuards(JwtAuthGuard)
  @Post('upload')
  @UseInterceptors(FileInterceptor('image', equipmentImageStorage))
  uploadImage(@UploadedFile() file: Express.Multer.File) {
    console.log('📤 Upload endpoint called');
    console.log('File:', file);
    
    if (!file) {
      throw new BadRequestException('No file uploaded');
    }

    const imageUrl = `/uploads/equipment/${file.filename}`;
    console.log('✅ Image saved:', imageUrl);
    
    return {
      message: 'Image uploaded successfully',
      imageUrl: imageUrl,
      filename: file.filename,
    };
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() createEquipmentDto: CreateEquipmentDto, @Request() req) {
    console.log('📥 POST /equipment called');
    console.log('User:', req.user?.email);
    console.log('Equipment data:', createEquipmentDto);
    
    const userId = req.user?.id;
    return this.equipmentService.create(createEquipmentDto, userId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('my/equipment')
  findMyEquipment(@Request() req) {
    return this.equipmentService.findByOwner(req.user.id);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.equipmentService.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateEquipmentDto: UpdateEquipmentDto, @Request() req) {
    const isAdmin = req.user?.role === 'admin';
    return this.equipmentService.update(id, updateEquipmentDto, req.user.id, isAdmin);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string, @Request() req) {
    const isAdmin = req.user?.role === 'admin';
    return this.equipmentService.remove(id, req.user.id, isAdmin);
  }
}