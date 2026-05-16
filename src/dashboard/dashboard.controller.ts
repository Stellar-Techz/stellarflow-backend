import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { DashboardQueryDto } from './dtos/dashboard.dto';
// import { AuthGuard } from '@nestjs/passport';

// @UseGuards(AuthGuard('jwt'))
@Controller('dashboard')
export class DashboardController {
    constructor(private dashboardService: DashboardService) { }

    @Get('stats')
    getStats(@Query() query: DashboardQueryDto) {
        return this.dashboardService.getStats(query.wallet);
    }

    @Get('overview')
    getOverview(@Query() query: DashboardQueryDto) {
        return this.dashboardService.getOverview(query.wallet);
    }
}