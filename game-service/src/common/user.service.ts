import { Injectable } from '@nestjs/common';
import { CreateBalanceOperationDto } from './dto/update-user-balance.dto';
import { HttpService } from '@nestjs/axios';
import { lastValueFrom } from 'rxjs';

interface UserTypes {
  id: number;
  chat_id: string;
  language: 'ru' | 'uz';
  username: string;
  promo_accepted: boolean;
  ref: string;
  phone: string;
  balance: string;
  wallet: string;
  boosts: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface BalanceLogTypes {
  id: number;
  user_id: number;
  transaction: string;
  transaction_comment: string;
  transaction_date: Date;
  week: number;
  balance: string;
  updatedAt: Date;
  createdAt: Date;
}

// const API_URL = 'https://api.totaligram.xyz';
const API_URL = 'http://localhost:8000';

@Injectable()
export class UserService {
  constructor(private readonly httpService: HttpService) {}

  async updateBalance(
    dto: CreateBalanceOperationDto,
  ): Promise<BalanceLogTypes> {
    const response = await lastValueFrom(
      this.httpService.post<BalanceLogTypes>(
        `${API_URL}/balance/operation`,
        dto,
      ),
    );
    console.log(response);
    return response.data;
  }

  async getUser(id: number): Promise<UserTypes> {
    const response = await lastValueFrom(
      this.httpService.get<UserTypes>(`${API_URL}/users/`, {
        params: { id },
      }),
    );
    return response.data;
  }
}
