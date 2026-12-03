import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { useEffect, useState } from 'react';
import { toast } from 'sonner';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { getBookingEngineStatus, saveBookingSettings, setBookingLaunchSwitch } from '@/admin/bookingConsole.functions';
import { NotSetUp, inr, selectCls } from '@/admin/components/engineBits';
import type { SettingsInput } from '@/booking/consoleSettings';
import { GST_ON_FEE_BPS, PAYMENT_METHODS, ZOHO_PLATFORM_FEE_BPS } from '@/booking/payments/fees';

/** Booking Config → Online booking & payments (super admin). */
export function BookingEngine() {
  const qc = useQueryClient();
  const fetchStatus = useServerFn(getBookingEngineStatus);
  const { data, error } = useQuery({ queryKey: ['engine', 'status'], queryFn: () => fetchStatus() });
  const save = useServerFn(saveBookingSettings);
  const flip = useServerFn(setBookingLaunchSwitch);
  const toForm = (s: { activeGateway: SettingsInput['activeGateway']; holdMinutes: number; feeTable: SettingsInput['feeTable'] }): SettingsInput =>
    ({ activeGateway: s.activeGateway, holdMinutes: s.holdMinutes, feeTable: s.feeTable });
  const [form, setForm] = useState<SettingsInput | null>(() => (data?.dbReady ? toForm(data.settings) : null));

  useEffect(() => {
    if (data?.dbReady && !form) setForm(toForm(data.settings));
  }, [data, form]);

  const refresh = () => qc.invalidateQueries({ queryKey: ['engine'] });
  const saveM = useMutation({
    mutationFn: () => save({ data: form! }),
    onSuccess: (r) => { r.warnings.length ? r.warnings.forEach((w) => toast.warning(w)) : toast.success('Settings saved'); refresh(); },
    onError: (e) => toast.error(e.message),
  });
  const flipM = useMutation({
    mutationFn: (on: boolean) => flip({ data: { on } }),
    onSuccess: (r) => { toast.success(r.on ? 'Live booking is on' : 'Live booking is off'); refresh(); },
    onError: (e) => toast.error(e.message),
  });

  if (error) return <p className="text-destructive">Could not load the booking engine.</p>;
  if (!data) return <p className="text-muted-foreground">Loading…</p>;
  if (!data.dbReady) return <NotSetUp />;
  if (!form) return <p className="text-muted-foreground">Loading…</p>;
  const live = data.settings.engineSwitchedOn && data.blockers.length === 0;
  const setFee = (m: keyof SettingsInput['feeTable'], pct: number) => setForm({ ...form, feeTable: { ...form.feeTable, [m]: { bps: Math.round(pct * 100) } } });

  return (
    <div className="space-y-6">
      <Card><CardHeader><CardTitle>Launch switch</CardTitle></CardHeader><CardContent className="space-y-4">
        <div className="flex flex-wrap items-center gap-3">
          <Badge variant={live ? 'default' : 'secondary'}>{live ? 'Live booking on /book' : 'WhatsApp enquiries on /book'}</Badge>
          {data.settings.engineSwitchedOn
            ? <Button variant="outline" className="min-h-12" onClick={() => flipM.mutate(false)} disabled={flipM.isPending}>Switch live booking off</Button>
            : <Button className="min-h-12" onClick={() => flipM.mutate(true)} disabled={flipM.isPending}>Switch live booking on</Button>}
        </div>
        {data.blockers.length > 0 && (
          <div><p className="text-sm font-medium">Live booking cannot start until:</p>
            <ul className="mt-1 list-disc space-y-1 pl-5 text-sm text-muted-foreground">{data.blockers.map((b) => <li key={b}>{b}</li>)}</ul></div>
        )}
        <p className="text-xs text-muted-foreground">Without a channel manager or PMS, an OTA and the website could sell the same bed, so the switch stays locked until one is connected and every room is mapped.</p>
      </CardContent></Card>

      <Card><CardHeader><CardTitle>Gateway charges per payment method</CardTitle></CardHeader><CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground">Zoho adds this charge at checkout (convenience fee), plus Zoho's own 18% GST on the charge. XTSY adds no GST. Set each to what Zoho enables on your account. A charge cannot exceed Zoho's own fee.</p>
        <div className="overflow-x-auto"><table className="w-full text-sm">
          <thead><tr className="text-left text-muted-foreground"><th className="py-2">Method</th><th>Charge to guest (%)</th><th>Zoho's fee</th><th>On a ₹1,000 payment</th></tr></thead>
          <tbody>{PAYMENT_METHODS.map((m) => {
            const bps = form.feeTable[m.id].bps;
            const fee = Math.round(100000 * bps / 10000), gst = Math.round(fee * GST_ON_FEE_BPS / 10000);
            return (
              <tr key={m.id} className="border-t border-border">
                <td className="py-2">{m.label}</td>
                <td><Input aria-label={`${m.label} charge`} type="number" step="0.01" min={0} max={ZOHO_PLATFORM_FEE_BPS[m.id] / 100} className="h-12 w-28 text-base" value={bps / 100} onChange={(e) => setFee(m.id, Number(e.target.value))} /></td>
                <td>{ZOHO_PLATFORM_FEE_BPS[m.id] / 100}%</td>
                <td>{bps ? `${inr(fee)} + ${inr(gst)} Zoho's GST` : 'No charge'}</td>
              </tr>
            );
          })}</tbody></table></div>
      </CardContent></Card>

      <Card><CardHeader><CardTitle>Checkout</CardTitle></CardHeader><CardContent className="grid gap-4 md:grid-cols-2">
        <div><Label htmlFor="gw">Payment gateway</Label>
          <select id="gw" className={selectCls} value={form.activeGateway} onChange={(e) => setForm({ ...form, activeGateway: e.target.value as 'zoho' | 'razorpay' })}>
            <option value="zoho">Zoho Payments</option>
            <option value="razorpay">Razorpay (not connected yet)</option>
          </select>
          <p className="mt-1 text-xs text-muted-foreground">Keys: {data.state.gatewayConfigured ? 'saved' : 'not saved yet'}. Zoho accepts India-issued cards only.</p></div>
        <div><Label htmlFor="hold">Room hold during checkout (minutes)</Label>
          <Input id="hold" type="number" min={5} max={15} className="h-12 text-base" value={form.holdMinutes} onChange={(e) => setForm({ ...form, holdMinutes: Number(e.target.value) })} />
          <p className="mt-1 text-xs text-muted-foreground">5–15. Zoho's checkout stays open for at most 15 minutes.</p></div>
      </CardContent></Card>

      <Button className="min-h-12" onClick={() => saveM.mutate()} disabled={saveM.isPending}>{saveM.isPending ? 'Saving…' : 'Save settings'}</Button>
    </div>
  );
}
