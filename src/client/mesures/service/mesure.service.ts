import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { MesureEntity } from 'src/client/entities/mesure.entity/mesure.entity';
import { Repository } from 'typeorm';
import { AddMesureDto } from '../dto/Add-mesure.dto';
import { UpdateMesureDto } from '../dto/Update-mesure.dto';
import { UserService } from 'src/user/user.service';

@Injectable()
export class MesureService {

    constructor(
        @InjectRepository(MesureEntity)
        private mesureRepositotry: Repository<MesureEntity>,
        private userService: UserService
    ){}

    async getMesures(): Promise<MesureEntity[]>{
        return await this.mesureRepositotry.find();
    }

    async findMesureById(id: number){
            const mesure = await this.mesureRepositotry.findOne({where:{id:id}});
            if (! mesure) {
                throw new NotFoundException(`Le mesure d'id ${id} n'existe pas`);
            }
            return mesure;
        }

    async addMesure(mesure: AddMesureDto):Promise<MesureEntity>{
            //Creation d'un client a partir de mon ClientDto
            const newMesure = this.mesureRepositotry.create(mesure);
            return await this.mesureRepositotry.save(newMesure);
        }


    async updateMesure(id: number, mesure: UpdateMesureDto): Promise<MesureEntity>{
            //...client : c'est l'operateur "split" il va me permetre de decompose l'objet en l'ensemble de ses elements 
            //On récupére le mesure d'id id et ensuite on remplace les anciennes valeurs de ce mesure
            // par ceux du mesure passé en paramètre
            const newMesure = await this.mesureRepositotry.preload({
                id,
                ...mesure
            });
            //Tester le cas ou le mesure d'id id n'existe pas
            if (! newMesure) {
                throw new NotFoundException(`Le mesure d'id ${id} n'existe pas`);
            }
            else{
                // On va sauvegarder la nouvelle entité donc le nouveau mesure
            return await this.mesureRepositotry.save(newMesure);
            }
            // if (this.userService.isOwnerOrAdmin(newMesure, user)) {
            // return await this.mesureRepository.save(newMesure);   
            // }else{
            //     throw new UnauthorizedException();
            // }
        }


    async deleteMesure(id: number){
        return await this.mesureRepositotry.delete(id);
    }


    async softDeleteMesure(id: number, user){
            const mesure = await this.mesureRepositotry.findOne({where:{id:id}});
            //console.log(mesure);
            
            if (! mesure) {
                throw new NotFoundException(`Le mesure d'id ${id} n'existe pas`);
            }
            if (this.userService.isOwnerOrAdmin(mesure, user)) {
                // On va sauvegarder la nouvelle entité donc le nouveau mesure
                return this.mesureRepositotry.softDelete(id);   
            }else{
                throw new UnauthorizedException();
            }
        }

    async restoreMesure(id: number, user){
        const mesure = await this.mesureRepositotry.query("select * from mesure where id= ?", [id]);
        //console.log(mesure);
        
        if (! mesure) {
            throw new NotFoundException(`Le mesure d'id ${id} n'existe pas`);
        }
        if (this.userService.isOwnerOrAdmin(mesure, user)) {
            // On va sauvegarder la nouvelle entité donc le nouveau mesure
            return await this.mesureRepositotry.restore(id);   
        }else{
            throw new UnauthorizedException();
        }
    }


    async findMesureClientById(clientId?: number){
        // Creer un queryBuilder
        const qb = this.mesureRepositotry.createQueryBuilder('mesure');
        // Verification explicite de null/undefined
        if(clientId !== null && clientId !== undefined){
            qb.where('mesure.clientId = :clientId', {clientId});
            //console.log(qb.getSql());
        }
         
        return await qb.getMany();
    }
}
