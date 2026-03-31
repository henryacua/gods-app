import type { AccountBalance, ResidentProfile } from '@/types/profile.types';

const MOCK_PROFILE: ResidentProfile = {
  name: 'Alexander Vaughn',
  unit: 'Penthouse 402, North Tower',
  residentSince: '2021',
};

const MOCK_BALANCE: AccountBalance = {
  balance: '$4,250.00',
  isUpToDate: true,
  nextInstallmentDate: 'Oct 01, 2023',
};

export const profileService = {
  async getProfile(): Promise<ResidentProfile> {
    return MOCK_PROFILE;
  },
  async getBalance(): Promise<AccountBalance> {
    return MOCK_BALANCE;
  },
};
