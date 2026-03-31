import { useCallback, useEffect, useState } from 'react';

import { visitorsService } from '@/services/visitors/visitors.service';
import type { AccessEntry, MonthlyLimit } from '@/types/visitors.types';

export function useVisitorsData() {
  const [entries, setEntries] = useState<AccessEntry[]>([]);
  const [monthlyLimit, setMonthlyLimit] = useState<MonthlyLimit>({
    used: 0,
    total: 0,
  });
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const [e, m] = await Promise.all([
        visitorsService.getRecentAccess(),
        visitorsService.getMonthlyLimit(),
      ]);
      setEntries(e);
      setMonthlyLimit(m);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh().catch(() => {});
  }, [refresh]);

  return { entries, monthlyLimit, loading, refresh };
}
