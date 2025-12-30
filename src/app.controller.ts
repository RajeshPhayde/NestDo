import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('bvc')
  getBvc(): string {
    return this.appService.getBvc();
  }
  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
