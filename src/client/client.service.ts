import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { Any, FindManyOptions, Repository } from 'typeorm';
import { ClientEntity } from './entities/client.entity/client.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { AddClientDto } from './dto/Add-client.dto';
import { UpdateClientDto } from './dto/Update-client.dto';
import { count } from 'rxjs';
import { UserEntity } from 'src/user/entites/user.entity/user.entity';
import { UserRoleEnum } from 'src/enums/user-role.enum';
import { UserService } from 'src/user/user.service';

@Injectable()
export class ClientService {
    constructor(
        @InjectRepository(ClientEntity)
        private clientRepository:Repository<ClientEntity>,
        private userService: UserService
    ){}

    async getClients(): Promise<ClientEntity[]>{
        return await this.clientRepository.find();
    }

    // async getClients(user): Promise<ClientEntity[]>{
    //     if (user.role === UserRoleEnum.ADMIN) {
    //         return await this.clientRepository.find();
    //     }
    //     return await this.clientRepository.findBy({user:user});
    // }

    async findClientById2(id: number, user){
        const client = await this.clientRepository.findOne({where:{id:id}});
        if (! client) {
            throw new NotFoundException(`Le client d'id ${id} n'existe pas`);
        }
        // Si on est admin ou si on est admin et on a pas de user
                            // Methode 1
        // if (user.role === UserRoleEnum.ADMIN || (client.user && client.user.id === user.id)) {
        //     return client;   
        // }else{
        //     throw new UnauthorizedException();
        // }
                            // Methode 1
        if (this.userService.isOwnerOrAdmin(client, user)) {
            return client;   
        }else{
            throw new UnauthorizedException();
        }

    }

    async findClientById(id: number){
        const client = await this.clientRepository.findOne({where:{id:id}});
        if (! client) {
            throw new NotFoundException(`Le user d'id ${id} n'existe pas`);
        }
        return client;
    }

    async addClient(client: AddClientDto, user):Promise<ClientEntity>{
        //Creation d'un client a partir de mon ClientDto
        const newClient = this.clientRepository.create(client);
        //Je cherche dans mon newClient le propriete user puis je stocke mon utilisateur
        newClient.user = user;
        return await this.clientRepository.save(newClient);
    }

    async updateClient(id: number, client: UpdateClientDto): Promise<ClientEntity>{
        //...client : c'est l'operateur "split" il va me permetre de decompose l'objet en l'ensemble de ses elements 
        //On récupére le client d'id id et ensuite on remplace les anciennes valeurs de ce client
        // par ceux du client passé en paramètre
        const newClient = await this.clientRepository.preload({
            id,
            ...client
        });
        //Tester le cas ou le client d'id id n'existe pas
        if (! newClient) {
            throw new NotFoundException(`Le client d'id ${id} n'existe pas`);
        }
        else{
            // On va sauvegarder la nouvelle entité donc le nouveau client
        return await this.clientRepository.save(newClient);
        }
        // if (this.userService.isOwnerOrAdmin(newClient, user)) {
        // return await this.clientRepository.save(newClient);   
        // }else{
        //     throw new UnauthorizedException();
        // }
    }

    updateClient2(updateCriteria, client: UpdateClientDto){
        return this.clientRepository.update(updateCriteria, client);
    }

    // async removeClient(id: number){
    //     // const newClient = await this.clientRepository.findOne({where:{id:id}});
    //     // if (! newClient) {
    //     //     throw new NotFoundException(`Le client d'id ${id} n'existe pas`);
    //     // }
    //     const clientToRemove = await this.findClientById(id);
    //     return await this.clientRepository.remove(clientToRemove);
    // }

    async deleteClient(id: number){
        return await this.clientRepository.delete(id);
    }

    async softDeleteClient(id: number, user){
        const client = await this.clientRepository.findOne({where:{id:id}});
        //console.log(client);
        
        if (! client) {
            throw new NotFoundException(`Le client d'id ${id} n'existe pas`);
        }
        if (this.userService.isOwnerOrAdmin(client, user)) {
            // On va sauvegarder la nouvelle entité donc le nouveau client
            return this.clientRepository.softDelete(id);   
        }else{
            throw new UnauthorizedException();
        }
    }

    async restoreClient(id: number, user){
        const client = await this.clientRepository.query("select * from clients where id= ?", [id]);
        //console.log(client);
        
        if (! client) {
            throw new NotFoundException(`Le client d'id ${id} n'existe pas`);
        }
        if (this.userService.isOwnerOrAdmin(client, user)) {
            // On va sauvegarder la nouvelle entité donc le nouveau client
            return await this.clientRepository.restore(id);   
        }else{
            throw new UnauthorizedException();
        }
    }

    async statClientNumberByPhone(){
        // Creer un queryBuilder
        const qb = this.clientRepository.createQueryBuilder("client");
        // Chercher le nombre de client par telephone
         qb.select("client.telephone, count(client.id) as nombreDeClient")
            .groupBy("client.telephone");
            console.log(qb.getSql());
            return await qb.getRawMany();
    }
}
