import { TimestampEntities } from "src/Generics/timestamp.entities";
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { ClientEntity } from "../client.entity/client.entity";

@Entity('mesure')
export class MesureEntity extends TimestampEntities{

    @PrimaryGeneratedColumn()
    id: number

    @Column()
    coup: string;

    @Column()
    epaule: string;

    @Column()
    mache: string

    // @ManyToOne(
    //     type => ClientEntity,
    //     (client) => client.mesures
    // )
    // client: ClientEntity
}
