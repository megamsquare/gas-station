import { Controller, Get, Post, Body, Param, Delete } from '@nestjs/common';
import { AdminService } from './admin.service';
import { CreateWalletDto } from './dto/wallets.dto';

@Controller('admin')
export class AdminController {
  constructor(private readonly adminService: AdminService) {}

  @Post('wallets')
  create(@Body() createWalletDto: CreateWalletDto) {
    return this.adminService.addWallet(createWalletDto);
  }

  @Get('wallets')
  list() {
    return this.adminService.listWallets();
  }

  @Delete('wallets/:id')
  remove(@Param('id') id: string) {
    return this.adminService.deleteWallet(+id);
  }
}
