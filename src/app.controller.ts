import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getHello() {
    return {
      message: 'Dating App API funcionando',
      status: 'online',
      version: '1.0.0',
      endpoints: [
        '/users',
        '/like',
        '/match/:userId',
        '/chat',
      ],
    };
  }
}