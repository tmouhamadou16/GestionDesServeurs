import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Put, UseGuards } from '@nestjs/common';
import { UserService } from './user.service';
import { UserRegisterDto } from './dto/user-register.dto';
import { UserEntity } from './entites/user.entity/user.entity';
import { LoginCredentialsDto } from './dto/login-credentials.dto';
import { UpdateUserDto } from './dto/Update-user.dto';
import { UpdateUserPasswordDto } from './dto/update-user-password.dto';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@Controller('user')
export class UserController {
    constructor(
        private userService: UserService
    ){}

    //@UseGuards(JwtAuthGuard)
    @Get()
    async getAllUser():Promise<UserEntity[]>{
        return await this.userService.getAllUser();
    }

    @Post()
    async register(
        @Body() userData: UserRegisterDto
    ): Promise<Partial<UserEntity>>{
        return await this.userService.register(userData);
    }

    @Post('login')
    async login(
        @Body() credentials: LoginCredentialsDto
    ){
        return await this.userService.login(credentials);
    }

    @Patch(':id')
    async changePassword(
            @Body() updateUserPasswordDto: UpdateUserPasswordDto,
            @Param('id', ParseIntPipe) id,
            //@User() user
        ){
          //const  {oldPassword, newPassword} = changeObjectUser;
          //const  {oldPassword, newPassword} = changeObjectUser;
          return await this.userService.changePassword2(id, updateUserPasswordDto);
        }

    @Get(':id')
    async getUserById(
        @Param('id', ParseIntPipe) id,
        //@User() user
    ):Promise<UserEntity>{
        return await this.userService.findUserById(id);
    }
    

    @Delete(':id')
    async softDeleteClient(
        @Param('id', ParseIntPipe) id: number,
        //@User() user
    ){
        return await this.userService.softDeleteUser(id);
    }

    @Put('updateUser/:id')
    async updateUser(
        @Body() updateUserDto: UpdateUserDto,
        @Param('id', ParseIntPipe) id: number,
        //@User() user
    ): Promise<UserEntity>{
        return await this.userService.updateUser(id, updateUserDto);
    }

    @Get('restore/:id')
    async restoreUser(
        @Param('id', ParseIntPipe) id: number,
        //@User() user
    ){
        return await this.userService.restoreUser(id);
    }
}
