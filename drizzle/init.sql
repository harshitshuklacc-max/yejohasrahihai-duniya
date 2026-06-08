-- Run this in Neon SQL Editor if npm db:push fails
CREATE TABLE IF NOT EXISTS admins (
  id SERIAL PRIMARY KEY,
  username TEXT NOT NULL UNIQUE,
  password_hash TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW() NOT NULL
);
CREATE TABLE IF NOT EXISTS applications (
  id SERIAL PRIMARY KEY, student_name TEXT NOT NULL, parent_name TEXT NOT NULL,
  mobile TEXT NOT NULL, whatsapp TEXT NOT NULL, email TEXT NOT NULL,
  branch_id INTEGER, course_id INTEGER, address TEXT NOT NULL,
  class_name TEXT NOT NULL, message TEXT, status TEXT DEFAULT 'New' NOT NULL,
  created_at TIMESTAMP DEFAULT NOW() NOT NULL
);
CREATE TABLE IF NOT EXISTS inquiries (
  id SERIAL PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL,
  phone TEXT NOT NULL, subject TEXT NOT NULL, message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW() NOT NULL
);
CREATE TABLE IF NOT EXISTS courses (
  id SERIAL PRIMARY KEY, name TEXT NOT NULL, description TEXT NOT NULL,
  category TEXT NOT NULL, duration TEXT, image_url TEXT,
  is_active BOOLEAN DEFAULT true NOT NULL, created_at TIMESTAMP DEFAULT NOW() NOT NULL
);
CREATE TABLE IF NOT EXISTS gallery (
  id SERIAL PRIMARY KEY, file_name TEXT NOT NULL, file_url TEXT NOT NULL,
  media_type TEXT NOT NULL, category TEXT DEFAULT 'General' NOT NULL,
  title TEXT, created_at TIMESTAMP DEFAULT NOW() NOT NULL
);
CREATE TABLE IF NOT EXISTS branches (
  id SERIAL PRIMARY KEY, name TEXT NOT NULL, address TEXT NOT NULL,
  city TEXT NOT NULL, phone TEXT, map_embed_url TEXT, map_directions_url TEXT,
  is_active BOOLEAN DEFAULT true NOT NULL, sort_order INTEGER DEFAULT 0 NOT NULL,
  created_at TIMESTAMP DEFAULT NOW() NOT NULL
);
CREATE TABLE IF NOT EXISTS notifications (
  id SERIAL PRIMARY KEY, type TEXT NOT NULL, title TEXT NOT NULL,
  message TEXT NOT NULL, acknowledged BOOLEAN DEFAULT false NOT NULL,
  created_at TIMESTAMP DEFAULT NOW() NOT NULL
);
CREATE TABLE IF NOT EXISTS settings (
  id SERIAL PRIMARY KEY, key TEXT NOT NULL UNIQUE, value JSONB NOT NULL,
  updated_at TIMESTAMP DEFAULT NOW() NOT NULL
);
CREATE TABLE IF NOT EXISTS ai_content (
  id SERIAL PRIMARY KEY, type TEXT NOT NULL, prompt TEXT,
  content TEXT NOT NULL, created_at TIMESTAMP DEFAULT NOW() NOT NULL
);
CREATE TABLE IF NOT EXISTS announcements (
  id SERIAL PRIMARY KEY, title TEXT NOT NULL, content TEXT NOT NULL,
  is_active BOOLEAN DEFAULT true NOT NULL, created_at TIMESTAMP DEFAULT NOW() NOT NULL
);

CREATE EXTENSION IF NOT EXISTS pgcrypto;
INSERT INTO admins (username, password_hash) VALUES ('eduhubcg40', crypt('EdUHubcg5138', gen_salt('bf', 12)))
ON CONFLICT (username) DO UPDATE SET password_hash = EXCLUDED.password_hash;

INSERT INTO branches (name, address, city, map_embed_url, map_directions_url, sort_order)
SELECT * FROM (VALUES
('Bilaspur - Mangla Chowk', 'Above Bank of India, Mangla Chowk', 'Bilaspur, Chhattisgarh', 'https://maps.google.com/maps?q=Mangla+Chowk+Bilaspur&output=embed', 'https://maps.google.com/?q=Mangla+Chowk+Bilaspur', 1),
('Bilaspur - Sarkanda', 'Vasudev Complex, Sarkanda', 'Bilaspur, Chhattisgarh', 'https://maps.google.com/maps?q=Sarkanda+Bilaspur&output=embed', 'https://maps.google.com/?q=Sarkanda+Bilaspur', 2),
('Janjgir', 'DD Plaza', 'Janjgir, Chhattisgarh', 'https://maps.google.com/maps?q=DD+Plaza+Janjgir&output=embed', 'https://maps.google.com/?q=DD+Plaza+Janjgir', 3),
('Korba', 'RP Nagar', 'Korba, Chhattisgarh', 'https://maps.google.com/maps?q=RP+Nagar+Korba&output=embed', 'https://maps.google.com/?q=RP+Nagar+Korba', 4)
) AS v(name, address, city, map_embed_url, map_directions_url, sort_order)
WHERE NOT EXISTS (SELECT 1 FROM branches LIMIT 1);

INSERT INTO settings (key, value) VALUES ('site', '{"logo":"/logo.svg","phone":"9098888246","whatsapp":"9098888246","instagram":"education_hub_korba_bsp_janjgi","tagline":"Your Gateway to Academic Success","heroImages":["/building-1.svg","/building-2.svg"],"footerText":"Education Hub Chhattisgarh - Empowering students across Chhattisgarh."}')
ON CONFLICT (key) DO NOTHING;
