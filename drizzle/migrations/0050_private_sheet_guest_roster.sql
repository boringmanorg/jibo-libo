ALTER TABLE public.be_sheet_links ADD COLUMN guest_roster jsonb;
ALTER TABLE public.be_sheet_links ADD COLUMN guest_roster_synced_at timestamptz;
COMMENT ON COLUMN public.be_sheet_links.guest_roster IS 'Private Room Management note snapshot, roomNo/night/note only. Not an availability deduction and never returned to public guest pages.';
COMMENT ON COLUMN public.be_sheet_links.guest_roster_synced_at IS 'Set only when an approved Sheet explicitly supplies a complete guest roster snapshot.';