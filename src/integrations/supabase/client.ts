
import { createClient } from '@supabase/supabase-js';
import type { Database } from './types';

const SUPABASE_URL = "https://ldmlpljbacbpetjadzkb.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxkbWxwbGpiYWNicGV0amFkemtiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NDEzOTA4MTksImV4cCI6MjA1Njk2NjgxOX0.w5ii6QdGEkSrkXC-LSuQDKr-NVfZrE9azk-N9IT84MI";

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
