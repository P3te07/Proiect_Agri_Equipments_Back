import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { EquipmentModule } from './equipment/equipment.module';
import { ContactModule } from './contact/contact.module';
import { User } from './users/entities/user.entity';
import { Equipment } from './equipment/entities/equipment.entity';
import { Contact } from './contact/entity/contact.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env'
    }),
    TypeOrmModule.forRoot({
        type: 'mssql' as const,
        host: process.env.DB_HOST || 'localhost',
        port: +process.env.DB_PORT! || 1433,
        username: process.env.DB_USERNAME || 'ag_app_user',
        password: process.env.DB_PASSWORD || 'HelloWorld!',
        database: process.env.DB_DATABASE || 'Agri_Lease',
        autoLoadEntities: true,
        synchronize: true, // Set to false in production!
        options: {
          encrypt: false,
          trustServerCertificate: true,
          enableArithAbort: true,
        },
    }),
    AuthModule,
    UsersModule,
    EquipmentModule,
    ContactModule,
  ],
})
export class AppModule {}