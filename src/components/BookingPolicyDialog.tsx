import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { PAY_AT_HOTEL_POINTS } from '@/data/hostelPolicies';

export default function BookingPolicyDialog({ onCancel, onProceed, returnFocus }: {
  onCancel: () => void;
  onProceed: () => void;
  returnFocus: HTMLElement | null;
}) {
  return (
    <Dialog open={true} onOpenChange={(open) => !open && onCancel()}>
      <DialogContent
        style={{ fontFamily: '"Manrope", "Manrope Fallback", system-ui, sans-serif', paddingTop: 36, paddingBottom: 28, paddingLeft: 'max(24px, env(safe-area-inset-left))', paddingRight: 'max(24px, env(safe-area-inset-right))' }}
        className="max-w-lg overflow-y-auto rounded-3xl border-0 bg-xt-paper text-xt-ink"
        onCloseAutoFocus={(e) => {
          if (returnFocus) {
            e.preventDefault();
            returnFocus.focus();
          }
        }}
      >
        <DialogTitle
          className="m-0 pr-8 text-[34px] font-normal leading-none"
          style={{ fontFamily: '"XTSY TM", "Staatliches", "Staatliches Fallback", Impact, sans-serif' }}
        >Pay at hotel policy</DialogTitle>
        <DialogDescription className="m-0 text-[15px] text-xt-ink/75">
          Please read this before you continue to the XTSY booking page.
        </DialogDescription>
        <ul className="m-0 flex list-none flex-col gap-3 p-0 text-[16px] leading-snug">
          {PAY_AT_HOTEL_POINTS.map((point) => (
            <li key={point} className="flex gap-3">
              <span aria-hidden="true" className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-xt-crimson" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
        <div className="mt-2 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={() => onCancel()}
            className="inline-flex min-h-12 shrink-0 items-center justify-center whitespace-nowrap rounded-full border-[1.5px] border-xt-ink px-6 text-[15px] font-extrabold"
          >
            Go back
          </button>
          <button
            type="button"
            autoFocus
            onClick={onProceed}
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-xt-crimson px-6 text-[15px] font-extrabold text-white"
          >
            I understand, continue to booking
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
