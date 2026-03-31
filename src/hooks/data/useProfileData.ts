import { useCallback, useEffect, useState } from 'react';

import { profileService } from '@/services/profile/profile.service';
import type { AccountBalance, ResidentProfile } from '@/types/profile.types';

export function useProfileData() {
  const [profile, setProfile] = useState<ResidentProfile | null>(null);
  const [balance, setBalance] = useState<AccountBalance | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const [p, b] = await Promise.all([
        profileService.getProfile(),
        profileService.getBalance(),
      ]);
      setProfile(p);
      setBalance(b);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh().catch(() => {});
  }, [refresh]);

  return { profile, balance, loading, refresh };
}
