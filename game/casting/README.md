# Courtroom casting sheets

Each CSV contains the spoken lines for one recurring character. The take column is the filename to use for the recording. These sheets cover opening lines, testimony and story scenes. Other captions and guest lines retain their existing voices until recorded takes are supplied.

## Performance notes

| Role | Direction |
| --- | --- |
| Kit | Quick, nervous wit. He thinks every excuse might work. |
| Min | Dry and precise. Let the joke land after the last word. |
| Nell | Warm and practical, with a sharp edge when someone wastes lunch. |
| Quill | Polished and confident. Keep the smile audible. |
| Bea | Calm and firm. Treat the absurd instruction as routine. |

Record one clean take per file in a quiet space. Use the spoken column for numbers and times. Keep the words as written, leave a short pause at each end and avoid background music. WAV is preferred. MP3 and M4A also work. Use the take ID as the filename, such as `C5_scene3.wav`.

Only submit recordings you have permission to use in the game. Keep performer credits and the agreed usage terms with the project records.

## Importing takes

From the game directory, run `node scripts/export-voices.mjs`, then run `node scripts/import-recordings.mjs /path/to/takes`. The importer requires ffmpeg. It accepts known take IDs, levels the audio and updates the recording list. Run `npm run check:voices` and test playback before committing the new files in `public/performances` and the updated `src/content/recordings.ts`.

The game uses an imported take when available and retains the existing synthesized clip for every other line. Do not label a synthesized clip as a human performance.

Regenerate these sheets with `node scripts/export-voices.mjs --cast` after changing dialogue.
