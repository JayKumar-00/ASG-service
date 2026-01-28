import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateOutwardDto } from './dto/create-outward.dto';
import { UpdateOutwardDto } from './dto/update-outward.dto';
import { InjectModel } from '@nestjs/mongoose';
import { OutwardEntry } from './entities/outward.entity';
import { Model, Types } from 'mongoose';
import { Inventory } from 'src/inventory/entities/inventory.entity';
import { InventoryService } from 'src/inventory/inventory.service';
import { CreateLocalOutwardDto } from './dto/create-outward-local.dto';

@Injectable()
export class OutwardService {
  constructor(
    @InjectModel(OutwardEntry.name)
    private outwardModel: Model<OutwardEntry>,

    // @InjectModel(Inventory.name)
    // private inventoryModel: Model<Inventory>,
    private readonly inventoryService: InventoryService,
  ) {}

  // async generateTokenNumber(dto)

  async create(dto: CreateOutwardDto, userId: string) {
    const netWeight = dto.grossWeight - dto.tareWeight;
    const tcsRate = (dto.gst + +dto.actualRate) / 100;

    if (netWeight <= 0) {
      throw new BadRequestException('Invalid weight calculation');
    }

    await this.inventoryService.decreaseStock({
      area: dto.area,
      grade: dto.coalGrade,
      type: dto.coalType,
      size: dto.coalSize,
      quantityMT: netWeight,
    });
    // console.log('stock data', stock);

    // if (!stock) {
    //   throw new BadRequestException('Stock not found for selected area');
    // }

    // if (stock.quantityMT < netWeight) {
    //   throw new BadRequestException('Insufficient stock');
    // }

    // 🔻 Deduct stock
    // stock.quantityMT -= netWeight;
    // await stock.save();

    // ✅ Create outward entry
    return this.outwardModel.create({
      ...dto,
      netWeight,
      dispatchDateTime: new Date(dto.dispatchDateTime),
      tcsRate,
      // documents: dto.documents?.map((id) => new Types.ObjectId(id)),
      outwardType: 'GLOBAL',
      createdBy: userId,
    });
  }

  async createLocalOutward(dto: CreateLocalOutwardDto, userId: string) {
    const netWeight = dto.grossWeight - dto.tareWeight;

    if (netWeight <= 0) {
      throw new BadRequestException('Invalid weight calculation');
    }

    // 🔻 Deduct stock (same as GLOBAL)
    await this.inventoryService.decreaseStock({
      area: dto.area,
      grade: dto.coalGrade,
      type: dto.coalType,
      size: dto.coalSize,
      quantityMT: netWeight,
    });

    // ✅ Create LOCAL outward entry
    return this.outwardModel.create({
      ...dto,
      netWeight,
      dispatchDateTime: new Date(dto.dispatchDateTime),
      outwardType: 'LOCAL',
      createdBy: userId,
    });
  }

  async findAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    const [outwards, totalOutwards] = await Promise.all([
      this.outwardModel
        .find({ isDeleted: false })
        .select('-password -refreshToken')
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 }),

      this.outwardModel.countDocuments({ isDeleted: false }),
    ]);
    return {
      message: 'User Details fetched successfully',
      meta: {
        total: totalOutwards,
        page,
        limit,
        totalPages: Math.ceil(totalOutwards / limit),
      },
      outwards,
    };
  }

  async findById(id: string) {
    const data = await this.outwardModel.findById(id);
    return {
      message: 'Outward Detail',
      data,
    };
  }

  async getLocalOutward() {
    const data = await this.outwardModel
      .find(
        {
          isDeleted: false,
          outwardType: 'LOCAL',
        },
        {
          vehicleNumber: 1,
          customerName: 1,
          coalGrade: 1,
          coalType: 1,
          coalSize: 1,
          area: 1,
          grossWeight: 1,
          tareWeight: 1,
          netWeight: 1,
          billingRate: 1,
          actualRate: 1,
          munshiana: 1,
          dispatchDateTime: 1,
          images: 1,
          documents: 1,
          labourIds: 1,
          _id: 1,
          createdAt: 1,
        },
      )
      .sort({ createdAt: -1 })
      .lean();

    return data;
  }

  // async getLocalOutWard(){}

  update(id: string, dto: UpdateOutwardDto) {
    return this.outwardModel.findByIdAndUpdate(id, dto, { new: true });
  }

  remove(id: string) {
    return this.outwardModel.findByIdAndUpdate(
      id,
      { isDeleted: true },
      { new: true },
    );
  }

  // create(createOutwardDto: CreateOutwardDto) {
  //   return 'This action adds a new outward';
  // }

  // findAll() {
  //   return `This action returns all outward`;
  // }

  // findOne(id: number) {
  //   return `This action returns a #${id} outward`;
  // }

  // update(id: number, updateOutwardDto: UpdateOutwardDto) {
  //   return `This action updates a #${id} outward`;
  // }

  // remove(id: number) {
  //   return `This action removes a #${id} outward`;
  // }
}
