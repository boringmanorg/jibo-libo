ALTER TABLE public.be_guest_portal_links ADD COLUMN guest_account_id uuid;
COMMENT ON COLUMN public.be_guest_portal_links.guest_user_id IS 'DEPRECATED: use guest_account_id, verified against Auth by the portal server; profile FK is not used for invitation claiming.';
CREATE INDEX be_guest_portal_links_account_idx ON public.be_guest_portal_links(guest_account_id,created_at DESC);
REVOKE ALL ON TABLE public.profiles FROM postgres;