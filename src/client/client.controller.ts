import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Put, Req, UseGuards } from '@nestjs/common';
import { ClientService } from './client.service';
import { ClientEntity } from './entities/client.entity/client.entity';
import { AddClientDto } from './dto/Add-client.dto';
import { UpdateClientDto } from './dto/Update-client.dto';
import { JwtAuthGuard } from 'src/user/guards/jwt-auth.guard';
import { Request } from 'express';
import { User } from 'src/decorators/user.decorators';
import { UserEntity } from 'src/user/entites/user.entity/user.entity';


@Controller('client')
export class ClientController {
    constructor(private clientService: ClientService){}


    @UseGuards(JwtAuthGuard) 
    @Get()
    async getClients(
        //@User() user
        //@Req() request: Request
    ):Promise<ClientEntity[]>{
        //const user = request.user;
        //console.log(user);
        //return await this.clientService.getClients(user);
        return await this.clientService.getClients();
    }

    @UseGuards(JwtAuthGuard)
    @Post()
    async addClient(
        @Body() addClientDto: AddClientDto,
        @Req() request: Request
    ):Promise<ClientEntity>{
        //console.log('user extracted from Request :', request.user);
        const user = request.user;
      return await this.clientService.addClient(addClientDto, user);
    }

    @UseGuards(JwtAuthGuard)
    @Patch()
    updateClient2(
        @Body() updateObjectClient,
        @User() user
    ){
      const  {updateCriteria, updateClientDto} = updateObjectClient;
      return this.clientService.updateClient2(updateCriteria, updateClientDto);
    }

    @UseGuards(JwtAuthGuard)
    // Chercher le nombre de client par telephone
    @Get('stats')
    async statClientNumberByPhone(){
        return await this.clientService.statClientNumberByPhone();
    }

    // @Delete(':id')
    // async removeClient(
    //     @Param('id', ParseIntPipe) id: number
    // ){
    //     return await this.clientService.deleteClient(id);
    // }

    // @UseGuards(JwtAuthGuard)
    // @Get(':id')
    // async getClientById2(
    //     @Param('id', ParseIntPipe) id,
    //     @User() user
    // ):Promise<ClientEntity>{
    //     return await this.clientService.findClientById2(id, user);
    // }


    //@UseGuards(JwtAuthGuard)
    @Get(':id')
    async getClientById(
        @Param('id', ParseIntPipe) id,
    ):Promise<ClientEntity>{
        return await this.clientService.findClientById(id);
    }

    @UseGuards(JwtAuthGuard)
    @Put(':id')
    async updateClient(
        @Body() updateClientDto: UpdateClientDto,
        @Param('id', ParseIntPipe) id,
        @User() user
    ): Promise<ClientEntity>{
        return await this.clientService.updateClient(id, updateClientDto);
    }


    @UseGuards(JwtAuthGuard)
    @Delete(':id')
    async softDeleteClient(
        @Param('id', ParseIntPipe) id: number,
        @User() user
    ){
        return await this.clientService.softDeleteClient(id, user);
    }

    @UseGuards(JwtAuthGuard)
    @Get('restore/:id')
    async restoreClient(
        @Param('id', ParseIntPipe) id: number,
        @User() user
    ){
        return await this.clientService.restoreClient(id, user);
    }
}
