import { createClient } from '@supabase/supabase-js'

// Replace these with your Supabase project URL and anon key
// Found in: Supabase dashboard → Project Settings → API
const SUPABASE_URL = 'https://zytogqvooiuuquydpwab.supabase.co'
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inp5dG9ncXZvb2l1dXF1eWRwd2FiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODEyNzM1ODksImV4cCI6MjA5Njg0OTU4OX0.3fXk3Il4L3wPhb6GSTgHdZM9-H9rgm-s9gwtrJuTPOs'

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY)
