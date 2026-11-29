ALTER TABLE public.be_enquiries ADD COLUMN IF NOT EXISTS guest_dob date;
ALTER TABLE public.be_enquiries ADD COLUMN IF NOT EXISTS guest_email text;
ALTER TABLE public.be_bookings ADD COLUMN IF NOT EXISTS guest_dob date;
ALTER TABLE public.be_self_check_ins ADD COLUMN IF NOT EXISTS guest_dob date;
ALTER TABLE public.be_self_check_ins ADD COLUMN IF NOT EXISTS enquiry_reference_verified boolean NOT NULL DEFAULT false;
CREATE INDEX IF NOT EXISTS be_enquiries_dob_idx ON public.be_enquiries (guest_dob) WHERE guest_dob IS NOT NULL;
CREATE INDEX IF NOT EXISTS be_bookings_dob_idx ON public.be_bookings (guest_dob) WHERE guest_dob IS NOT NULL;
COMMENT ON COLUMN public.be_enquiries.guest_dob IS 'Lead guest date of birth; used with mobile number to fetch a paid booking at self check-in.';