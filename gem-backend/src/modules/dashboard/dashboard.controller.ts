import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { SummaryQueryDto } from './dto/summary-query.dto';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('dashboard')
// @UseGuards(JwtAuthGuard)
@Controller('dashboard')
export class DashboardController {
    constructor(private readonly dashboardService: DashboardService) { }

    @Get('summary')
    @ApiOperation({ summary: 'Get dashboard summary with filters' })
    getSummary(@Query() query: SummaryQueryDto) {
        return this.dashboardService.getSummary(query);
    }

    @Get('recent-sales')
    @ApiOperation({ summary: 'Get recent sales' })
    getRecentSales(@Query('limit') limit?: number) {
        return this.dashboardService.getRecentSales(limit);
    }
}
