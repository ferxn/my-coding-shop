import { createClient } from "@supabase/supabase-js";

const supabaseUrl = "https://lmvqmzefmvihhknfyqdk.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImxtdnFtemVmbXZpaGhrbmZ5cWRrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYyOTY4MjEsImV4cCI6MjA3MTg3MjgyMX0.D1f-NDmM8LaarPWFu8kTol6eeIPXpFVVTzUVMx7HZ6c"; // หาได้ใน Project settings > API
export const supabase = createClient(supabaseUrl, supabaseKey);
