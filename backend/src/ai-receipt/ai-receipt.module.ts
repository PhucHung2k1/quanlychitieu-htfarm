import { AuthModule } from '../auth/auth.module';
import { Module } from '@nestjs/common';
import { AiReceiptService } from './ai-receipt.service';
import { AiReceiptController } from './ai-receipt.controller';

@Module({
  imports: [AuthModule],
  providers: [AiReceiptService],
  controllers: [AiReceiptController],
  exports: [AiReceiptService],
})
export class AiReceiptModule {}
