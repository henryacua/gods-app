export interface ResidentProfile {
  name: string;
  unit: string;
  residentSince: string;
}

export interface AccountBalance {
  balance: string;
  isUpToDate: boolean;
  nextInstallmentDate: string;
}
