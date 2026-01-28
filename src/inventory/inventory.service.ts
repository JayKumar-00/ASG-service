import { BadRequestException, Injectable } from '@nestjs/common';
// import { CreateInventoryDto } from './dto/create-inventory.dto';
// import { UpdateInventoryDto } from './dto/update-inventory.dto';
import { InjectModel } from '@nestjs/mongoose';
import { Inventory } from './entities/inventory.entity';
import { Model } from 'mongoose';
import { AdjustStockDto } from './dto/adjust-stock.dto';

@Injectable()
export class InventoryService {
  constructor(
    @InjectModel(Inventory.name)
    private readonly inventoryModel: Model<Inventory>,
  ) {}

  async increaseStock(dto: AdjustStockDto) {
    return this.inventoryModel.findOneAndUpdate(
      {
        area: dto.area,
        grade: dto.grade,
        type: dto.type,
        size: dto.size,
      },
      {
        $inc: { quantityMT: dto.quantityMT },
      },
      {
        upsert: true,
        new: true,
      },
    );
  }

  async decreaseStock(dto: AdjustStockDto) {
    const stock = await this.inventoryModel.findOne({
      area: dto.area,
      grade: dto.grade,
      type: dto.type,
      size: dto.size,
    });

    if (!stock || stock.quantityMT < dto.quantityMT) {
      throw new BadRequestException('Insufficient stock');
    }

    stock.quantityMT -= dto.quantityMT;
    return stock.save();
  }

  async findAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    const [inventory, totalInventory] = await Promise.all([
      this.inventoryModel
        .find({
          $or: [{ isDeleted: false }, { isDeleted: { $exists: false } }],
        })
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 }),

      this.inventoryModel.countDocuments({
        $or: [{ isDeleted: false }, { isDeleted: { $exists: false } }],
      }),
    ]);
    // console.log('inventory data', inventory);
    return {
      message: 'User Details fetched successfully',
      meta: {
        total: totalInventory,
        page,
        limit,
        totalPages: Math.ceil(totalInventory / limit),
      },
      inventory,
    };
  }
  async getAll() {
    return await this.inventoryModel.find({
      $or: [{ isDeleted: false }, { isDeleted: { $exists: false } }],
    });
  }

  async areaWiseSummary() {
    return this.inventoryModel.aggregate([
      {
        $group: {
          _id: '$area',
          totalQuantity: { $sum: '$quantityMT' },
        },
      },
      { $sort: { _id: 1 } },
    ]);
  }

  async gradeSizeSummary() {
    return this.inventoryModel.aggregate([
      {
        $group: {
          _id: {
            grade: '$grade',
            size: '$size',
          },
          totalQuantity: { $sum: '$quantityMT' },
        },
      },
    ]);
  }

  // create(createInventoryDto: CreateInventoryDto) {
  //   return 'This action adds a new inventory';
  // }

  // findAll() {
  //   return `This action returns all inventory`;
  // }

  async findOne(id: string) {
    const data = await this.inventoryModel.findById(id);
    return {
      message: 'Inventory Detail',
      data,
    };
  }

  // update(id: number, updateInventoryDto: UpdateInventoryDto) {
  //   return `This action updates a #${id} inventory`;
  // }

  // remove(id: number) {
  //   return `This action removes a #${id} inventory`;
  // }
}
