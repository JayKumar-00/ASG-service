import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  Req,
  UseGuards,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiBearerAuth,
  ApiOperation,
  ApiResponse,
  ApiParam,
  ApiBody,
  ApiQuery,
} from '@nestjs/swagger';
import { UserAuthService } from './user-auth.service';
import { CreateUserAuthDto } from './dto/create-user-auth.dto';
import { UpdateUserAuthDto } from './dto/update-user-auth.dto';
import { CreateUserDto } from 'src/user/dto/create-user.dto';
import { LoginUserAuthDto } from './dto/login-user-auth.dto';
import { JwtAuthGuard } from 'src/auth/guards/jwt-auth.guard';

@ApiTags('Users')
@Controller('user-auth')
export class UserAuthController {
  constructor(private readonly userAuthService: UserAuthService) {}

  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth() // 🔐 JWT required
  @ApiOperation({ summary: 'Create a user (Admin only)' })
  @ApiBody({ type: CreateUserDto })
  @ApiResponse({ status: 201, description: 'User created successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @Post('/create')
  create(@Body() createUserDto: CreateUserDto, @Req() req: any) {
    // console.log('create req', req);
    const adminId = req.user.sub; // comes from JWT strategy
    return this.userAuthService.create(createUserDto, adminId);
  }

  @ApiOperation({ summary: 'User signup' })
  @ApiBody({ type: CreateUserAuthDto })
  @ApiResponse({ status: 201, description: 'Signup successful' })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  @Post('signup')
  signup(@Body() dto: CreateUserAuthDto) {
    return this.userAuthService.signup(dto);
  }

  // 🔹 Organization Signin
  @ApiOperation({ summary: 'User login' })
  @ApiBody({ type: LoginUserAuthDto })
  @ApiResponse({ status: 200, description: 'Login successful, returns JWT' })
  @ApiResponse({ status: 401, description: 'Invalid credentials' })
  @Post('login')
  signin(@Body() dto: LoginUserAuthDto) {
    // console.log('OrganizationAuthService LOADED');
    return this.userAuthService.signin(dto);
  }

  // @Post()
  // create(@Body() createUserAuthDto: CreateUserAuthDto) {
  //   return this.userAuthService.create(createUserAuthDto);
  // }

  @ApiOperation({ summary: 'Get all users' })
  @ApiResponse({ status: 200, description: 'Users fetched successfully' })
  @ApiQuery({
    name: 'page',
    required: false,
    example: 1,
    description: 'Page number (default: 1)',
  })
  @ApiQuery({
    name: 'limit',
    required: false,
    example: 10,
    description: 'Number of records per page (default: 10)',
  })
  @Get()
  findAll(@Query('page') page = '1', @Query('limit') limit = '10') {
    return this.userAuthService.findAll(+page, +limit);
  }

  @ApiOperation({ summary: 'Get user by ID' })
  @ApiParam({ name: 'id', type: String })
  @ApiResponse({ status: 200, description: 'User found' })
  @ApiResponse({ status: 404, description: 'User not found' })
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userAuthService.findOne(id);
  }

  // @ApiOperation({ summary: 'Update user by ID' })
  // @ApiParam({ name: 'id', type: String })
  // @ApiBody({ type: UpdateUserAuthDto })
  // @ApiResponse({ status: 200, description: 'User updated successfully' })
  // @ApiResponse({ status: 404, description: 'User not found' })
  // @Patch(':id')
  // update(
  //   @Param('id') id: string,
  //   @Body() updateUserAuthDto: UpdateUserAuthDto,
  // ) {
  //   return this.userAuthService.update(+id, updateUserAuthDto);
  // }

  // @ApiOperation({ summary: 'Delete user by ID' })
  // @ApiParam({ name: 'id', type: String })
  // @ApiResponse({ status: 200, description: 'User deleted successfully' })
  // @ApiResponse({ status: 404, description: 'User not found' })
  // @Delete(':id')
  // remove(@Param('id') id: string) {
  //   return this.userAuthService.remove(+id);
  // }
}
