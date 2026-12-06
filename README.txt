================================================================================
NOT YOUR MOTHER'S ARCADE — AAA_ARCADE_FINAL_MASTER_DEC5-v8
Build Date: December 5, 2026 (v8 Master — Zero-Lag Voice Engine + 16-Bit Room!)
================================================================================

WHAT'S NEW & FIXED IN v8:

1. ZERO-LAG VOICE TIMING ENGINE FIX (ACROSS ALL VOICE GAMES):
   - Removed simultaneous `getUserMedia` stream contention so iOS CoreAudio gives
     100% dedicated hardware mic priority to `webkitSpeechRecognition`.
   - Removed the 24-second active-session abort timer + sped up phrase-end
     auto-resume from 150ms down to 25ms (zero deaf gap between spoken words!).
   - Added Instant "Voice Bullet-Time" Shield (`onsoundstart` / `onspeechstart`):
     the exact millisecond you begin speaking, incoming fireballs, falling
     barrels, and tight timing hazards slow by 82% while Safari finishes
     transcribing — plus 580ms Reflex Voice Rollback in Letter Launcher!
   - Unlocked instant interim streaming matches on 1-, 2-, and 3-letter words
     (`bot`, `red`, `pop`, `sun`, `A-Z`, `/a/-/z/`) and replaced rigid offset
     locking with tail-token windowing + 340ms echo guard.

2. DEDICATED 3D "16-BIT PIXEL VOICE ARCADE" ROOM (`retro16_room`):
   - Enter through the Education Room (`drdirt` password door or Room 2B door ->
     glowing North-Left `🕹️ 16-BIT HALL` door), OR from inside `DrDirt Earth`,
     OR by typing `16bit` at the Lobby password door!
   - Features a 52x46 synthwave pixel-carpet hall, 16-bit chiptune soundtrack,
     working Coin/Token Machine, and 26 INDIVIDUAL 3D ARCADE CABINETS (all 25
     new 16-bit pixel-art games rendered via a crisp 320x180 nearest-neighbor
     SNES/Genesis/CPS1 pixel engine + CRT scanlines, plus 16-bit Letter Launcher!):
       1. Junkyard Car Smasher        14. Cyber-Rail Sewer Surfin'
       2. Conveyor Barrel Blitz       15. Claw-Machine Plushie Drop
       3. Flaming Drum Breaker        16. Ice-Cube Penguin Thaw
       4. Letter Launcher 16-Bit      17. Pirate Parrot Cage Unlock
       5. Phonics Knock-Out! Ring     18. Dragon Egg Hatchery
       6. Dojo Shuriken Deflector     19. Firefly Web Rescue
       7. Neon Boombox Dance-Off      20. UFO Tractor-Beam Rescue
       8. Hyper-Hover Zero (Mode-7)   21. Deep-Sea Clam Pearl Pop
       9. Shell-Shock Kart Battle     22. Sewer Gator Whack-a-Word
      10. Bubble-Dragon Tower         23. PixelBurger Sky-Stacker
      11. Porch-Toss Paper Route      24. Castle Catapult Siege
      12. Armored Train 007           25. Galactic Boss Mothership
      13. Jungle Vine Swing           26. Lava-Log Frog Hopper
