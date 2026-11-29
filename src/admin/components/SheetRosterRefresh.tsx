import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { RefreshCw } from 'lucide-react';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { refreshSheetGuestRoster } from '../sheetRoster.functions';

export function SheetRosterRefresh() {
  const refresh = useServerFn(refreshSheetGuestRoster);
  const qc = useQueryClient();
  const m = useMutation({ mutationFn: () => refresh(), onSuccess: (r) => {
    toast.success(`Guest notes updated · ${r.rooms} rooms`);
    void qc.invalidateQueries({ queryKey: ['console'] });
  }, onError: (e) => toast.error(e.message) });
  return <Button variant="outline" className="min-h-12" disabled={m.isPending} onClick={() => m.mutate()}><RefreshCw className={`h-4 w-4 ${m.isPending ? 'animate-spin' : ''}`} />{m.isPending ? 'Reading guest notes…' : 'Refresh Sheet guests'}</Button>;
}