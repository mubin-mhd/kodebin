YouTube Playlist Sync

Required environment variables:
- YOUTUBE_API_KEY
- YOUTUBE_CHANNEL_ID
- SUPABASE_URL
- SUPABASE_SERVICE_ROLE_KEY

Run manually:
- npm run sync:youtube

Recommended automation options:
1. Cron on your server/CI
- Example every 30 minutes:
  */30 * * * * cd /path/to/project && npm run sync:youtube

2. GitHub Actions schedule
- Use a scheduled workflow and set secrets for the same env vars.

Notes:
- This script fetches playlists from YouTube Data API v3.
- It fetches playlist items and video durations.
- Videos are marked as shorts when duration in seconds is less than 60.
- Data is upserted into playlists and videos tables.
