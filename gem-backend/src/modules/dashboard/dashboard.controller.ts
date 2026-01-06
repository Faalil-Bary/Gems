import { Controller, Get, Query, UseGuards, Request } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { SummaryQueryDto } from './dto/summary-query.dto';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@ApiTags('dashboard')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('dashboard')
export class DashboardController {
    constructor(private readonly dashboardService: DashboardService) { }

    @Get('summary')
    @ApiOperation({ summary: 'Get dashboard summary with filters' })
    getSummary(@Query() query: SummaryQueryDto, @Request() req: any) {
        return this.dashboardService.getSummary(req.user.sub, query);
    }

    @Get('recent-sales')
    @ApiOperation({ summary: 'Get recent sales' })
    getRecentSales(@Query('limit') limit: number = 5, @Request() req: any) {
        return this.dashboardService.getRecentSales(req.user.sub, limit);
    }
}
