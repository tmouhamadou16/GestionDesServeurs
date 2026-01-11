import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TodoModule } from './todo/todo.module';
import { FirstMiddleware } from './middlewares/first/first.middleware';
import { logger } from './middlewares/first/logger.middleware';
import { HelmetMiddleware } from '@nest-middlewares/helmet';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule} from '@nestjs/typeorm';
import { ClientModule } from './client/client.module';
import { UserModule } from './user/user.module';
import * as dotenv from 'dotenv';

dotenv.config();


@Module({
  imports: [
    TodoModule,
    ConfigModule.forRoot({
      isGlobal: true
    }),
    TypeOrmModule.forRoot({
      // type: 'mysql',
      // host: 'localhost',
      // port: 3306,
      // username: 'root',
      // password: '',
      // database: 'nest-cours',
      type: 'mysql',
      host: process.env.DB_HOST,
      port: parseInt(process.env.DB_PORT),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: ["dist/**/*.entity{.ts,.js}"],
      synchronize: true

    }),
    ClientModule,
    UserModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule{
  configure(consumer: MiddlewareConsumer) {
    //consumer.apply(FirstMiddleware).forRoutes('');
    //consumer.apply(FirstMiddleware).forRoutes('todo');
    consumer.apply(FirstMiddleware, logger).forRoutes('hello',{
      path: 'todo',
      method: RequestMethod.GET
    },
  {
      path: 'todo*',
      method: RequestMethod.DELETE
    }
  )//.apply(logger).forRoutes('')
  .apply(HelmetMiddleware).forRoutes('')
  ;
  }
}
