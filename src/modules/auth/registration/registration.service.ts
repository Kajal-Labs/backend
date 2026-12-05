import { Injectable } from '@nestjs/common';

import { PrismaService } from '../../../infra/database/prisma/prisma.service.js';
import { Argon2Service } from '../password/argon2.service.js';
import type { RegisterInput } from './registration.schema.js';

@Injectable()
export class RegistrationService {
    constructor(
        private readonly passwordHasher: Argon2Service,
        private readonly prisma: PrismaService,
    ) {}

    async register(data: RegisterInput) {
        // Hash the password using Argon2id.
        const passwordHash = await this.passwordHasher.hash(
            data.password,
        );

        // Create the user in PostgreSQL.
        const user = await this.prisma.user.create({
            data: {
                fullName: data.fullName,
                email: data.email,
                phone: data.phone ?? null,
                passwordHash,
            },
            select: {
                id: true,
                fullName: true,
                email: true,
                phone: true,
                status: true,
                emailVerifiedAt: true,
                createdAt: true,
            },
        });

        // Return only safe user information.
        return {
            message: 'Registration successful',
            data: user,
        };
    }
}