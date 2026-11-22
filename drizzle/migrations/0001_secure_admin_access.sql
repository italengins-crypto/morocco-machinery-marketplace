CREATE OR REPLACE FUNCTION public.claim_first_admin() RETURNS boolean LANGUAGE sql SECURITY DEFINER SET search_path = public AS $$ SELECT public.has_role(auth.uid(), 'admin'::public.app_role) $$;
REVOKE ALL ON FUNCTION public.claim_first_admin() FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.claim_first_admin() TO authenticated;
GRANT SELECT ON public.categories, public.equipment, public.site_content TO anon;
GRANT INSERT ON public.requests TO anon;
GRANT SELECT, INSERT, UPDATE, DELETE ON public.categories, public.equipment, public.site_content, public.requests TO authenticated;
GRANT SELECT ON public.user_roles TO authenticated;
GRANT ALL ON public.categories, public.equipment, public.site_content, public.requests, public.user_roles TO service_role;