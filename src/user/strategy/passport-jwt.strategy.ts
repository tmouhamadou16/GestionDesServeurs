
import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Repository } from 'typeorm';
import { UserEntity } from '../entites/user.entity/user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { PayloadInterface } from '../interface/payload.interface';


@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private configService: ConfigService,
    @InjectRepository(UserEntity)
    private userRepository: Repository<UserEntity>
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get('SECRET'),
    });
  }

  async validate(payload: PayloadInterface) {
    //J'ai recupéré mon user
    //console.log(payload);
    const user = await this.userRepository.findOne({where:{username: payload.username}});

    //Si le user existe je le retourne et la automatiquement ce que je retourne dans validate
    //est mis dans le request
    if (user) {
      //Option 1 ou 2
        // const {password, salt,...result} = user;
        // return result;
      //Option 2
      delete user.salt;
      delete user.password;
      return user;
    }else{
    //Si non je declenche une erreur
        throw new UnauthorizedException();
    }
  }
}
