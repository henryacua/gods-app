import { useCallback, useEffect, useState } from 'react';

import { requestsService } from '@/services/requests/requests.service';
import type { ActivityEntry } from '@/types/requests.types';

export function useRequestsData() {
  const [activity, setActivity] = useState<ActivityEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    setLoading(true);
    try {
      const data = await requestsService.getActiveActivity();
      setActivity(data);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh().catch(() => {});
  }, [refresh]);

  return { activity, loading, refresh };
}
