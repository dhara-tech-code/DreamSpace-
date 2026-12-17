CREATE TABLE public.saved_designs (id uuid PRIMARY KEY DEFAULT gen_random_uuid(), user_id uuid NOT NULL, source_id text NOT NULL, title text NOT NULL, style text NOT NULL, room_type text NOT NULL, image_url text NOT NULL, description text NOT NULL DEFAULT '', selections jsonb NOT NULL DEFAULT '{}'::jsonb, is_favourite boolean NOT NULL DEFAULT false, is_sample boolean NOT NULL DEFAULT true, created_at timestamptz NOT NULL DEFAULT now(), UNIQUE(user_id, source_id));
CREATE INDEX saved_designs_user_created_idx ON public.saved_designs(user_id, created_at DESC);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.saved_designs TO authenticated;
GRANT ALL ON public.saved_designs TO service_role;
ALTER TABLE public.saved_designs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Members read own designs" ON public.saved_designs FOR SELECT TO authenticated USING (user_id = (select auth.uid()));
CREATE POLICY "Members insert own designs" ON public.saved_designs FOR INSERT TO authenticated WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY "Members update own designs" ON public.saved_designs FOR UPDATE TO authenticated USING (user_id = (select auth.uid())) WITH CHECK (user_id = (select auth.uid()));
CREATE POLICY "Members delete own designs" ON public.saved_designs FOR DELETE TO authenticated USING (user_id = (select auth.uid()));