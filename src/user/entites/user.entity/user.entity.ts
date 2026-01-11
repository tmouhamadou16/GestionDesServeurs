import { ClientEntity } from "src/client/entities/client.entity/client.entity";
import { UserRoleEnum } from "src/enums/user-role.enum";
import { TimestampEntities } from "src/Generics/timestamp.entities";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity('users')
export class UserEntity extends TimestampEntities{
    
    @PrimaryGeneratedColumn()
    id: number;

    @Column({
        length: 50,
        unique: true
    })
    username: string;

    @Column({
        unique: true
    })
    email: string;

    @Column()
    password: string;

    @Column()
    salt: string;

    @Column({
        type: 'enum',
        enum: UserRoleEnum,
        default: UserRoleEnum.USER
    })
    role: string;

    @OneToMany(
        type => ClientEntity,
        (client) => client.user,
        {
            cascade: true,
            nullable: true,
            //Nous permet de connaitre l'utilisateur qui a execute l'action
            eager: true
        }
    )
    cls: ClientEntity
}
