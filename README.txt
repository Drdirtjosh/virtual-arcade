Not Your Mother's Arcade — Final Master Verified Build (Dec 5)
==============================================================
Complete walkthrough verified & built directly on AAA_ARCADE_PLAN_VERIFIED_DEC5:

1. Natural Luna Voice (Zero Robot Warble):
   - Connects to withYou's real Rachel neural voice decoded via Web Audio API (never interrupts iOS mic!) with crisp 1.0-pitch enhanced natural fallback.
   - Added 115+ multi-word phrase spacing mappings ("behold a", "soup pot", "yes I can!", "T Rex") + clean Friendly phonics sounds ("fuh", "muh", "suh").

2. Persistent Single-Permission Arcade Mic + Strict Red-Flash Matching:
   - One persistent SpeechRecognition instance runs in the main arcade host (gated in software while Luna speaks — never stops/restarts across booths, so Safari NEVER asks for mic permission again!).
   - Strict homophone-only matching (bat != bot, bug != big, hat != hot, fun != run) + fresh-token offset tracking + bright RED shake/flash on cards, top words, and in-game targets when a wrong word is spoken.

3. Moving Players & Physical Target Effects Across All 15 Education Booths:
   - Booth 1 (Reading Jump): Enemy pancake-squish + magnet star rings.
   - Booth 2 (Word Roll): Wide-jaw chomp + swelling body + eaten words stuck on your ball.
   - Booth 3 (Boost Roll): Shattering wooden Nitro Crates + flying planks + growing jet flame.
   - Booths 4–15: Fixed updateExtra12(dt) loop + Volcano boulder-slams, walking/punching Mecha armor builds, Monster Rig car-flattening, Zap-Frog inflating/popping bubbles, Moon-Rover asteroid splitting, falling-brick tower smashes, Star-Ram kart bashes, growing T-Rex jaw chomps, extendable Sub grabber-claw chests, Jetpack UFO cloud-stomps, spinning Hero-ball bumper dents + working flippers, and crystal-plowing Minecart gem piles.

4. Full Arcade Walkthrough Fixes (Characters, Rides, Rooms, Prizes, Microscopes):
   - Fixed 3D walking/camera/spray bounds for Education Room, drdirt.earth Room, and Secret Lab + smart door return spawns.
   - Added strolling interactive kids in Education Room & drdirt.earth Room alongside the 6 talking scholars.
   - Restored Bumper Cars colored 3D body shells.
   - Added two-finger pinch-to-zoom on Microscope eyepiece + clean iframe src/listener teardown on modal close.

DEPLOY: Upload index.html to Drdirtjosh/virtual-arcade on GitHub.
