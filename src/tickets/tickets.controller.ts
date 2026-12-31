import {
  Body,
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Query,
} from '@nestjs/common';
import { CreateTicketDto } from './dto/create-ticket.dto.js';
import { FiltersTicketsQueryDto } from './dto/filters-tickets-query.dto.js';
import { TicketsService } from './tickets.service.js';

@Controller('tickets')
export class TicketsController {
  constructor(private readonly TicketsService: TicketsService) {}

  @Get()
  findAll(@Query() filters: FiltersTicketsQueryDto) {
    return this.TicketsService.findAll(filters.status, filters.priority);
  }

  @Get(':id')
  fineOne(@Param('id', ParseIntPipe) id: number) {
    return this.TicketsService.findOne(id);
  }

  @Post()
  create(@Body() CreateTicketDto: CreateTicketDto) {
    return this.TicketsService.create(CreateTicketDto);
  }
}
