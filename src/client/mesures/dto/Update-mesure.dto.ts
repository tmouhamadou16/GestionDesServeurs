import { IsNotEmpty, IsNumber, IsOptional, IsString, Max, Min } from "class-validator";

export class UpdateMesureDto{

        @IsOptional()
        @IsString()
        coup: string;
    
        @IsOptional()
        @IsString()
        epaule: string;
    
        @IsOptional()
        @IsString()
        mache: string;
    
        @IsOptional()
        @IsString()
        tourM: string;
    
        @IsOptional()
        @IsString()
        poitrine: string;
    
        @IsOptional()
        @IsString()
        taille: string;
    
        @IsOptional()
        @IsString()
        longueurB: string;
    
        @IsOptional()
        @IsString()
        longueurGB: string;
    
        @IsOptional()
        @IsString()
        ceinture: string;
    
        @IsOptional()
        @IsString()
        hanche: string;
    
        @IsOptional()
        @IsString()
        fesse: string;
    
        @IsOptional()
        @IsString()
        cuisse: string;
    
        @IsOptional()
        @IsString()
        genou: string;
    
        @IsOptional()
        @IsString()
        pantalonL: string;
    
        @IsOptional()
        @IsString()
        bas: string;
}