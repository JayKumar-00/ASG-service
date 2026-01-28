import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateMapDto } from './dto/create-map.dto';
import { UpdateMapDto } from './dto/update-map.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Map } from './entities/map.entity';
import { Model } from 'mongoose';
import { Inventory } from 'src/inventory/entities/inventory.entity';

@Injectable()
export class MapService {
  constructor(
    @InjectModel(Map.name)
    private readonly mapModel: Model<Map>,
    @InjectModel(Inventory.name)
    private readonly inventoryModel: Model<Inventory>,
  ) {}
  // CREATE MAP
  async create(dto: CreateMapDto) {
    const map = await this.mapModel.create(dto);
    return {
      message: 'Map created successfully',
      data: map,
    };
  }

  // GET ALL MAPS
  async findAll() {
    const maps = await this.mapModel
      .find({ isDeleted: false })
      .sort({ createdAt: -1 });
    return {
      message: 'Maps fetched successfully',
      data: maps,
    };
  }

  // GET MAP BY ID
  async findById(id: string) {
    const map = await this.mapModel.findById(id);
    if (!map || map.isDeleted) {
      throw new NotFoundException('Map not found');
    }

    return {
      message: 'Map details fetched',
      data: map,
    };
  }

  // UPDATE MAP (edit areas / boundary / image)
  async update(id: string, dto: UpdateMapDto) {
    const map = await this.mapModel.findByIdAndUpdate(id, dto, {
      new: true,
    });

    if (!map) {
      throw new NotFoundException('Map not found');
    }

    return {
      message: 'Map updated successfully',
      data: map,
    };
  }

  // DELETE MAP (soft delete)
  async delete(id: string) {
    const map = await this.mapModel.findById(id);
    if (!map) throw new NotFoundException('Map not found');

    for (const area of map.layout.areas) {
      const stockExists = await this.inventoryModel.exists({
        area: area.areaCode,
        quantityMT: { $gt: 0 },
      });

      if (stockExists) {
        throw new BadRequestException(
          `Cannot delete map. Stock exists in area ${area.areaCode}`,
        );
      }
    }

    map.isDeleted = true;
    await map.save();

    return { message: 'Map deleted successfully' };
  }

  // 🔎 Validate area (used by Inventory)
  async validateArea(areaCode: string): Promise<boolean> {
    const map = await this.mapModel.findOne({
      'layout.areas.areaCode': areaCode,
      isDeleted: false,
    });

    return !!map;
  }
}
