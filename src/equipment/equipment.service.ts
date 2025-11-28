import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Equipment } from './entities/equipment.entity';
import { CreateEquipmentDto, UpdateEquipmentDto } from './dto/create-equipment.dto';

@Injectable()
export class EquipmentService {
  constructor(
    @InjectRepository(Equipment)
    private equipmentRepository: Repository<Equipment>,
  ) {}

  async create(createEquipmentDto: CreateEquipmentDto, ownerId?: string): Promise<Equipment> {
    console.log('📝 Creating equipment...');
    console.log('Data:', createEquipmentDto);
    console.log('Owner ID:', ownerId);
    
    const equipment = this.equipmentRepository.create({
      ...createEquipmentDto,
      ownerId,
    });
    
    const savedEquipment = await this.equipmentRepository.save(equipment);
    console.log('✅ Equipment created with ID:', savedEquipment.id);
    
    return savedEquipment;
  }

  async findAll(): Promise<Equipment[]> {
    return await this.equipmentRepository.find({
      relations: ['owner'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string): Promise<Equipment> {
    const equipment = await this.equipmentRepository.findOne({
      where: { id },
      relations: ['owner'],
    });
    
    if (!equipment) {
      throw new NotFoundException('Equipment not found');
    }
    
    return equipment;
  }

  async findByOwner(ownerId: string): Promise<Equipment[]> {
    return await this.equipmentRepository.find({
      where: { ownerId },
      order: { createdAt: 'DESC' },
    });
  }

  async update(id: string, updateEquipmentDto: UpdateEquipmentDto, userId?: string, isAdmin?: boolean): Promise<Equipment> {
    const equipment = await this.findOne(id);
    
    // Only owner or admin can update
    if (!isAdmin && equipment.ownerId && equipment.ownerId !== userId) {
      throw new ForbiddenException('You can only update your own equipment');
    }
    
    await this.equipmentRepository.update(id, updateEquipmentDto);
    return this.findOne(id);
  }

  async remove(id: string, userId?: string, isAdmin?: boolean): Promise<void> {
    const equipment = await this.findOne(id);
    
    // Only owner or admin can delete
    if (!isAdmin && equipment.ownerId && equipment.ownerId !== userId) {
      throw new ForbiddenException('You can only delete your own equipment');
    }
    
    console.log('🗑️ Deleting equipment:', equipment.name);
    await this.equipmentRepository.delete(id);
    console.log('✅ Equipment deleted successfully');
  }
}