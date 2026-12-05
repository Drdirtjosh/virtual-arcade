NOT YOUR MOTHER'S ARCADE — FINAL MASTER WALKTHROUGH & VERIFIED BUILD (DEC 5 v3)
================================================================================
Built strictly on top of AAA_ARCADE_FINAL_MASTER_DEC5.zip (and v2) after both a
top-to-bottom AND full bottom-to-top reverse audit of all 22,700+ lines against
the Drive Brain Expansion Plan, drdirt.earth, plantsandpeople.earth Secret Lab,
and withYou source code.

ALL FIXES INCLUDED IN THIS MASTER BUILD (v2 + v3 REVERSE SWEEP):
1. Live 2P / Game HUD Crash Fix:
   - Fixed `ReferenceError: t is not defined` (`reportHud(t)` -> `reportHud(text)`)
     in `setActiveHud` across all 1P and Live 2P games.

2. Drive Brain Plan — Education Room, drdirt.earth Room & Secret Lab:
   - Wired all 4 Microbe Card Game tables directly to their exact live drdirt.earth
     routes (`&play=memory`, `&play=bingo`, `&play=dig`, `&play=guess`), plus quick
     Dig Deeper / Guess Microbe toggle pills in the Education Room.
   - Updated the height-locked 268px `withYou` Mahogany Bookshelf with all exact
     Drive Brain spine titles and separate `#volume-1` / `#volume-2` anchors, plus
     the separate Plant Rescue booth (`https://drdirt.earth/plant-rescue/`).
   - Made all 8 `drdirt.earth` Room perimeter doors BOTH walkable (walk right up
     into the doorway) and tappable, with a safe step-back so closing the live page
     never re-triggers the door.
   - Stripped the "CRT-01 / PRESS START" giveaway text off the Secret Lab retro
     terminal so every prop is true unlabelled discovery, and added the subtle 4x4
     Dr. Dirt Lab Transmission Clue Card on the corner of the Lab Table.
   - Made ALL Dr. Dirt tables, Secret Lab props, Booth Laptop Microscope Simulator,
     Education Room Scope stations, and Wiley's 3 Microscope Cubicles 100% coin-free
     (with free restarts and zero broke-kickout when closing the Booth Microscope).
   - Fixed the top-left `<- BACK` button so `drdirt.earth` and `Secret Lab` return
     to the Education Room (instead of warping straight to the Lobby), and the
     Construction Warehouse returns Outside.
   - Added `🌙 Education Arcade`, `🌱 drdirt.earth`, and `🧪 Secret Lab` to the
     live Multiplayer player-list room labels.

3. Prizes, Cash Cap & Bag Fixes (Caught in Reverse Bottom-to-Top Sweep!):
   - Fixed `Squeaky Golden Bone` category typo (`cat: 'toys'` -> `cat: 'tools'`) so
     it no longer disappears when filtering by `🎨 TOYS & TOOLS` at the Reward Counter!
   - Raised `MAX_CASH` from `10` to `25` so Marge's "Call Mom for $20" phone rescue
     (`Math.min(MAX_CASH, cash + 20)`) actually gives you the full $20 instead of
     being silently clamped back down to $10!
   - Updated `THROW PRIZE` in `!*#%!?` to look up icons and names across ALL 4 prize
     catalogs (Lobby Reward Counter, Bowling Wardrobe, Fast-Food Exclusives, and
     Madam Marcroft's 25 Apothecary products).

4. Rides, !?*#%!? Chaos Room, Spraypaint & Microscopes:
   - Feeding the outdoor dog fast food or the Squeaky Golden Bone now truly unlocks
     boarding and riding the 3D Ferris Wheel (`startFerrisWheel`) + clean WebGL dispose.
   - Restored the 3-minute (180s) calm timer in `!*#%!?` and unfroze movement during
     the 10-second blank-password countdown so walking away cancels entry cleanly.
   - Synced spraypaint wall bounds across all rooms (Bathroom, Warehouse, Nintendo,
     LankyBox/Poppy, Secret Lab, drdirt.earth, Education Room, Wiley, and Lobby).
   - Hid the "Games Hub" button inside single-game microscope cubicles, removed dead
     `voiceId: 'luna'` code from the Education iframe (100% `rachel` + Web Audio API),
     and ensured `closeAllPanels()` cleanly unloads any open iframe audio/srcdoc.

DEPLOY TO GITHUB / CLOUDFLARE PAGES (FROM iPHONE):
1. Tap `AAA_ARCADE_FINAL_MASTER_DEC5-v3.zip`, save to iPhone Files, and tap to unzip.
2. Upload `index.html` from inside `AAA_ARCADE_FINAL_MASTER_DEC5-v3/` to the root of
   your `Drdirtjosh/virtual-arcade` repository (replacing `index.html`) and commit.
