
CREATE TABLE public.contact_messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  subject text,
  message text NOT NULL,
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'read', 'replied')),
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can insert messages"
  ON public.contact_messages FOR INSERT
  WITH CHECK (true);

CREATE POLICY "Authenticated can read messages"
  ON public.contact_messages FOR SELECT
  TO authenticated USING (true);

CREATE POLICY "Authenticated can update messages"
  ON public.contact_messages FOR UPDATE
  TO authenticated USING (true);

CREATE POLICY "Authenticated can delete messages"
  ON public.contact_messages FOR DELETE
  TO authenticated USING (true);
