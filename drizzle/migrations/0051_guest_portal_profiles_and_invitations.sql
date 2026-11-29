GRANT SELECT ON public.profiles TO authenticated;
GRANT UPDATE (full_name, phone) ON public.profiles TO authenticated;
GRANT ALL ON public.profiles TO service_role;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY guest_profile_read_own ON public.profiles FOR SELECT TO authenticated USING (id = (select auth.uid()));
CREATE POLICY guest_profile_update_own ON public.profiles FOR UPDATE TO authenticated USING (id = (select auth.uid())) WITH CHECK (id = (select auth.uid()));
CREATE OR REPLACE FUNCTION public.create_guest_portal_profile() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$ BEGIN
 INSERT INTO public.profiles(id,email,full_name) VALUES (NEW.id,coalesce(NEW.email,''),coalesce(NEW.raw_user_meta_data->>'full_name',NEW.raw_user_meta_data->>'name','')) ON CONFLICT (id) DO NOTHING;
 RETURN NEW;
END $$;
REVOKE EXECUTE ON FUNCTION public.create_guest_portal_profile() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER create_guest_portal_profile_on_signup AFTER INSERT ON auth.users FOR EACH ROW EXECUTE FUNCTION public.create_guest_portal_profile();
INSERT INTO public.profiles(id,email,full_name) SELECT id,coalesce(email,''),coalesce(raw_user_meta_data->>'full_name',raw_user_meta_data->>'name','') FROM auth.users ON CONFLICT (id) DO NOTHING;
CREATE TABLE public.be_guest_portal_links (
 enquiry_id uuid PRIMARY KEY REFERENCES public.be_enquiries(id) ON DELETE CASCADE,
 property_id text NOT NULL CHECK (property_id IN ('XTSY-SHL-HOSTEL','XTSY-SHN-CAMP')),
 token_hash text NOT NULL UNIQUE CHECK (token_hash ~ '^[a-f0-9]{64}$'),
 guest_user_id uuid REFERENCES public.profiles(id),
 expires_at timestamptz NOT NULL,
 revoked_at timestamptz,
 created_at timestamptz NOT NULL DEFAULT now(),
 created_by uuid NOT NULL
);
GRANT ALL ON public.be_guest_portal_links TO service_role;
ALTER TABLE public.be_guest_portal_links ENABLE ROW LEVEL SECURITY;
CREATE INDEX be_guest_portal_links_guest_idx ON public.be_guest_portal_links(guest_user_id,created_at DESC);
CREATE INDEX be_guest_portal_links_property_idx ON public.be_guest_portal_links(property_id);
COMMENT ON TABLE public.be_guest_portal_links IS 'Private console invitations; no direct guest Data API grants. Server checks verified account ownership and expiry before projecting one booking.';