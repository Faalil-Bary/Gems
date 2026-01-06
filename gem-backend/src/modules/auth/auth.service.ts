import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LoginDto } from './dto/login.dto';
import { PrismaService } from '../../prisma/prisma.service';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
    constructor(
        private jwtService: JwtService,
        private prisma: PrismaService,
    ) { }

    async login(loginDto: LoginDto) {
        const { username, password } = loginDto;

        const user = await this.prisma.user.findUnique({
            where: { username },
        });

        if (user && await bcrypt.compare(password, user.password)) {
            const payload = { username, sub: user.id };
            return {
                access_token: this.jwtService.sign(payload),
            };
        }

        throw new UnauthorizedException('Invalid credentials');
    }
}

