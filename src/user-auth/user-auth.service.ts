import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { CreateUserAuthDto } from './dto/create-user-auth.dto';
import { UpdateUserAuthDto } from './dto/update-user-auth.dto';
import { InjectModel } from '@nestjs/mongoose';
import { User } from 'src/user/entities/user.entity';
import { Model } from 'mongoose';
import { AuthService } from 'src/auth/auth.service';
import * as bcrypt from 'bcrypt';
import { LoginUserAuthDto } from './dto/login-user-auth.dto';
import { CreateUserDto } from 'src/user/dto/create-user.dto';
import { ROLE_PERMISSIONS } from 'src/auth/permissions/role-permissions';

@Injectable()
export class UserAuthService {
  constructor(
    @InjectModel(User.name)
    private userModel: Model<User>,
    private authService: AuthService,
  ) {}

  async create(dto: CreateUserDto, adminId: string) {
    const permissions =
      (dto.permissions?.length ?? 0) > 0
        ? dto.permissions
        : ROLE_PERMISSIONS[dto.role];

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(dto.password, saltRounds);

    return this.userModel.create({
      ...dto,
      password: hashedPassword,
      permissions,
      createdBy: adminId,
    });
  }

  async signup(createUserAuthDto: CreateUserAuthDto) {
    const { name, email, password, mobileNumber } = createUserAuthDto;

    // 1. Check if organization already exists
    const existingOrg = await this.userModel.findOne({ email });

    if (existingOrg) {
      throw new ConflictException(
        'Organization already exists with this email',
      );
    }

    // 2. Hash password
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    // 3. Create organization (Admin auto-created)
    const user = await this.userModel.create({
      name,
      email,
      mobileNumber,
      password: hashedPassword,
      role: 'ADMIN', // optional if you store role in org
    });

    const payload = {
      sub: user._id,
      email: user.email,
      role: 'ADMIN',
    };

    const accessToken = this.authService.generateAccessToken(payload);
    const refreshToken = this.authService.generateRefreshToken(payload);

    // 4. Return response (never send password)
    return {
      message: 'Organization registered successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: 'ADMIN',
      },
      accessToken,
      refreshToken,
    };
  }

  async signin(dto: LoginUserAuthDto) {
    const { email, password } = dto;

    const org = await this.userModel.findOne({ email }).select('+password');

    // console.log('org', org);

    if (!org) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const isMatch = await bcrypt.compare(password, org.password);
    // console.log('password', password);
    // console.log('org password', org.password);
    // console.log('matching', isMatch);

    if (!isMatch) {
      throw new UnauthorizedException('Invalid email or password');
    }
    // 🔐 JWT PAYLOAD
    const payload = {
      sub: org._id,
      email: org.email,
      role: org.role,
      permissions: org.permissions,
    };
    // console.log('org paylod', payload);

    // 🎟️ GENERATE TOKENS
    const accessToken = this.authService.generateAccessToken(payload);
    const refreshToken = this.authService.generateRefreshToken(payload);

    // await org.save();

    return {
      message: 'Signin successful',
      organization: {
        id: org._id,
        name: org.name,
        email: org.email,
        mobileNumber: org.mobileNumber,
        role: org.role,
        permissions: org.permissions,
      },
      accessToken,
      refreshToken,
    };
  }

  // create(createUserAuthDto: CreateUserAuthDto) {
  //   return 'This action adds a new userAuth';
  // }

  // async findAll() {
  //   // let page = parseInt(req.query.page) || 1;
  //   // let limit = parseInt(req.query.limit) || 10;
  //   // let skip = (page - 1) * limit;

  //   // const users = await this.userModel
  //   //   .find()
  //   //   .select('-password -refreshToken')
  //   //   .skip(skip)
  //   //   .limit(limit);
  //   const users = await this.userModel.find({ isDeleted: false });
  //   // console.log('users data', users);

  //   const totalUsers = await this.userModel.countDocuments({ isDeleted: false });
  //   // return `This action returns all userAuth`;
  //   return {
  //     message: 'User Details successful',
  //     // page,
  //     // limit,
  //     users,
  //   };
  // }
  async findAll(page = 1, limit = 10) {
    const skip = (page - 1) * limit;

    const [users, totalUsers] = await Promise.all([
      this.userModel
        .find({ isDeleted: false })
        .select('-password -refreshToken')
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 }),

      this.userModel.countDocuments({ isDeleted: false }),
    ]);

    return {
      message: 'User Details fetched successfully',
      meta: {
        total: totalUsers,
        page,
        limit,
        totalPages: Math.ceil(totalUsers / limit),
      },
      users,
    };
  }

  async findOne(id: string) {
    const user = await this.userModel
      .findById(id)
      .select('-password -refreshToken');
    // message: 'User details',
    return { message: 'Users details', user };
  }

  // update(id: number, updateUserAuthDto: UpdateUserAuthDto) {
  //   return `This action updates a #${id} userAuth`;
  // }

  // remove(id: number) {
  //   return `This action removes a #${id} userAuth`;
  // }
}
