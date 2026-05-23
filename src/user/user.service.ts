import { ConflictException, Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { UserRegisterDto } from './dto/user-register.dto';
import { Repository } from 'typeorm';
import { UserEntity } from './entites/user.entity/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { LoginCredentialsDto } from './dto/login-credentials.dto';
import { JwtService } from '@nestjs/jwt';
import { UserRoleEnum } from 'src/enums/user-role.enum';
import { UpdateUserDto } from './dto/Update-user.dto';
import { UpdateUserPasswordDto } from './dto/update-user-password.dto';

@Injectable()
export class UserService {

    constructor(
        @InjectRepository(UserEntity)
        private userRepository: Repository<UserEntity>,
        private jwtService: JwtService
    ){}

    async register(userData: UserRegisterDto): Promise<Partial<UserEntity>>{
        //const {username, email, password} = userData;
        const user = this.userRepository.create({
            ...userData
        });
        user.salt = await bcrypt.genSalt();
        user.password = await bcrypt.hash(user.password, user.salt);

        try {
            await this.userRepository.save(user);
        } catch(e){
            throw new ConflictException(`Le username et le password doivent ếtre unique`);
        }

        // delete user.password;
        // delete user.salt;
        // return user;
        return {
            id: user.id,
            username: user.username,
            email: user.email,
            password: user.password,
            role: user.role
        }
    }

    async login(credentials: LoginCredentialsDto){
        //Recupére le login et le mot de passe
        const {username, password } = credentials;
        //On peut se logger via le password ou le username
        
        //Verifier est ce qu'il ya un user avec ce login ou pwd
        const user = await this.userRepository.createQueryBuilder("user")
            .where("user.username = :username or user.email = :username",
                {username}
            )
            .getOne();
            //console.log(user);
            
        //Si not user je déclenche une erreur 
        if(!user){
            throw new NotFoundException('username ou password erronée');
        }
        //Si oui verifier est ce que le mdp est correct ou pas
        const hashedPassword = await bcrypt.hash(password, user.salt);
        if (hashedPassword === user.password) {
            //Au lieu de retourne des infos on va retourner un token
            // return {
            //     username,
            //     email: user.email,
            //     role: user.role
            // }
            const payload = {
                username: user.username,
                email: user.email,
                role: user.role
            }
            const jwt = await this.jwtService.sign(payload);
            return {
                "access_token": jwt
                // username: user.username,
                // userId: user.id
            }
        }else{
            //Si le mdp est incorrect je declenche une erreur
            throw new NotFoundException('username ou password erronée');
        }
    }

    isOwnerOrAdmin(objet, user){
       return user.role === UserRoleEnum.ADMIN || (objet.user && objet.user.id === user.id);
    }

    async getAllUser():Promise<UserEntity[]>{
        return await this.userRepository.find();
    }

    async findUserById(id: number){
        const user = await this.userRepository.findOne({where:{id:id}});
        if (! user) {
            throw new NotFoundException(`Le user d'id ${id} n'existe pas`);
        }
        return user;
    }


    async updateUser(id: number, user: UpdateUserDto): Promise<UserEntity>{
        //...user : c'est l'operateur "split" il va me permetre de decompose l'objet en l'ensemble de ses elements 
        //On récupére le user d'id id et ensuite on remplace les anciennes valeurs de ce user
        // par ceux du user passé en paramètre
        const newUser = await this.userRepository.preload({
            id,
            ...user
        });
        //Tester le cas ou le user d'id id n'existe pas
        if (! newUser) {
            throw new NotFoundException(`Le user d'id ${id} n'existe pas`);
        }
            // On va sauvegarder la nouvelle entité donc le nouveau user
        return await this.userRepository.save(newUser);   
    }
    
    async changePassword(updatePassword, userData: UserRegisterDto){
        const user = this.userRepository.create({
            ...userData
        });
        user.salt = await bcrypt.genSalt();
        user.password = await bcrypt.hash(user.password, user.salt);

        try {
            await this.userRepository.update(updatePassword, user);
        } catch(e){
            throw new ConflictException(`Entrer le bon Password !!!`);
        }
        
        return {
            message: 'Password modifier avec succés !!!'
        }
    }

    async changePassword2(id:number, updateUserPasswordDto: UpdateUserPasswordDto){
        //Recupére l'ancien PW et le nouveau PW
        const {oldPassword, newPassword } = updateUserPasswordDto;
        //Verifier est ce qu'il ya un user avec ce login ou pwd
        const user = await this.userRepository.createQueryBuilder("user")
            .where("user.id = :id",{id}).getOne();
            //Si oui verifier est ce que le mdp est correct ou pas
        const hashedPassword = await bcrypt.hash(oldPassword, user.salt);
        if (hashedPassword === user.password) {
            user.salt = await bcrypt.genSalt();
            user.password = await bcrypt.hash(newPassword, user.salt);
            await this.userRepository.save(user);
        }else{
            //Si le mdp est incorrect je declenche une erreur
            throw new ConflictException('Entrer le bon Password !!!');
        }
    }
    

    async deleteUser(id: number){
        return await this.userRepository.delete(id);
    }
    
    async softDeleteUser(id: number){
        const user = await this.userRepository.findOne({where:{id:id}});
        //console.log(client);
        
        if (! user) {
            throw new NotFoundException(`Le user d'id ${id} n'existe pas`);
        }
            // On va sauvegarder la nouvelle entité donc le nouveau user
            return this.userRepository.softDelete(id);   
    }
    
    async restoreUser(id: number){
        const user = await this.userRepository.query("select * from users where id= ?", [id]);
        //console.log(user);
        
        if (! user) {
            throw new NotFoundException(`Le user d'id ${id} n'existe pas`);
        }
            // On va sauvegarder la nouvelle entité donc le nouveau user
            return await this.userRepository.restore(id);   
    }
}
