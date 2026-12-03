# Arabizoo V2.0

## Upload GitHub / Vercel
Extract ZIP. Upload index.html, style.css, data.js, app.js, README.md and folder api into root of existing repository. Replace old index.html. Do not upload ZIP itself. Commit. On Vercel import repository, Framework Other, root ./, leave build command empty, output directory . (or default if Vercel serves root). No npm install required. Visit deployed URL and test registration, zone, quiz, certificate.

## Optional shared results
Without configuration everything except shared leaderboard works locally. Create an Upstash Redis database (https://console.upstash.com/). In Vercel project Settings > Environment Variables set UPSTASH_REDIS_REST_URL, UPSTASH_REDIS_REST_TOKEN and TEACHER_PASSWORD (strong random password, only teacher knows). Redeploy. Students opt in when reserving. Public leaderboard shows aliases, teacher password unlocks names and classes from server. Up to 1000 recent attempts retained, 100 displayed publicly. Local dashboard is visible to anyone using the same browser. Do not use for high-stakes grading: scores are client-submitted and can be forged; no rate limiting, student identity verification, or teacher account system. Use only with school approval and consent, avoid real names for demos. Remove records from Redis when no longer needed. No secrets in GitHub.

## Audio and visual limits
CSS depth/isometric effects and animated emoji, not actual 3D models. Arabic speech via browser speechSynthesis, requires installed Arabic voice. Real animal recordings for lion, elephant and wolf via Wikimedia Commons; other species do not have recordings. Ambience is recorded forest sound, not composed music. External media requires internet and may fail. Source credits available in app. Vocabulary is introductory and should be reviewed by teacher. Quiz is individual Kahoot-inspired, not live multiplayer.
