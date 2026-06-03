import { Course } from '@/types';
import { MOCK_COURSES } from './mock-data';

export async function getCourses(): Promise<{ data: Course[]; error: string | null }> {
  // If Supabase env vars aren't set, use mock data
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL === 'your_supabase_project_url'
  ) {
    await new Promise((r) => setTimeout(r, 800));
    return { data: MOCK_COURSES, error: null };
  }

  try {
    const { createClient } = await import('./supabase');
    const supabase = await createClient();

    const { data, error } = await supabase
      .from('courses')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) throw error;

    console.log('✅ Supabase data fetched:', data);
    return { data: data as Course[], error: null };
  } catch (err) {
    console.error('❌ Supabase fetch error:', err);
    return { data: MOCK_COURSES, error: 'Failed to load from database — showing demo data.' };
  }
}