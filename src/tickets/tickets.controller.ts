import { Controller, Get, Param, ParseIntPipe, Query } from '@nestjs/common';
import { Ticket } from './ticket.interface.js';
import { TicketsService } from './tickets.service.js';

@Controller('tickets')
export class TicketsController {
  constructor(private readonly TicketsService: TicketsService) {}

  @Get()
  findAll(
    @Query('status') status?: Ticket['status'],
    @Query('priority') priority?: Ticket['priority'],
  ) {
    return this.TicketsService.findAll(status, priority);
  }

  @Get(':id')
  fineOne(@Param('id', ParseIntPipe) id: number) {
    return this.TicketsService.findOne(id);
  }
}
