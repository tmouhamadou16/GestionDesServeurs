import { Module } from '@nestjs/common';
import { ClientController } from './client.controller';
import { ClientService } from './client.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClientEntity } from './entities/client.entity/client.entity';
import { UserModule } from 'src/user/user.module';
import { MesureController } from './mesures/mesure.controller';
import { MesureService } from './mesures/service/mesure.service';
import { MesureEntity } from './entities/mesure.entity/mesure.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([ClientEntity, MesureEntity]),
    UserModule,
],
  controllers: [
    ClientController,
    MesureController
  ],
  providers: [
    ClientService,
    MesureService
  ]
})
export class ClientModule {}
