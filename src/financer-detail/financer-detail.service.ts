import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateFinancerDetailDto } from './dto/create-financer-detail.dto';
import { UpdateFinancerDetailDto } from './dto/update-financer-detail.dto';
import { InjectModel } from '@nestjs/mongoose';
import { FinancerDetail } from './entities/financer-detail.entity';
import { Model } from 'mongoose';

@Injectable()
export class FinancerDetailService {
  constructor(
    @InjectModel(FinancerDetail.name)
    private readonly financerdetails: Model<FinancerDetail>,
  ) {}
  /*
  give me the dto and entity
  financer-detail
  financerName,
  financerOrganizationName,
  amountReceived,
  interestRatePerDay,
  totalAmount (Optional => automatic or manual{InterestRatePerDay*NoOfDays}),
  receivedDate,
  returnDate,
  paymentMode (enum: cash, upi, bankTransfer, cheque, other),
  note,
  document
   */
  async create(dto: CreateFinancerDetailDto) {
    const noOfDays = Math.ceil(
      (new Date(dto.returnDate).getTime() -
        new Date(dto.receivedDate).getTime()) /
        (1000 * 60 * 60 * 24),
    );
    const totalAmount =
      dto.totalAmount ?? dto.amountReceived + dto.interestRatePerDay * noOfDays;
    const financer = await this.financerdetails.create({
      ...dto,
      receivedDate: new Date(dto.receivedDate),
      returnDate: new Date(dto.returnDate),
      totalAmount,
    });
    return {
      message: 'financer detail created successfully!!',
      financer,
    };
  }

  async getAll(page = 1, limit = 10) {
    // return this.financerdetails.find().sort({ createdAt: -1 }).exec();
    const skip = (page - 1) * limit;

    const [financer, total] = await Promise.all([
      this.financerdetails
        .find()
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 })
        .lean(),

      this.financerdetails.countDocuments(),
    ]);

    return {
      message: 'Financer records fetched successfully',
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
      data: financer,
    };
  }

  async getById(id: string): Promise<FinancerDetail> {
    const financer = await this.financerdetails.findById(id);

    if (!financer) {
      throw new NotFoundException('Financer detail not found!');
    }

    return financer;
  }

  async updateDetail(
    id: string,
    dto: UpdateFinancerDetailDto,
  ): Promise<FinancerDetail> {
    const financer = await this.financerdetails.findById(id);

    if (!financer) {
      throw new NotFoundException('Financer detail not found');
    }

    // Recalculate totalAmount if required fields change
    let totalAmount = financer.totalAmount;

    if (
      dto.amountReceived ||
      dto.interestRatePerDay ||
      dto.receivedDate ||
      dto.returnDate
    ) {
      const receivedDate = dto.receivedDate
        ? new Date(dto.receivedDate)
        : financer.receivedDate;

      const returnDate = dto.returnDate
        ? new Date(dto.returnDate)
        : financer.returnDate;

      const amountReceived = dto.amountReceived ?? financer.amountReceived;

      const interestRatePerDay =
        dto.interestRatePerDay ?? financer.interestRatePerDay;

      const noOfDays = Math.ceil(
        (returnDate.getTime() - receivedDate.getTime()) / (1000 * 60 * 60 * 24),
      );

      totalAmount =
        dto.totalAmount ?? amountReceived + interestRatePerDay * noOfDays;
    }

    Object.assign(financer, {
      ...dto,
      totalAmount,
    });

    return financer.save();
  }
}
