import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getInfo() {
    return {
      name: 'CatCare API',
      status: 'running',
    };
  }

  getHealth() {
    return {
      status: 'ok',
      service: 'catcare-api',
      timestamp: new Date().toISOString(),
    };
  }
}
