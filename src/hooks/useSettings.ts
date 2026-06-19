import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getSettings, updateSettings } from '@/services/settingsService';
import type { WebsiteSettings } from '@/types';

export function useSettings() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['settings'],
    queryFn: getSettings,
    staleTime: 1000 * 60 * 5,
  });

  return { settings: data, isLoading, error };
}

export function useUpdateSettings() {
  const queryClient = useQueryClient();

  return async (id: string, payload: Partial<WebsiteSettings>) => {
    const updated = await updateSettings(id, payload);
    queryClient.setQueryData(['settings'], updated);
    return updated;
  };
}
