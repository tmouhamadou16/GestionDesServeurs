import { IsNotEmpty, IsNumber, IsString, Max, Min } from "class-validator";


export class AddMesureDto{

    @IsNotEmpty()
    @IsString()
    coup: string;

    @IsNotEmpty()
    @IsString()
    epaule: string;

    @IsNotEmpty()
    @IsString()
    mache: string;

    @IsNotEmpty()
    @IsString()
    tourM: string;

    @IsNotEmpty()
    @IsString()
    poitrine: string;

    @IsNotEmpty()
    @IsString()
    taille: string;

    @IsNotEmpty()
    @IsString()
    longueurB: string;

    @IsNotEmpty()
    @IsString()
    longueurGB: string;

    @IsNotEmpty()
    @IsString()
    ceinture: string;

    @IsNotEmpty()
    @IsString()
    hanche: string;

    @IsNotEmpty()
    @IsString()
    fesse: string;

    @IsNotEmpty()
    @IsString()
    cuisse: string;

    @IsNotEmpty()
    @IsString()
    genou: string;

    @IsNotEmpty()
    @IsString()
    pantalonL: string;

    @IsNotEmpty()
    @IsString()
    bas: string;

}