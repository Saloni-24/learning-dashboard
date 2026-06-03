-- Create the courses table
CREATE TABLE IF NOT EXISTS courses (
  id         UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title      TEXT NOT NULL,
  progress   INTEGER NOT NULL CHECK (progress BETWEEN 0 AND 100),
  icon_name  TEXT NOT NULL DEFAULT 'BookOpen',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- Seed with mock data
INSERT INTO courses (title, progress, icon_name) VALUES
  ('Advanced React Patterns',      75, 'Layers'),
  ('System Design Fundamentals',   42, 'Network'),
  ('TypeScript Deep Dive',         88, 'Code2'),
  ('Database Architecture',        31, 'Database');

-- Optional: Enable Row Level Security (recommended)
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;

-- Allow public reads (adjust to your auth strategy)
CREATE POLICY "Allow public read" ON courses
  FOR SELECT USING (true);
