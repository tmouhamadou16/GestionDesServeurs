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

    @Column()
    tourM: string

    @Column()
    poitrine: string

    @Column()
    taille: string

    @Column()
    longueurB: string

    @Column()
    longueurGB: string

    @Column()
    ceinture: string

    @Column()
    hanche: string

    @Column()
    fesse: string

    @Column()
    cuisse: string

    @Column()
    genou: string

    @Column()
    pantalonL: string

    @Column()
    bas: string

    @ManyToOne(() => ClientEntity, (clientEntity) => clientEntity.mesures)
    client: ClientEntity;
}
