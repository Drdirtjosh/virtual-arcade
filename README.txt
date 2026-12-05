================================================================================
NOT YOUR MOTHER'S ARCADE — AAA_ARCADE_FINAL_MASTER_DEC5-v5
Build Date: December 5, 2026 (v5 Master — Universal Kid-Voice + 100% Zero-Link Native)
================================================================================

WHAT'S NEW & VERIFIED IN v5 (INCLUDING ALL v4 UPGRADES):

1. UNIVERSAL KID-VOICE ENGINE (ALL 15 EDUCATION BOOTHS):
   - Fixed iOS Safari `consumedTokenCounts` reset bug using `sessionEpoch` tracking
     so silent WebKit SpeechRecognition restarts NEVER swallow 1-6 spoken words.
   - Clean iOS Safari TTS audio-session gating: pauses SpeechRecognition before
     Luna speaks and starts a fresh SpeechRecognition instance 150ms after she
     finishes so Safari never deadlocks the hardware microphone.
   - Added Live Green Voice-Energy Meter Bar + 1-Tap `🔄 Mic` Refresh button +
     automatic silent-stall watchdog in the booth HUD.
   - Kid-Inclusive Phonetic Equivalence Engine (`kidPhoneticSkeleton` +
     `kidClusterReducedForms`): matches `maxAlternatives = 5` + `interimResults`
     for childhood lisps (`th <-> s/z/f/d`), liquid gliding (`r/l <-> w/y`),
     velar fronting (`k/g <-> t/d`), consonant cluster reduction (`st/sp/tr/pl/spl`),
     and stutters/elongations.
   - Warm, encouraging feedback instead of red screen-shake buzzers.

2. 100% NATIVE ZERO-LINK WEBSITE ROOM & SECRET LAB (0 EXTERNAL LINKS):
   - Removed ALL `https://drdirt.earth` & `https://plantsandpeople.earth`
     external URLs and exit links.
   - Mahogany Bookshelf (`withYou` 268px height-locked) renders all 9 Dr. Dirt
     books & Soil Test Volumes natively inside the room with Read-Aloud.
   - Plant Rescue Booth runs the full interactive Choose-the-Cure reader & Soil
     Scorecard natively via `srcdoc`.
   - Center Living Soil Board Game + all 4 Card/Bingo Tables (1P & 2P), all 8
     Website Room perimeter doors, Booth/Cubicle/Lab Microscopes, and all Secret
     Lab props (Venus Flytraps, Lab Terminal, Seedling Pot, 4x4 Clue Card) run
     100% natively inside the arcade.

3. LOBBY 1ST-PLACE CLASSROOM DOOR ("ROOM 2B") & CHAT PORTAL (FROM v4):
   - 1st-Place Education Fair Door in the Lobby with butcher-paper Living Soil
     collage, rainbow border, bookworm caterpillar, 3D Blue Ribbon Rosette, giant
     #2 pencil pillar, and baking-soda volcano + gold trophy.
   - Type `drdirt.earth` or `soil diagnostics` in Chat (Solo or Multiplayer) to
     teleport into the Website Room (16px iPhone chat input polish).

DEPLOYMENT (iPHONE -> GITHUB -> CLOUDFLARE PAGES):
Upload the files in this ZIP (`index.html`, `index.js`, `manifest.json`,
`apple-touch-icon.png`, `icon-512.png`, `kids_vs_parents.html`, `secret_train.html`,
`README.md`, `README.txt`) directly to the root of your GitHub repository.
