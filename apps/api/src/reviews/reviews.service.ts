import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateReviewDto, UpdateReviewDto } from './dto/review.dto';

@Injectable()
export class ReviewsService {
    constructor(private prisma: PrismaService) { }

    async create(userId: string, createReviewDto: CreateReviewDto) {
        // Check if business exists
        const business = await this.prisma.business.findUnique({
            where: { id: createReviewDto.businessId },
        });
        if (!business) throw new NotFoundException('Business not found');

        // Check if user already reviewed this business (optional rule)
        const existingReview = await this.prisma.review.findFirst({
            where: { userId, businessId: createReviewDto.businessId },
        });
        if (existingReview) throw new ForbiddenException('You have already reviewed this business');

        return this.prisma.review.create({
            data: {
                ...createReviewDto,
                userId,
            },
        });
    }

    async findAllByBusiness(businessId: string, page: number = 1) {
        const take = 10;
        const skip = (page - 1) * take;

        const [items, total] = await Promise.all([
            this.prisma.review.findMany({
                where: { businessId, status: 'PUBLISHED' },
                take,
                skip,
                orderBy: { createdAt: 'desc' },
                include: { user: { select: { name: true, avatarUrl: true } } },
            }),
            this.prisma.review.count({ where: { businessId, status: 'PUBLISHED' } }),
        ]);

        return { items, total, page, pages: Math.ceil(total / take) };
    }

    async findOne(id: string) {
        const review = await this.prisma.review.findUnique({
            where: { id },
            include: { user: true, business: true },
        });
        if (!review) throw new NotFoundException('Review not found');
        return review;
    }

    async update(userId: string, id: string, updateReviewDto: UpdateReviewDto) {
        const review = await this.findOne(id);
        if (review.userId !== userId) {
            throw new ForbiddenException('You can only edit your own reviews');
        }

        return this.prisma.review.update({
            where: { id },
            data: {
                ...updateReviewDto,
                editedAt: new Date(),
            },
        });
    }

    async remove(userId: string, id: string) {
        const review = await this.findOne(id);
        if (review.userId !== userId) {
            throw new ForbiddenException('You can only delete your own reviews');
        }
        return this.prisma.review.delete({ where: { id } });
    }
}
