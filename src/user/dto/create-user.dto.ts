import { IsArray, IsEmail, IsEnum, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { Permission } from '../../auth/permissions/permissions.enum';
import { ApiProperty } from '@nestjs/swagger';

export class CreateUserDto {
  @ApiProperty({
    example: 'User Name',
    description: 'Here user wiil enter their name',
  })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({
    example: 'demo@example.com',
  })
  @IsString()
  @IsEmail()
  @IsNotEmpty()
  email: string;
  
  @ApiProperty({
    example: 'demo@example8575',
  })
  @IsString()
  @IsNotEmpty()
  password: string;
  
  @ApiProperty({
    example: 'ADMIN',
  })
  role: string;

  @ApiProperty({
    example: '6841864168',
  })
  mobileNumber: string;

  @IsOptional()
  @IsArray()
  @IsEnum(Permission, { each: true })
  permissions?: Permission[];
}
