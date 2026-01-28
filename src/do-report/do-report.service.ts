import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateDoReportDto } from './dto/create-do-report.dto';
import { UpdateDoReportDto } from './dto/update-do-report.dto';
import { InjectModel } from '@nestjs/mongoose';
import { DoReport } from './entities/do-report.entity';
import { Model } from 'mongoose';

@Injectable()
export class DoReportService {
  constructor(
    @InjectModel(DoReport.name)
    private readonly doReportModel: Model<DoReport>,
  ) {}
  /*
  give me the dto and entity
  Do report
DONumber,
colliary,
Volume,
GST (with GST / without Gas).
financerName
financerOrganizationName
financerTotalAmount
receivedDate
returnDate
lifter
rifting chas.
Cin
toram chas
lifted qty.
lifted vehicle count
  */
  async create(dto: CreateDoReportDto) {
    try {
      return await this.doReportModel.create({
        ...dto,
        issueDate: new Date(dto.issueDate),
        expiryDate: new Date(dto.expiryDate),
      });
    } catch (error) {
      console.error('CREATE DO REPORT ERROR 👉', error);
      throw error;
    }
  }

  async getDoReports(page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    const [doReports, total] = await Promise.all([
      this.doReportModel
        .find(
          { isDeleted: false },
          {
            doNumber: 1,
            supplier: 1,
            volume: 1,
            rate: 1,
            financerName: 1,
            financerOrganization: 1,
            financerCost: 1,
            issueDate: 1,
            expiryDate: 1,
            lifterName: 1,
            lifterCharges: 1,
            transportCharges: 1,
            liftedQty: 1,
            liftedvehicleCount: 1,
            _id: 1,
            createdAt: 1,
          },
        )
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 })
        .lean(),

      this.doReportModel.countDocuments({ isDeleted: false }),
    ]);

    return {
      message: 'DO reports fetched successfully',
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
      data: doReports,
    };
  }

  async getDoReportByDoNumber(doNumber: string) {
    console.log('data', doNumber);
    const report = await this.doReportModel.find({ doNumber }).lean();
    console.log('report', report);

    if (!report) {
      throw new NotFoundException('DO Report not found');
    }
    console.log('report data', report);

    return report;
  }
}
