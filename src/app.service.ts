import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  letHello(): string {
    return 'Hello World!';
  }
}
