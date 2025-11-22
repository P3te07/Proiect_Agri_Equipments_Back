import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from '../users/users.service';
import * as bcrypt from 'bcrypt';
import { LoginDto, RegisterDto } from './dto/login.dto';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const hashedPassword = await bcrypt.hash(registerDto.password, 10);
    const user = await this.usersService.create({
      ...registerDto,
      password: hashedPassword,
      role: 'client', // Default role
    });
    
    const { password, ...result } = user;
    return {
      user: result,
      access_token: this.generateToken(user),
    };
  }

  async login(loginDto: LoginDto) {
    console.log('🔍 Încercare de login pentru:', loginDto.email);
    
    const user = await this.usersService.findByEmail(loginDto.email);
    
    if (!user) {
      console.log('❌ User nu a fost găsit');
      throw new UnauthorizedException('Invalid credentials');
    }
    
    console.log('✅ User găsit:', user.email, 'Role:', user.role);
    
    const isPasswordValid = await bcrypt.compare(loginDto.password, user.password);
    console.log('🔑 Parola validă:', isPasswordValid);
    
    if (!isPasswordValid) {
      console.log('❌ Parolă incorectă');
      throw new UnauthorizedException('Invalid credentials');
    }

    const { password, ...result } = user;
    const token = this.generateToken(user);
    
    console.log('✅ Login cu succes! Role:', result.role);
    
    return {
      user: result,
      access_token: token,
    };
  }

  private generateToken(user: any) {
    const payload = { email: user.email, sub: user.id, role: user.role };
    console.log('🎫 Generare token cu payload:', payload);
    return this.jwtService.sign(payload);
  }
}