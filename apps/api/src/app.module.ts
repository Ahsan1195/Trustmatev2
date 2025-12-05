import { Module } from '@nestjs/common';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { PrismaModule } from './prisma/prisma.module';
import { BusinessesModule } from './businesses/businesses.module';
import { ReviewsModule } from './reviews/reviews.module';

@Module({
    imports: [
        PrismaModule,
        AuthModule,
        UsersModule,
        BusinessesModule,
        ReviewsModule,
    ],
    controllers: [],
    providers: [],
})
export class AppModule { }
