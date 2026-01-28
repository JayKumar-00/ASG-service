import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './auth/auth.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { UserModule } from './user/user.module';
import { UserAuthModule } from './user-auth/user-auth.module';
import { MongooseModule } from '@nestjs/mongoose';
import { InventoryModule } from './inventory/inventory.module';
import { InwardModule } from './inward/inward.module';
import { OutwardModule } from './outward/outward.module';
import { DoReportModule } from './do-report/do-report.module';
import { LabourDetailModule } from './labour-detail/labour-detail.module';
import { FinancerDetailModule } from './financer-detail/financer-detail.module';
import { MapModule } from './map/map.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    MongooseModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        uri: configService.get<string>('MONGO_URI'),
      }),
    }),
    AuthModule,
    UserModule,
    UserAuthModule,
    InventoryModule,
    InwardModule,
    OutwardModule,
    DoReportModule,
    LabourDetailModule,
    FinancerDetailModule,
    MapModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
