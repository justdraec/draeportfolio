
-- Create public storage bucket for site media
INSERT INTO storage.buckets (id, name, public) VALUES ('site-media', 'site-media', true);

-- Allow anyone to read files (public site)
CREATE POLICY "Anyone can read site media" ON storage.objects FOR SELECT USING (bucket_id = 'site-media');

-- Allow authenticated users to upload
CREATE POLICY "Authenticated can upload site media" ON storage.objects FOR INSERT TO authenticated WITH CHECK (bucket_id = 'site-media');

-- Allow authenticated users to update
CREATE POLICY "Authenticated can update site media" ON storage.objects FOR UPDATE TO authenticated USING (bucket_id = 'site-media');

-- Allow authenticated users to delete
CREATE POLICY "Authenticated can delete site media" ON storage.objects FOR DELETE TO authenticated USING (bucket_id = 'site-media');
