import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Delete,
  Patch,
  UseGuards
} from '@nestjs/common';
import { RulesService } from './rules.service';
import { CreateRuleDto } from '../rules/dtos/create-rule.dto';
import { UpdateRuleDto } from '../rules/dtos/update-rule.dto';
// import { AuthGuard } from '@nestjs/passport';

// @UseGuards(AuthGuard('jwt'))
@Controller('rules')
export class RulesController {
  constructor(private readonly rulesService: RulesService) { }

  @Post()
  create(@Body() dto: CreateRuleDto) {
    return this.rulesService.createRule(dto);
  }
  @Post('create-from-ai')
  async createFromAi(@Body() body: any) {
    const { wallet, token, rule } = body;

    if (!wallet || !token || !rule) {
      throw new Error('Missing required fields');
    }

    return this.rulesService.createRule({
      wallet,
      token,
      name: rule.name,
      description: rule.description,
      condition: rule.condition,
      action: rule.action,
      isActive: true,
    });
  }
  @Get()
  findAll() {
    return this.rulesService.getRules();
  }

  @Get(':wallet')
  getUserRules(@Param('wallet') wallet: string) {
    return this.rulesService.getRulesByWallet(wallet);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() dto: UpdateRuleDto) {
    return this.rulesService.updateRule(Number(id), dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.rulesService.deleteRule(Number(id));
  }
}