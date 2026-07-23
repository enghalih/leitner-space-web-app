-- Add deleted_at to cards table for soft deletion
ALTER TABLE public.cards
ADD COLUMN deleted_at TIMESTAMP WITH TIME ZONE DEFAULT NULL;

-- Add leitner_intervals to user_settings table
-- We use a JSONB array for flexibility, default is [1, 2, 4, 8, 16, 32, 64]
ALTER TABLE public.user_settings
ADD COLUMN leitner_intervals JSONB DEFAULT '[1, 2, 4, 8, 16, 32, 64]'::jsonb NOT NULL;

-- Also update the pg_cron job to cleanup soft-deleted cards older than 30 days
CREATE OR REPLACE FUNCTION public.cleanup_deleted_records()
RETURNS void AS $$
BEGIN
  -- Cleanup deleted decks
  DELETE FROM public.decks
  WHERE deleted_at < now() - interval '30 days';
  
  -- Cleanup deleted cards
  DELETE FROM public.cards
  WHERE deleted_at < now() - interval '30 days';
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Update cron schedule to use the new cleanup function
SELECT cron.unschedule('cleanup-deleted-decks');

SELECT cron.schedule(
  'cleanup-deleted-records',
  '0 0 * * *',
  $$SELECT public.cleanup_deleted_records()$$
);
