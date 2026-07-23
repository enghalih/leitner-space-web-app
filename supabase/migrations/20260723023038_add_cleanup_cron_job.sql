-- Enable pg_cron if not enabled (usually available in Supabase)
CREATE EXTENSION IF NOT EXISTS pg_cron WITH SCHEMA pg_catalog;

-- Create function to clean up deleted decks older than 30 days
CREATE OR REPLACE FUNCTION public.cleanup_deleted_decks()
RETURNS void AS $$
BEGIN
  DELETE FROM public.decks
  WHERE deleted_at < now() - interval '30 days';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Schedule the cron job to run daily at midnight
SELECT cron.schedule(
  'cleanup-deleted-decks',
  '0 0 * * *',
  $$SELECT public.cleanup_deleted_decks()$$
);
