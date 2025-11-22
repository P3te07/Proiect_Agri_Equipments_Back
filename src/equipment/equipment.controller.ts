import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Request } from '@nestjs/common';
import { EquipmentService } from './equipment.service';
import { CreateEquipmentDto, UpdateEquipmentDto } from './dto/create-equipment.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('equipment')
export class EquipmentController {
  constructor(private equipmentService: EquipmentService) {}

  @Get()
  findAll() {
    return this.equipmentService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.equipmentService.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() createEquipmentDto: CreateEquipmentDto, @Request() req) {
    const userId = req.user?.id;
    return this.equipmentService.create(createEquipmentDto, userId);
  }

  @UseGuards(JwtAuthGuard)
  @Get('my/equipment')
  findMyEquipment(@Request() req) {
    return this.equipmentService.findByOwner(req.user.id);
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