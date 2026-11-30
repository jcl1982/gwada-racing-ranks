DROP POLICY IF EXISTS "Anyone can view previous standings" ON public.previous_standings;
CREATE POLICY "Only admins can view previous standings"
  ON public.previous_standings
  FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role));

DROP POLICY IF EXISTS "Anyone can view race results archive" ON public.race_results_archive;
CREATE POLICY "Only admins can view race results archive"
  ON public.race_results_archive
  FOR SELECT
  TO authenticated
  USING (public.has_role(auth.uid(), 'admin'::public.app_role));

REVOKE SELECT ON public.previous_standings FROM anon;
REVOKE SELECT ON public.race_results_archive FROM anon;