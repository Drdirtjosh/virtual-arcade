================================================================================
NOT YOUR MOTHER'S ARCADE — AAA_ARCADE_FINAL_MASTER_DEC5-v10
Build Date: December 5, 2026 (v10 Master — Real Neural Voices + True Reading Mastery!)
================================================================================

WHAT'S NEW & UPGRADED IN v10:

1. REAL NEURAL VOICES CONNECTED (FIXED SILENT FALLBACK TO ROBOTIC PHONE VOICE!):
   - Fixed the root cause of robotic voices: earlier builds called `/api/tts` with
     `voiceId: 'rachel'` (removed in withYou v13), causing 100% fallback to flat
     browser `speechSynthesis`.
   - Reading & 16-Bit Booths now stream warm, natural neural voices via your live
     `/api/free-tts` endpoint (`🌙 Luna`, `🦉 Athena`, `☀️ Apollo` — 0 ElevenLabs
     credits!) OR `🌱 Dr. Dirt` via `/api/tts`, cached permanently in IndexedDB
     (`ArcadeNeuralVoiceDB`) + memory with automatic background page pre-warming!
   - Dr. Dirt's Mahogany Bookshelf now reads *The Last Gardener* in your real
     `last_gardener` voice and all Dr. Dirt storybooks & Soil Test guides in your
     real `author` (Dr. Dirt Story Voice) with live word-by-word Read-Along
     highlighting and exact `"Doctor Dirt"` R2 cache hash normalization!

2. TRUE READING MASTERY ENGINE ("KIDS KNOW THEY CAN READ!"):
   - Live Reading Mirror: shows real-time voice pickup (`🎙️ Hearing you read...`
     -> `⭐ YES! You read "robot"!`) so kids never doubt whether the mic heard them.
   - Syllable Chunk-by-Chunk Live Decoding: reading multi-chunk words (`ro•bot`,
     `gi•gan•tic`, `ty•ran•no•saur`) lights up each syllable in bright emerald
     green as the child speaks it!
   - `🔊 Sound` Phonics Coach (Never Steals the Child's Turn!): tapping `🔊 Sound`
     or tapping a card while Mic is ON sounds out the phonemes/chunks slowly
     (`"mmm ... uh ... duh ... mud!"`) and WAITS for the child to read the word
     out loud themselves for FULL POINTS! (Includes a `Skip (0 pts) →` pill and
     full tap-to-play when `Mic: OFF`).
   - Honest Diagnostic Phonics Matcher: never fakes a pass when a child says a
     contrasting word (`"bat"` != `"bot"`), and gives specific phonics coaching
     on near-misses (`"Check the middle vowel 'o' in b-o-t!"`), while keeping
     full kid-speech articulation support + Voice Bullet-Time + 26 16-Bit Arcades!
