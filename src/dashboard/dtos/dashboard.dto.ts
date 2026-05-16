import { IsNotEmpty, IsString } from 'class-validator';

export class DashboardQueryDto {
  @IsString()
  @IsNotEmpty()
  wallet: string;
}

export class DashboardStatsResponseDto {
  activeRules: number;
  tokensMonitored: number;
  triggersToday: number;
}

export class DashboardOverviewResponseDto {
  recentLogs: any[];
  rules: any[];
}
