import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateBusinessDto, UpdateBusinessDto } from './dto/business.dto';

@Injectable()
export class BusinessesService {
    constructor(private prisma: PrismaService) { }

    async create(userId: string, createBusinessDto: CreateBusinessDto) {
        return this.prisma.business.create({
            data: {
                ...createBusinessDto,
                ownerId: userId,
            },
        });
    }

    async findAll(query: { search?: string; category?: string; page?: number }) {
        const { search, category, page = 1 } = query;
        const take = 10;
        const skip = (page - 1) * take;

        const where: any = {};
        if (search) {
            where.OR = [
                { name: { contains: search, mode: 'insensitive' } },
                { description: { contains: search, mode: 'insensitive' } },
            ];
        }
        if (category) {
            where.categories = { has: category };
        }

        const [items, total] = await Promise.all([
            this.prisma.business.findMany({
                where,
                take,
                skip,
                include: { _count: { select: { reviews: true } } },
            }),
            this.prisma.business.count({ where }),
        ]);

        return { items, total, page, pages: Math.ceil(total / take) };
    }

    async findOne(slug: string) {
        const business = await this.prisma.business.findUnique({
            where: { slug },
            include: {
                reviews: {
                    take: 5,
                    orderBy: { createdAt: 'desc' },
                    include: { user: { select: { name: true, avatarUrl: true } } },
                },
            },
        });
        if (!business) throw new NotFoundException('Business not found');
        return business;
    }

    async update(id: string, updateBusinessDto: UpdateBusinessDto) {
        return this.prisma.business.update({
            where: { id },
            data: updateBusinessDto,
        });
    }
}
