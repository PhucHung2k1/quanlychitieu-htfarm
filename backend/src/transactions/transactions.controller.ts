import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  UseGuards,
  Request,
} from '@nestjs/common';
import { TransactionsService } from './transactions.service';
import { CreateTransactionDto } from './dto/create-transaction.dto';
import { QueryTransactionDto } from './dto/query-transaction.dto';
import { JwtAuthGuard, RequireFinancePermissions } from '../auth/jwt-auth.guard';

@Controller('transactions')
@UseGuards(JwtAuthGuard)
@RequireFinancePermissions('chitieu.view')
export class TransactionsController {
  constructor(private transactionsService: TransactionsService) {}

  @Get()
  findAll(@Query() query: QueryTransactionDto) {
    return this.transactionsService.findAll(query);
  }

  @Get('summary')
  getSummary(@Query() query: QueryTransactionDto) {
    return this.transactionsService.getSummary(query);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.transactionsService.findOne(id);
  }

  @Post()
  @RequireFinancePermissions('chitieu.manage')
  create(@Body() createDto: CreateTransactionDto, @Request() req: any) {
    return this.transactionsService.create(createDto, req.user);
  }

  @Put(':id')
  @RequireFinancePermissions('chitieu.manage')
  update(@Param('id') id: string, @Body() updateDto: Partial<CreateTransactionDto>) {
    return this.transactionsService.update(id, updateDto);
  }

  @Delete(':id')
  @RequireFinancePermissions('chitieu.transaction.delete')
  delete(@Param('id') id: string) {
    return this.transactionsService.delete(id);
  }
}
