import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateLabourDto } from './dto/create-labour-detail.dto';
import { UpdateLabourDetailDto } from './dto/update-labour-detail.dto';
import { Labour } from './entities/labour-detail.entity';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class LabourDetailService {
  constructor(
    @InjectModel(Labour.name)
    private readonly labourModel: Model<Labour>,
  ) {}

  /*
  this is my new module
  #labour details
  id (unique),
  labourAgentName,
  AgentPhone,
  MukhiyaName,
  MukhiyaPhone,
  village,
  totalLabour,
  check-in,
  chek-out,
  ratePerLabour,
  totalWages (Optional, can be calculated using totalLaboue & ratePerLabour),
  TransportFee,
  Document: string support all format
  */
  async create(dto: CreateLabourDto): Promise<Labour> {
    const totalWages = dto.totalWages ?? dto.totalLabour * dto.ratePerLabour;

    const labour = await this.labourModel.create({
      ...dto,
      checkIn: new Date(dto.checkIn),
      // checkOut: dto.checkOut ? new Date(dto.checkOut) : '',
      totalWages,
    });
    console.log('labour created', labour);

    return labour;
  }

  // async findAll(): Promise<Labour[]> {
  //   return this.labourModel.find().sort({ createdAt: -1 }).exec();
  // }
  async findAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    const [labours, total] = await Promise.all([
      this.labourModel
        .find()
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 })
        .lean(),

      this.labourModel.countDocuments(),
    ]);

    return {
      message: 'Labour records fetched successfully',
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
      data: labours,
    };
  }

  // ✅ GET LABOUR BY ID
  async findById(id: string): Promise<Labour> {
    const labour = await this.labourModel.findById(id).exec();

    if (!labour) {
      throw new NotFoundException('Labour record not found');
    }

    return labour;
  }

  async remove(id: string) {
    const labour = await this.labourModel.findById(id);
    console.log('labour to be deleted', labour);
    if (!labour) {
      throw new NotFoundException("labour detail doesn't exists");
    }
    await labour.deleteOne();
    // return `This action removes a #${id} labourDetail`;
    return {
      message: 'labour data remove successfully!!',
    };
  }
}
