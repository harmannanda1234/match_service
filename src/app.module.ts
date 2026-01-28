import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserInfoModule } from './user_info/user_info.module';

@Module({
  imports: [UserInfoModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
