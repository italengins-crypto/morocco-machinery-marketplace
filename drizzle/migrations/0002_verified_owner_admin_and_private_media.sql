CREATE OR REPLACE FUNCTION public.sync_italengins_admin() RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
BEGIN
  IF lower(NEW.email) = 'italengins@gmail.com' AND NEW.email_confirmed_at IS NOT NULL THEN
    INSERT INTO public.user_roles(user_id, role) VALUES (NEW.id, 'admin') ON CONFLICT (user_id, role) DO NOTHING;
  ELSIF TG_OP = 'UPDATE' AND lower(OLD.email) = 'italengins@gmail.com' THEN
    DELETE FROM public.user_roles WHERE user_id = NEW.id AND role = 'admin';
  END IF;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.sync_italengins_admin() FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.sync_italengins_admin() TO service_role;
CREATE TRIGGER italengins_verified_admin AFTER INSERT OR UPDATE OF email, email_confirmed_at ON auth.users FOR EACH ROW EXECUTE FUNCTION public.sync_italengins_admin();
DROP POLICY "public read equipment imgs" ON storage.objects;
CREATE POLICY "published equipment photos" ON storage.objects FOR SELECT TO anon, authenticated USING (bucket_id = 'equipment' AND EXISTS (SELECT 1 FROM public.equipment e WHERE e.published AND storage.objects.name = ANY(e.images)));
CREATE POLICY "admin read equipment photos" ON storage.objects FOR SELECT TO authenticated USING (bucket_id = 'equipment' AND public.has_role(auth.uid(), 'admin'));
CREATE POLICY "admin delete request photos" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'request-photos' AND public.has_role(auth.uid(), 'admin'));