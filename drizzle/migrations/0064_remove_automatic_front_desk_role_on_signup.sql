DROP TRIGGER IF EXISTS assign_front_desk_role_on_signup ON auth.users;
DROP FUNCTION IF EXISTS public.assign_front_desk_role();