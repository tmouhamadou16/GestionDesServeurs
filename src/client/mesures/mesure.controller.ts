import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Req, UseGuards } from '@nestjs/common';
import { MesureService } from './service/mesure.service';
import { MesureEntity } from '../entities/mesure.entity/mesure.entity';
import { JwtAuthGuard } from 'src/user/guards/jwt-auth.guard';
import { Request } from 'express';
import { AddMesureDto } from './dto/Add-mesure.dto';
import { UpdateMesureDto } from './dto/Update-mesure.dto';
import { User } from 'src/decorators/user.decorators';

@Controller('mesure')
export class MesureController {

    constructor(private mesureService: MesureService){}

    @UseGuards(JwtAuthGuard)
    @Get()
    async getMesures(): Promise<MesureEntity[]>{
        return await this.mesureService.getMesures();
    }
    

    @UseGuards(JwtAuthGuard)
        @Post()
        async addMesure(
            @Body() addMesureDto: AddMesureDto,
            @Req() request: Request
        ):Promise<MesureEntity>{
            //console.log('user extracted from Request :', request.user);
            const user = request.user;
          return await this.mesureService.addMesure(addMesureDto);
        }


    @Get(':id')
        async getMesureById(
            @Param('id', ParseIntPipe) id,
        ):Promise<MesureEntity>{
            return await this.mesureService.findMesureById(id);
        }

    
    @Get('mesureClient/:id')
        async getMesureClientById(
            @Param('id', ParseIntPipe) id,
        ){
            return await this.mesureService.findMesureClientById(id);
        }

    
    
    @UseGuards(JwtAuthGuard)
        @Put(':id')
        async updateMesure(
            @Body() updateMesureDto: UpdateMesureDto,
            @Param('id', ParseIntPipe) id,
            @User() user
        ): Promise<MesureEntity>{
            return await this.mesureService.updateMesure(id, updateMesureDto);
        }

    
    @UseGuards(JwtAuthGuard)
        @Delete(':id')
        async softDeleteMesure(
            @Param('id', ParseIntPipe) id: number,
            @User() user
        ){
            return await this.mesureService.softDeleteMesure(id, user);
        }
    
        @UseGuards(JwtAuthGuard)
        @Get('restore/:id')
        async restoreMesure(
            @Param('id', ParseIntPipe) id: number,
            @User() user
        ){
            return await this.mesureService.restoreMesure(id, user);
        }
}
