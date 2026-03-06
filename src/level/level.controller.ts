import { Controller, Req, UseGuards, Get, Post, Query, Delete, Body, Param } from '@nestjs/common';
import { LevelService } from './level.service';
import { CreateLevelDto, UnlockLevel } from './level.dtos';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('levels')
@Controller('levels')
export class LevelController {
    constructor(private readonly levelService: LevelService) { }

    @Post()
    create(@Body() dto: CreateLevelDto) {
        return this.levelService.create(dto);
    }

    @Post('/unlock')
    unlockLevel(@Body() dto: UnlockLevel) {
        return this.levelService.unlockLevel(dto);
    }

    @Get()
    findAllUnlockedLevels(@Req() req) {
        console.log('user id : ' + req.user.userId);
        const userId = req.user.userId;
        return this.levelService.findAllLevelsByUserId(userId);
    }

    @Get(':id')
    async findOne(@Param('id') id: string, @Req() req) {
        const userId = req.user.userId;
        return this.levelService.getAllQuizByLevelId(userId, id);
    }
}
