import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { CreateInwardDto } from './dto/create-inward.dto';
import { UpdateInwardDto } from './dto/update-inward.dto';
import { InjectModel } from '@nestjs/mongoose';
import { InwardEntry } from './entities/inward.entity';
import { Model, Types } from 'mongoose';
import { Inventory } from 'src/inventory/entities/inventory.entity';
import { InventoryService } from 'src/inventory/inventory.service';
import { CreateLocalInwardDto } from './dto/create-inward-local.dto';

@Injectable()
export class InwardService {
  constructor(
    @InjectModel(InwardEntry.name)
    private inwardModel: Model<InwardEntry>,
    @InjectModel(Inventory.name)
    private inventoryModel: Model<Inventory>,
    private readonly inventoryService: InventoryService,
  ) {}

  async create(createInwardDto: CreateInwardDto, userId: string) {
    const netWeight = createInwardDto.grossWeight - createInwardDto.tareWeight;
    const overloadingAmount =
      createInwardDto.overloadingWeight * createInwardDto.overloadingRate;

    if (netWeight <= 0) {
      throw new BadRequestException('Invalid weight calculation');
    }

    let stock = await this.inventoryModel.findOne({
      area: createInwardDto.area,
      coalGrade: createInwardDto.coalGrade,
      coalType: createInwardDto.coalType,
      coalSize: createInwardDto.coalSize,
    });

    const MAX_CAPACITY_MT = 500;
    if (stock) {
      // 🚨 Capacity validation
      if (stock.quantityMT + netWeight > MAX_CAPACITY_MT) {
        throw new BadRequestException(
          'Area capacity exceeded for selected coal configuration',
        );
      }

      // ➕ Add stock
      stock.quantityMT += netWeight;
      // stock.lastUpdatedAt = new Date();
      await stock.save();
    } else {
      // 🆕 Create new inventory bucket
      stock = await this.inventoryService.increaseStock({
        area: createInwardDto.area,
        grade: createInwardDto.coalGrade,
        type: createInwardDto.coalType,
        size: createInwardDto.coalSize,
        quantityMT: netWeight,
        // maxCapacityMT: MAX_CAPACITY_MT,
        // lastUpdatedAt: new Date(),
      });
    }

    const inward = new this.inwardModel({
      ...createInwardDto,
      inwardDateTime: new Date(createInwardDto.inwardDateTime),
      // documents: createInwardDto.documents?.map((id) => new Types.ObjectId(id)),
      netWeight,
      overloadingAmount,
      inwardType: 'GLOBAL', // ✅ important for filtering
      createdBy: userId,
    });
    console.log('inward', inward);

    return inward.save();
  }

  async createLocalInward(
    createLocalInwardDto: CreateLocalInwardDto,
    userId: string,
  ) {
    const {
      grossWeight,
      tareWeight,
      netWeight: manualNetWeight,
      area,
      coalGrade,
      coalType,
      coalSize,
    } = createLocalInwardDto;

    // 🔢 Net weight calculation (manual OR automatic)
    const calculatedNetWeight = grossWeight - tareWeight;
    const netWeight = manualNetWeight ?? calculatedNetWeight;

    if (netWeight <= 0) {
      throw new BadRequestException('Invalid net weight');
    }

    // 📦 Inventory lookup
    let stock = await this.inventoryModel.findOne({
      area,
      coalGrade,
      coalType,
      coalSize,
    });

    const MAX_CAPACITY_MT = 500;

    if (stock) {
      // 🚨 Capacity validation
      if (stock.quantityMT + netWeight > MAX_CAPACITY_MT) {
        throw new BadRequestException(
          'Area capacity exceeded for selected coal configuration',
        );
      }

      // ➕ Update stock
      stock.quantityMT += netWeight;
      await stock.save();
    } else {
      // 🆕 Create new inventory bucket
      stock = await this.inventoryService.increaseStock({
        area,
        grade: coalGrade,
        type: coalType,
        size: coalSize,
        quantityMT: netWeight,
      });
    }

    // 📝 Create Local Inward Entry
    const inward = new this.inwardModel({
      vehicleNumber: createLocalInwardDto.vehicleNumber,
      tokenNumber: createLocalInwardDto.tokenNumber,
      supplierName: createLocalInwardDto.supplierName,
      supplier: createLocalInwardDto.supplier,
      inwardDateTime: new Date(createLocalInwardDto.inwardDateTime),

      coalGrade,
      coalType,
      coalSize,
      area,

      grossWeight,
      tareWeight,
      netWeight,

      images: createLocalInwardDto.images ?? [],
      documents: createLocalInwardDto.documents ?? [],

      inwardType: 'LOCAL', // ✅ important for filtering
      createdBy: userId,
    });
    console.log('local', inward);

    return inward.save();
  }

  async findAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    const [inwards, totalInwards] = await Promise.all([
      this.inwardModel
        .find({ isDeleted: false })
        .select('-password -refreshToken')
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 }),

      this.inwardModel.countDocuments({ isDeleted: false }),
    ]);
    return {
      message: 'Inwards Details fetched successfully',
      meta: {
        total: totalInwards,
        page,
        limit,
        totalPages: Math.ceil(totalInwards / limit),
      },
      inwards,
    };
    // .populate('documents')
  }

  async findById(id: string) {
    const data = await this.inwardModel.findById(id);
    if (!data) {
      throw new NotFoundException('Inward detail not found!!');
    }
    return {
      message: 'Inward Detail',
      data,
    };
  }

  async getLocalInward() {
    return this.inwardModel
      .find(
        {
          isDeleted: false,
          inwardType: 'LOCAL',
        },
        {
          vehicleNumber: 1,
          supplier: 1,
          coalGrade: 1,
          coalType: 1,
          coalSize: 1,
          area: 1,
          grossWeight: 1,
          tareWeight: 1,
          netWeight: 1,
          images: 1,
          _id: 1,
          createdAt: 1,
        },
      )
      .sort({ createdAt: -1 })
      .lean();
  }

  // async getLocalInward() {
  //   const data = this.inwardModel.find(
  //     { isDeleted: false }, // optional filter
  //     {
  //       vehicleNumber: 1,
  //       supplier: 1,
  //       coalGrade: 1,
  //       coalType: 1,
  //       coalSize: 1,
  //       area: 1,
  //       grossWeight: 1,
  //       tareWeight: 1,
  //       netWeight: 1,
  //       images: 1,
  //       _id: 1,
  //       createdAt: 1,
  //     },
  //   );
  //   return data.lean();
  // }

  // create(createInwardDto: CreateInwardDto) {
  //   return 'This action adds a new inward';
  // }

  // findAll() {
  //   return `This action returns all inward`;
  // }

  // findOne(id: number) {
  //   return `This action returns a #${id} inward`;
  // }

  async update(id: string, updateInwardDto: any) {
    return this.inwardModel.findByIdAndUpdate(id, updateInwardDto, {
      new: true,
    });
  }

  async remove(id: string) {
    return this.inwardModel.findByIdAndUpdate(
      id,
      { isDeleted: true },
      { new: true },
    );
  }
}
