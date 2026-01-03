import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://placeholder.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'placeholder-key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Profile = {
    id: string;
    role: 'STUDENT' | 'EMPLOYER' | 'ADMIN';
    full_name: string;
    avatar_url?: string;
    skills?: string[];
    bio?: string;
    university?: string;
    availability?: string; // e.g. "Weekends", "Mornings"
    portfolio_url?: string;
    created_at: string;
};

export type Job = {
    id: string;
    employer_id: string;
    title: string;
    description: string;
    category: string;
    type: 'SHIFT' | 'PART_TIME' | 'FULL_TIME' | 'GIG';
    pay_rate: string;
    location: string;
    requirements: string[];
    created_at: string;
};
