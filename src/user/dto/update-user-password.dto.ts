import { IsOptional, IsString } from "class-validator";

export class UpdateUserPasswordDto{

    @IsOptional()
    @IsString()
    oldPassword: string;

    @IsOptional()
    @IsString()
    newPassword: string;
}