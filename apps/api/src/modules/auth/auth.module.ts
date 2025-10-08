import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { AuthController } from './auth.controller';
import { UserService } from 'modules/user/user.service';
import { UserModule } from 'modules/user/user.module';
import { JwtStrategy } from './jwt.strategy';


@Module({
  imports: [
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const secret = configService.get<string>('JWT_SECRET')
        if(!secret) {throw new Error('JWT_SECRET is not defined')}
        return{
          secret,
          signOptions: {
              expiresIn: configService.get<string>('JWT_EXPIRE_IN') || '1h',
          }
        }
       
      },
    }),
    UserModule
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    JwtStrategy
]
})
export class AuthModule {}
