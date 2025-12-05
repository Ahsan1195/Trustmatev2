import { Controller, Get, Post, Body, Patch, Param, Query, UseGuards, Request } from '@nestjs/common';
import { BusinessesService } from './businesses.service';
import { CreateBusinessDto, UpdateBusinessDto } from './dto/business.dto';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('businesses')
export class BusinessesController {
    constructor(private readonly businessesService: BusinessesService) { }

    @UseGuards(JwtAuthGuard)
    @Post()
    create(@Request() req, @Body() createBusinessDto: CreateBusinessDto) {
        return this.businessesService.create(req.user.userId, createBusinessDto);
    }

    @Get()
    findAll(@Query() query: { search?: string; category?: string; page?: string }) {
        return this.businessesService.findAll({
            ...query,
            page: query.page ? parseInt(query.page) : 1,
        });
    }

    @Get(':slug')
    findOne(@Param('slug') slug: string) {
        return this.businessesService.findOne(slug);
    }

    @UseGuards(JwtAuthGuard)
    @Patch(':id')
    update(@Param('id') id: string, @Body() updateBusinessDto: UpdateBusinessDto) {
        return this.businessesService.update(id, updateBusinessDto);
    }
}
