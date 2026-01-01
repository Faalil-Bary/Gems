import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
    constructor(private jwtService: JwtService) { }

    async login(loginDto: LoginDto) {
        // Phase 1: Simple local login (mocked user)
        const { username, password } = loginDto;

        // In a real app, we would check the password hash from the DB
        if (username === 'admin' && password === 'admin123') {
            const payload = { username, sub: 1 };
            return {
                access_token: this.jwtService.sign(payload),
            };
        }

        throw new UnauthorizedException('Invalid credentials');
    }
}
