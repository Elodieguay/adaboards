import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { User } from 'entities/user.entity';
import { UserService } from 'modules/user/user.service';


@Injectable()
export class AuthService {
    constructor(private readonly users: UserService, private readonly jwt: JwtService) {}

  async register(params: { fullname: string; email: string; password: string }) {
    const user = await this.users.createUser(params);
    const token = this.signUser(user);
    return {  token: String(token), fullname: user.fullname };
  }

  async validate(email: string, password: string): Promise<User> {
    const user = await this.users.findUserByEmail(email);
    if (!user) throw new UnauthorizedException('Invalid credentials');
    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) throw new UnauthorizedException('Invalid credentials');
    return user;
  }


  async login(payload: {email: string, password: string}) {
    const {email, password} = payload
    const user = await this.users.findUserByEmail(email);
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const validPassword = await bcrypt.compare(password, user.password);
    if (!validPassword) throw new UnauthorizedException('Invalid credentials');

    const token = this.signUser(user);
    return { token, fullname: user.fullname };
  }
  
  signUser(user: User) {
    return this.jwt.sign({ sub: user.id, email: user.email, fullname: user.fullname });
  }
}
