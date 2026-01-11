import { TimestampEntities } from "src/Generics/timestamp.entities";
import { Column, Entity, ManyToOne, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { MesureEntity } from "../mesure.entity/mesure.entity";
import { UserEntity } from "src/user/entites/user.entity/user.entity";


@Entity('clients')
export class ClientEntity extends TimestampEntities{
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    firstname: string;

    @Column()
    lastname: string;

    @Column()
    telephone: number;


    @ManyToOne(
        type => UserEntity,
        (user) => user.cls,
        // {
        //     cascade: true,
        //     nullable: true,
        //     //Nous permet de connaitre l'utilisateur qui a execute l'action
        //     eager: true
        // }
    )
    user: UserEntity;

    // @OneToMany(
    //     type => MesureEntity,
    //     (mesure) => mesure.client
    // )
    // mesures: MesureEntity[];
}

