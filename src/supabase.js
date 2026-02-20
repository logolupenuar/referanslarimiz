import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://xpcgyevxjpbnoatboxhq.supabase.co';
const SUPABASE_KEY = 'sb_publishable_Dzka9tIoZ-a6bMX0Z6FqrA_6aa0HL7W';

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY);
