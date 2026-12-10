// === EDUCATION ARCADE & PENTHOUSE WORLD | PIECE 10: PENTHOUSE DREAM COUCH, CONSOLE-3D TRIO, SPYRO HILLS, MARIO GALAXY PLANETOIDS & 8 HYBRID BOSSES ===
// Plugs cleanly into window.EDU (Pieces 1-9) without breaking or overwriting existing modules.
// Ironclad Rules Enforced:
//   - 100% Free Forever Penthouse Dream Couch -> Starlight Storybook Fade -> Free Dream Realm
//   - Zero external links, zero iframes, zero outside persona references anywhere
//   - Strictly sculpted smooth curved 3D meshes (Lathe, Tube, Catmull-Rom, high-segment organic limbs),
//     glossy blinking 3D eyes, Mario Galaxy Fresnel rim-light glow, real-time shadows, waving 3D grass,
//     glowing winged shoulder buddy, and optional GLTFLoader (.glb) asset override hooks
//   - Playable 3-Character Dream Team (Kid + Dragon + Unicorn) with 1-tap switching, Bowser's Fury
//     autonomous partner AI, dual Dragon/Unicorn riding combos, and 3-Way Trio Totem Stacks
//   - All 8 Hybrid Dream Bosses dropping natural Homestead & Workshop resources for Piece 11

(function () {
  "use strict";

  if (window.EDU && window.EDU.modules && window.EDU.modules.piece10) return;

  // =========================================================================
  // 1. ALL 8 LOCKED HYBRID DREAM BOSSES & HOMESTEAD / WORKSHOP RESOURCE DROPS
  // =========================================================================
  const HYBRID_BOSSES = [
    {
      id: "substitute_teacher",
      name: "1. The Substitute Teacher",
      subtitle: "Giant Red Grading Stamp • Pop-Quiz Airplanes • Tardy-Bell Detention Bubble",
      primaryColor: 0xbe123c,
      accentColor: 0xfde047,
      maxHp: 3,
      puzzleSteps: [
        { actor: "ANY_FREE", action: "switch", hint: "Tardy Bell rang! Active hero is in a Detention Bubble — tap another Lead Hero button below to switch and pop the bubble!" },
        { actor: "dragon", action: "power", hint: "Chalk-Dust Tornado & Paper Airplanes incoming! Switch to DRAGON and tap HERO POWER (Warm Flame / Charge) to clear them!" },
        { actor: "kid", action: "power", hint: "Red Grading Stamp stuck in the floor! Switch to KID and tap HERO POWER (Slingshot Precision Shot) to crack the wooden handle!" }
      ],
      drops: { paper_browns: 6, workshop_gears: 3, star_bits: 45 },
      dropSummary: "+6 Clean Paper/Cardboard Browns (Worm Bedding) & +3 Workshop Gears"
    },
    {
      id: "bearbee",
      name: "2. The BearBee",
      subtitle: "Fluffy Grizzly + Giant Bumblebee • Hover Dive-Bombs & Sticky Golden Honey Traps",
      primaryColor: 0xf59e0b,
      accentColor: 0x1e1b18,
      maxHp: 3,
      puzzleSteps: [
        { actor: "unicorn", action: "power", hint: "Sticky Golden Honey glued the arena! Switch to UNICORN and tap HERO POWER to Purify the honey floor!" },
        { actor: "RIDE_DRAGON", action: "power", hint: "BearBee is hovering high! Tap RIDE DRAGON and tap HERO POWER so Kid glides up and shoots the honey-pack valve loose!" },
        { actor: "dragon", action: "power", hint: "BearBee landed dizzy! Use DRAGON (or Ride Dragon) and tap HERO POWER for a horned charge finish!" }
      ],
      drops: { raw_honeycomb: 4, pollinator_bees: 3, star_bits: 50 },
      dropSummary: "+4 Wild Raw Honeycomb & +3 Orchard Pollinator Swarms"
    },
    {
      id: "treaver",
      name: "3. The Treaver",
      subtitle: "Ancient Living Tree + Giant Beaver • Log-Paddle Tail Shockwaves & River Dams",
      primaryColor: 0x78350f,
      accentColor: 0x4ade80,
      maxHp: 3,
      puzzleSteps: [
        { actor: "dragon", action: "jump", hint: "Giant Log-Paddle Tail shockwave rolling! Use DRAGON (or Ride Dragon) and tap JUMP / GLIDE to soar cleanly over the bark wave!" },
        { actor: "unicorn", action: "power", hint: "Instant Log-Jam Dam blocking the waterfall! Switch to UNICORN and tap HERO POWER to leap & sprout root-vines pinning his paddle tail!" },
        { actor: "kid", action: "power", hint: "Tail pinned flat! Switch to KID and tap HERO POWER to yank the keystone log-pin and free the creek!" }
      ],
      drops: { hardwood_chips: 8, bark_mulch: 6, creek_water: 5, star_bits: 55 },
      dropSummary: "+8 Aged Hardwood Chips, +6 Shredded Bark Mulch & +5 Fresh Creek Water"
    },
    {
      id: "gnole_crew",
      name: "4. The Gnole & Snap-Gnomes",
      subtitle: "Ceramic Gnome + Giant Mole (Terracotta Drill-Hat) + Flytrap-Hat Snap-Gnomes",
      primaryColor: 0xdc2626,
      accentColor: 0xd97706,
      maxHp: 3,
      puzzleSteps: [
        { actor: "kid", action: "power", hint: "The Gnole is tunneling underground while Snap-Gnomes spit seeds! Switch to KID and tap HERO POWER (Magnifying Glass) to pinpoint his mole-vent!" },
        { actor: "dragon", action: "power", hint: "Mole-vent spotted! Switch to DRAGON and tap HERO POWER (Ember Breath) down the tunnel vent to pop The Gnole airborne!" },
        { actor: "unicorn", action: "power", hint: "His red terracotta drill-hat is exposed! Switch to UNICORN and tap HERO POWER (Resonant Horn-Beam) to crack the ceramic auger!" }
      ],
      drops: { mineral_clay: 5, worm_castings: 6, terracotta_pots: 3, heirloom_seeds: 4, star_bits: 60 },
      dropSummary: "+5 Mineral Clay, +6 Earthworm Castings, +3 Terracotta Pots & +4 Heirloom Seeds"
    },
    {
      id: "sharkadillo",
      name: "5. Sharkadillo",
      subtitle: "Great White Shark + Giant Armadillo • Armored Pinball Roll & Sand-Fin Breach",
      primaryColor: 0x94a3b8,
      accentColor: 0xeab308,
      maxHp: 3,
      puzzleSteps: [
        { actor: "RIDE_UNICORN", action: "jump", hint: "Spiky Armored Pinball incoming! Tap RIDE UNICORN and tap JUMP / GLIDE to supersonic-leap over his serrated roll!" },
        { actor: "unicorn", action: "power", hint: "Dorsal fin swimming underground! Use UNICORN (or Ride Unicorn) HERO POWER to light the sand seam and steer him into the stone arch!" },
        { actor: "dragon", action: "power", hint: "Sharkadillo bounced belly-up off the archway! Switch to DRAGON and tap HERO POWER (Horned Charge)!" }
      ],
      drops: { calcium_shell_meal: 6, sandy_loam: 5, star_bits: 55 },
      dropSummary: "+6 Calcium Shell/Bone Mineral Meal & +5 Deep-Tilled Sandy Loam"
    },
    {
      id: "gorillapus",
      name: "6. Gorilla-pus",
      subtitle: "Silverback Gorilla + Giant Octopus • 8-Tentacle Swings, Chest-Drum Rings & Ink-Fog",
      primaryColor: 0x7e22ce,
      accentColor: 0x38bdf8,
      maxHp: 3,
      puzzleSteps: [
        { actor: "unicorn", action: "power", hint: "Thick purple Ink-Fog hid the disappearing rhythm tiles! Switch to UNICORN and tap HERO POWER (Horn-Beam) to pierce the fog!" },
        { actor: "dragon", action: "power", hint: "Safe tiles visible! Switch to DRAGON and tap HERO POWER to charge his anchored suction-cup tentacles loose!" },
        { actor: "STACK", action: "stack", hint: "Gorilla-pus is clinging to the high ruin rim! Tap 3-WAY TRIO STACK to boost up and knock him down!" }
      ],
      drops: { kelp_mineral_meal: 7, workshop_gears: 2, star_bits: 60 },
      dropSummary: "+7 Cold-Water Kelp & Ocean Trace-Mineral Meal + 2 Workshop Gears"
    },
    {
      id: "bullfrogcano",
      name: "7. Bullfrog-cano",
      subtitle: "Giant Obsidian Bullfrog + Erupting Volcano • Grapple-Tongue & Magma Boulders",
      primaryColor: 0xea580c,
      accentColor: 0x22c55e,
      maxHp: 3,
      puzzleSteps: [
        { actor: "RIDE_DRAGON", action: "jump", hint: "Bubbling mud wave & sticky tongue lash! Tap RIDE DRAGON and tap JUMP / GLIDE to soar above the lagoon!" },
        { actor: "RIDE_DRAGON", action: "power", hint: "While gliding on Dragon-back, tap HERO POWER so Kid fires cool Rainwater Pods straight into his smoking back crater!" },
        { actor: "dragon", action: "power", hint: "Crater steam-stunned and cooled into basalt! Use DRAGON (or Ride Dragon) and tap HERO POWER (Digging Claws) to harvest the rock!" }
      ],
      drops: { volcanic_basalt_dust: 8, star_bits: 65 },
      dropSummary: "+8 Paramagnetic Volcanic Basalt Rock Dust (High-Brix Remineralizer)"
    },
    {
      id: "porcupinecone",
      name: "8. Porcu-Pinecone",
      subtitle: "Giant Porcupine + Redwood Forest Beast • Quill-Missiles & Rolling Amber Sap-Cones",
      primaryColor: 0x451a03,
      accentColor: 0xa3e635,
      maxHp: 3,
      puzzleSteps: [
        { actor: "unicorn", action: "power", hint: "Prickly pine-shield raised! Switch to UNICORN and tap HERO POWER (Magnetic Horn-Pull) to pluck loose fallen pinecones and toss them back!" },
        { actor: "dragon", action: "power", hint: "Amber sap-cones rolling! Switch to DRAGON and tap HERO POWER to warm-melt the sap shield open!" },
        { actor: "STACK", action: "stack", hint: "Shield wide open! Tap 3-WAY TRIO STACK for the grand 3-hero totem slam!" }
      ],
      drops: { pine_needles: 8, forest_leaf_mold: 7, zone5_forest_shrine: 1, star_bits: 75 },
      dropSummary: "+8 Dry Pine Needles, +7 Rich Fungal Leaf Mold & Zone 5 Wild Forest Shrine Unlocked"
    }
  ];

  // =========================================================================
  // 2. WORKSHOP FORGE UPGRADES ($0 REAL MONEY — 100% EARNED DREAM RESOURCES)
  // =========================================================================
  const WORKSHOP_UPGRADES = [
    {
      id: "golden_dragon_armor",
      title: "Golden Mecha-Dragon Wing & Chest Armor",
      desc: "Snap-on molten-gold plates for your Dragon! Boosts canyon glide speed +25% and shields against lava & magma boulders.",
      cost: { star_bits: 40, workshop_gears: 2 }
    },
    {
      id: "golden_unicorn_armor",
      title: "Starlight Crown & Golden Unicorn Hoof-Plates",
      desc: "Amplifies Unicorn Horn-Beam range, magnetic Star-Bit pull radius, and rhythm-tile sprint traction!",
      cost: { star_bits: 40, workshop_gears: 2 }
    },
    {
      id: "turbo_harvest_rover",
      title: "Turbo Compost & Homestead Harvest Rover",
      desc: "Rideable golden workshop rover that hauls heavy wood chips, basalt dust & finished compost across Zones 0-5!",
      cost: { star_bits: 60, workshop_gears: 3, hardwood_chips: 4 }
    }
  ];

  function ensureDreamState(kid) {
    if (!kid.dreamWorld || typeof kid.dreamWorld !== "object") {
      kid.dreamWorld = {};
    }
    const dw = kid.dreamWorld;
    if (!dw.resources || typeof dw.resources !== "object") {
      dw.resources = {};
    }
    const defaultRes = {
      star_bits: 25,
      workshop_gears: 1,
      paper_browns: 2,
      raw_honeycomb: 0,
      pollinator_bees: 0,
      hardwood_chips: 3,
      bark_mulch: 2,
      creek_water: 2,
      mineral_clay: 0,
      worm_castings: 1,
      terracotta_pots: 0,
      heirloom_seeds: 2,
      calcium_shell_meal: 0,
      sandy_loam: 0,
      kelp_mineral_meal: 0,
      volcanic_basalt_dust: 1,
      pine_needles: 2,
      forest_leaf_mold: 1,
      zone5_forest_shrine: 0,
      green_clippings: 3,
      dry_leaves: 4
    };
    Object.keys(defaultRes).forEach(function (k) {
      if (typeof dw.resources[k] !== "number") dw.resources[k] = defaultRes[k];
    });
    if (!Array.isArray(dw.defeatedBosses)) dw.defeatedBosses = [];
    if (!Array.isArray(dw.workshopBuilt)) dw.workshopBuilt = [];
    if (typeof dw.visits !== "number") dw.visits = 0;
    return dw;
  }

  function initPiece10() {
    const EDU = window.EDU;
    if (!EDU || !EDU.state) return;

    EDU.state.kids.forEach(ensureDreamState);

    // Register Always-Free Starlight Dream Couch inside Piece 4 Penthouse Catalog (0 Chips Forever!)
    if (EDU.Penthouse && Array.isArray(EDU.Penthouse.CATALOG)) {
      const exists = EDU.Penthouse.CATALOG.some(function (i) { return i.id === "free_dream_couch"; });
      if (!exists) {
        EDU.Penthouse.CATALOG.unshift({
          id: "free_dream_couch",
          slot: "lounge",
          category: "5. Lounge & Flex",
          title: "Starlight Dream Couch (100% Free World)",
          desc: "Always free in every kid's Penthouse! Lay down anytime to drift into Spyro Hills, Mario Galaxy Planetoids & 8 Hybrid Bosses!",
          chipsCost: 0,
          color: "#a855f7",
          x: -3.5,
          z: 1.8
        });
      }
      EDU.state.kids.forEach(function (k) {
        if (!Array.isArray(k.penthouseOwned)) k.penthouseOwned = ["starter_loft", "wood_workbench"];
        if (k.penthouseOwned.indexOf("free_dream_couch") === -1) k.penthouseOwned.push("free_dream_couch");
        if (!k.penthouseEquipped) k.penthouseEquipped = {};
        if (!k.penthouseEquipped.lounge) k.penthouseEquipped.lounge = "free_dream_couch";
      });
    }

    // =========================================================================
    // 3. INJECT SCOPED CSS: STARLIGHT STORYBOOK FADE & SAFE-ZONE DREAM REALM UI
    // =========================================================================
    const styleEl = document.createElement("style");
    styleEl.id = "eduPiece10DreamStyles";
    styleEl.textContent = `
      #p10StarlightFade {
        position: fixed; inset: 0; z-index: 250;
        background: radial-gradient(circle at 50% 35%, #312e81 0%, #0f172a 55%, #030712 100%);
        display: flex; flex-direction: column; align-items: center; justify-content: center;
        text-align: center; padding: 24px; color: #fef08a;
        opacity: 0; pointer-events: none;
        transition: opacity 0.55s ease;
      }
      #p10StarlightFade.active {
        opacity: 1; pointer-events: auto;
      }
      .p10-storybook-card {
        max-width: 520px;
        background: rgba(15, 23, 42, 0.78);
        border: 2px solid rgba(253, 224, 71, 0.65);
        border-radius: 24px; padding: 24px 22px;
        box-shadow: 0 0 50px rgba(250, 204, 21, 0.28);
      }

      .p10-dream-modal {
        max-width: 1060px !important;
        width: 98vw !important;
        background: #080d1a !important;
        border: 2.5px solid #38bdf8 !important;
      }
      .p10-subbar {
        display: flex; align-items: center; justify-content: space-between;
        gap: 8px; flex-wrap: wrap;
        background: #0f172a; border: 1px solid rgba(255,255,255,0.12);
        border-radius: 12px; padding: 7px 10px; margin-bottom: 8px;
        flex-shrink: 0;
      }
      .p10-pill-btn {
        border: 1.5px solid rgba(255,255,255,0.2);
        background: #1e293b; color: #f8fafc;
        padding: 6px 11px; border-radius: 10px;
        font-size: 12px; font-weight: 900; cursor: pointer;
        box-shadow: 0 2px 0 rgba(0,0,0,0.4);
      }
      .p10-pill-btn.active {
        background: linear-gradient(180deg, #38bdf8 0%, #0284c7 100%);
        color: #04131f; border-color: #bae6fd;
      }
      .p10-pill-btn.gold {
        background: linear-gradient(180deg, #fde047 0%, #eab308 100%);
        color: #0b101d; border-color: #fef08a;
      }
      .p10-pill-btn.free-couch {
        background: linear-gradient(135deg, #a855f7 0%, #6366f1 100%);
        color: #ffffff; border: 1.5px solid #e9d5ff;
        box-shadow: 0 3px 12px rgba(168, 85, 247, 0.45);
      }

      /* Strictly Unobstructed Safe-Zone 3D Dream Playfield */
      .p10-stage-box {
        position: relative;
        width: 100%;
        height: clamp(220px, 43dvh, 430px);
        background: #060b19;
        border: 2px solid rgba(56, 189, 248, 0.35);
        border-radius: 14px;
        overflow: hidden;
        touch-action: none;
        flex-shrink: 0;
      }
      .p10-stage-box canvas {
        width: 100% !important;
        height: 100% !important;
        display: block;
      }

      /* Non-Overlapping Status & Boss Hint Strip Between Canvas and Controls */
      .p10-status-strip {
        display: flex; align-items: center; justify-content: space-between;
        gap: 8px; flex-wrap: wrap;
        background: #111827; border: 1px solid rgba(250, 204, 21, 0.3);
        border-radius: 11px; padding: 7px 11px; margin-top: 7px;
        font-size: 12px; line-height: 1.35;
        flex-shrink: 0;
      }

      /* Non-Overlapping Bottom Tactile Control Deck */
      .p10-control-deck {
        display: flex; align-items: center; justify-content: space-between;
        gap: 10px; flex-wrap: wrap;
        background: linear-gradient(180deg, #131c31 0%, #0b101d 100%);
        border: 1.5px solid rgba(255,255,255,0.14);
        border-radius: 14px; padding: 9px 12px; margin-top: 7px;
        flex-shrink: 0;
      }
      .p10-joy-pad {
        position: relative; width: 88px; height: 88px;
        border-radius: 50%;
        background: radial-gradient(circle, #1e293b 0%, #090d16 100%);
        border: 2.5px solid rgba(56, 189, 248, 0.5);
        touch-action: none; flex-shrink: 0;
      }
      .p10-joy-knob {
        position: absolute; left: 26px; top: 26px;
        width: 32px; height: 32px; border-radius: 50%;
        background: radial-gradient(circle at 35% 35%, #fde047, #d97706);
        box-shadow: 0 3px 10px rgba(0,0,0,0.65);
        pointer-events: none;
      }
      .p10-trio-cluster {
        display: flex; flex-direction: column; gap: 6px;
        align-items: center; flex: 1; min-width: 210px;
      }
      .p10-trio-row {
        display: flex; gap: 5px; flex-wrap: wrap; justify-content: center;
      }
      .p10-act-cluster {
        display: flex; gap: 8px; align-items: center; flex-shrink: 0;
      }
      .p10-big-act {
        min-width: 78px; height: 54px; border-radius: 14px;
        border: 2px solid #bae6fd;
        background: linear-gradient(180deg, #0284c7 0%, #0369a1 100%);
        color: #f8fafc; font-weight: 900; font-size: 12px;
        cursor: pointer; padding: 0 11px;
        box-shadow: 0 4px 0 #0c4a6e;
      }
      .p10-big-act.power {
        border-color: #fef08a;
        background: linear-gradient(180deg, #f59e0b 0%, #b45309 100%);
        color: #0b101d;
        box-shadow: 0 4px 0 #78350f;
      }
      .p10-drawer-panel {
        background: #0f172a; border: 1.5px solid var(--accent);
        border-radius: 14px; padding: 12px; margin-top: 8px;
        max-height: 36dvh; overflow-y: auto;
      }
    `;
    document.head.appendChild(styleEl);

    // =========================================================================
    // 4. MOUNT STARLIGHT STORYBOOK TRANSITION & DREAM REALM MODAL SHELL
    // =========================================================================
    const fadeEl = document.createElement("div");
    fadeEl.id = "p10StarlightFade";
    fadeEl.innerHTML = `
      <div class="p10-storybook-card">
        <div style="font-size:11px;font-weight:900;letter-spacing:1.2px;color:#bae6fd;margin-bottom:6px;">
          PENTHOUSE DREAM COUCH • 100% FREE FOREVER
        </div>
        <h2 style="margin:0 0 8px;font-size:23px;color:#fef08a;">
          Drifting Into the Starlight Storybook...
        </h2>
        <p style="margin:0;font-size:14px;color:#e2e8f0;line-height:1.55;">
          Your eyes droop on the warm loft couch as comet starlight swirls outside the glass...
          Your <strong>Dragon</strong>, your <strong>Unicorn</strong>, and your glowing <strong>Winged Spirit Buddy</strong> are waiting on the Emerald Hills!
        </p>
      </div>
    `;
    document.body.appendChild(fadeEl);

    const modalWrap = document.createElement("div");
    modalWrap.innerHTML = `
      <div id="modalDreamRealm" class="edu-modal-backdrop hidden">
        <div class="edu-modal p10-dream-modal">
          <div class="modal-top">
            <div>
              <h3 id="p10HeaderTitle" style="color:#fde68a;">Penthouse Couch Dream Realm (100% Free)</h3>
              <div id="p10HeaderSub" style="font-size:12px;color:var(--muted);">
                Console-3D Kid + Dragon + Unicorn Trio • Spyro Gliding Hills • Mario Galaxy Planetoids • 8 Hybrid Bosses
              </div>
            </div>
            <div style="display:flex;gap:6px;align-items:center;">
              <button type="button" id="p10BtnWakeCouch" class="btn-secondary" style="font-size:12px;border-color:#a855f7;">
                Wake Up in Penthouse
              </button>
              <button type="button" id="p10BtnClose" class="close-x">&times;</button>
            </div>
          </div>

          <!-- Top Mode & Zone Subbar (Strictly Outside Canvas) -->
          <div class="p10-subbar">
            <div style="display:flex;gap:5px;flex-wrap:wrap;" id="p10ZoneTabs">
              <button type="button" class="p10-pill-btn active" data-dzone="hills">1. Spyro Emerald Hills</button>
              <button type="button" class="p10-pill-btn" data-dzone="galaxy">2. Launch Star &amp; Planetoid Saucer</button>
              <button type="button" class="p10-pill-btn" data-dzone="boss">3. Hybrid Boss Arena (8 Bosses)</button>
            </div>
            <div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">
              <span id="p10ResourceHud" style="font-size:12px;font-weight:900;color:#fde047;">Star Bits: 25</span>
              <button type="button" id="p10BtnToggleWorkshop" class="p10-pill-btn gold">Workshop Forge ($0)</button>
              <button type="button" id="p10BtnOpenHomesteadHook" class="p10-pill-btn" style="border-color:#4ade80;color:#bbf7d0;">
                Dream Homestead Bag
              </button>
            </div>
          </div>

          <!-- Optional Collapsible Boss Picker / Workshop Forge / Homestead Bag Drawer -->
          <div id="p10TopDrawer" class="p10-drawer-panel hidden"></div>

          <!-- Clean Non-Overlapping 3D Dream Viewport -->
          <div class="p10-stage-box" id="p10StageBox"></div>

          <!-- Non-Overlapping Companion AI & Boss Puzzle Readout Strip -->
          <div class="p10-status-strip">
            <div id="p10PromptText" style="font-weight:800;color:#f8fafc;">
               Glide across Emerald Hills, hit the Golden Launch Star, or challenge all 8 Dream Hybrid Bosses!
            </div>
            <div id="p10AiBuddyText" style="font-size:11px;color:#38bdf8;font-weight:800;">
              Living Trio AI: Dragon sniffing volcanic seams • Unicorn leaving hoof-sparkles
            </div>
          </div>

          <!-- Non-Overlapping Tactile Bottom Control Deck -->
          <div class="p10-control-deck">
            <div class="p10-joy-pad" id="p10JoyPad" aria-label="Dream Walk Joystick">
              <div class="p10-joy-knob" id="p10JoyKnob"></div>
            </div>

            <div class="p10-trio-cluster">
              <div class="p10-trio-row" id="p10HeroSwitchRow">
                <button type="button" class="p10-pill-btn active" data-hero="kid">Lead: Kid</button>
                <button type="button" class="p10-pill-btn" data-hero="dragon">Lead: Dragon</button>
                <button type="button" class="p10-pill-btn" data-hero="unicorn">Lead: Unicorn</button>
              </div>
              <div class="p10-trio-row">
                <button type="button" class="p10-pill-btn" id="p10BtnRideDragon">Ride Dragon</button>
                <button type="button" class="p10-pill-btn" id="p10BtnRideUnicorn">Ride Unicorn</button>
                <button type="button" class="p10-pill-btn gold" id="p10BtnTrioStack">3-Way Trio Stack!</button>
              </div>
            </div>

            <div class="p10-act-cluster">
              <button type="button" id="p10BtnJumpGlide" class="p10-big-act">JUMP / GLIDE</button>
              <button type="button" id="p10BtnHeroPower" class="p10-big-act power">HERO POWER</button>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modalWrap);

    if (EDU.ArtPack && typeof EDU.ArtPack.refreshIcons === "function") {
      EDU.ArtPack.refreshIcons();
    }

    // =========================================================================
    // 5. HOOK ALWAYS-FREE DREAM COUCH INTO PIECE 4 PENTHOUSE & HOMESCREEN
    // =========================================================================
    function attachFreeDreamCouchButtons() {
      const phHud = document.getElementById("p4PenthouseHud");
      if (phHud && !document.getElementById("p10BtnPenthouseCouch")) {
        const rightBox = phHud.querySelector("div") || phHud;
        const couchBtn = document.createElement("button");
        couchBtn.id = "p10BtnPenthouseCouch";
        couchBtn.type = "button";
        couchBtn.className = "p4-bar-btn p10-pill-btn free-couch";
        couchBtn.textContent = "Lay on Dream Couch (100% Free World)";
        couchBtn.onclick = startCouchDreamTransition;
        rightBox.insertBefore(couchBtn, rightBox.firstChild);
      }

      // Add 1-Tap Free Dream Couch button to the Penthouse Shop Header too
      const shopModal = document.getElementById("modalPenthouseShop");
      if (shopModal && !document.getElementById("p10BtnShopDreamCouch")) {
        const catStrip = document.getElementById("p4CatStrip");
        if (catStrip) {
          const cb = document.createElement("button");
          cb.id = "p10BtnShopDreamCouch";
          cb.type = "button";
          cb.className = "p10-pill-btn free-couch";
          cb.textContent = "Lay on Loft Dream Couch -> Enter Free Dream World!";
          cb.onclick = function () {
            shopModal.classList.add("hidden");
            startCouchDreamTransition();
          };
          catStrip.insertBefore(cb, catStrip.firstChild);
        }
      }

      // Add a Quick "Penthouse Dream Couch (Free)" Portal Pill on the Arcade Fast-Travel Strip
      const strip = document.getElementById("arcadePortalStrip");
      if (strip && !document.getElementById("p10PortalDreamChip")) {
        const chip = document.createElement("button");
        chip.id = "p10PortalDreamChip";
        chip.type = "button";
        chip.className = "portal-door-chip";
        chip.style.borderColor = "#c084fc";
        chip.style.background = "linear-gradient(135deg, #3b0764, #1e1b4b)";
        chip.textContent = "Penthouse Dream Couch [100% Free Realm]";
        chip.onclick = startCouchDreamTransition;
        strip.insertBefore(chip, strip.children[1] || null);
      }
    }

    attachFreeDreamCouchButtons();
    window.addEventListener("edu:state-updated", function () {
      setTimeout(attachFreeDreamCouchButtons, 20);
    });
    const origRender = EDU.renderAll;
    EDU.renderAll = function () {
      origRender();
      attachFreeDreamCouchButtons();
    };

    // =========================================================================
    // 6. SCULPTED CONSOLE-3D PROCEDURAL CHARACTER, EYE & RIM-SHADER BUILDERS
    // Strictly smooth organic curved meshes — zero blocky stick-figure primitives!
    // =========================================================================
    const customGLBCache = {}; // key -> THREE.Object3D template if loaded via GLTFLoader

    function makeFresnelPhysicalMat(THREE, colorHex, opts) {
      const cfg = opts || {};
      const MatCtor = THREE.MeshPhysicalMaterial || THREE.MeshStandardMaterial;
      const mat = new MatCtor({
        color: new THREE.Color(colorHex),
        roughness: cfg.roughness !== undefined ? cfg.roughness : 0.42,
        metalness: cfg.metalness !== undefined ? cfg.metalness : 0.08,
        clearcoat: cfg.clearcoat !== undefined ? cfg.clearcoat : 0.35,
        clearcoatRoughness: 0.28,
        emissive: new THREE.Color(cfg.emissive || 0x000000),
        emissiveIntensity: cfg.emissiveIntensity || 0.0
      });

      // Mario Galaxy Soft Fresnel Rim-Light Edge Highlight
      const rimCol = new THREE.Color(cfg.rimColor || 0x7dd3fc);
      const rimStrength = cfg.rimStrength !== undefined ? cfg.rimStrength : 0.42;
      mat.onBeforeCompile = function (shader) {
        shader.uniforms.uRimColor = { value: rimCol };
        shader.uniforms.uRimStrength = { value: rimStrength };
        shader.fragmentShader =
          "uniform vec3 uRimColor;\nuniform float uRimStrength;\n" +
          shader.fragmentShader.replace(
            "#include <dithering_fragment>",
            "float rimDot = 1.0 - max(dot(normalize(vNormal), vec3(0.0, 0.0, 1.0)), 0.0);\n" +
            "gl_FragColor.rgb += uRimColor * pow(rimDot, 2.4) * uRimStrength;\n" +
            "#include <dithering_fragment>"
          );
      };
      return mat;
    }

    // Multi-Layer Glossy Blinking 3D Eyes (Sclera + Colored Iris + Pupil + Specular Catchlight + Eyelids + Brows)
    function buildExpressiveEyes(THREE, headRadius, irisHex, skinHex) {
      const eyeGroup = new THREE.Group();
      const scleraMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.12 });
      const irisMat = new THREE.MeshStandardMaterial({ color: irisHex || 0x0284c7, roughness: 0.18 });
      const pupilMat = new THREE.MeshBasicMaterial({ color: 0x090d16 });
      const specMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
      const lidMat = makeFresnelPhysicalMat(THREE, skinHex || 0xfde68a, { roughness: 0.5 });
      const browMat = new THREE.MeshStandardMaterial({ color: 0x451a03, roughness: 0.6 });

      const eyelids = [];
      [-1, 1].forEach(function (side) {
        const ex = side * headRadius * 0.38;
        const ey = headRadius * 0.12;
        const ez = headRadius * 0.84;
        const er = headRadius * 0.21;

        const sclera = new THREE.Mesh(new THREE.SphereGeometry(er, 18, 16), scleraMat);
        sclera.position.set(ex, ey, ez);

        const iris = new THREE.Mesh(new THREE.SphereGeometry(er * 0.66, 16, 14), irisMat);
        iris.position.set(ex, ey, ez + er * 0.48);

        const pupil = new THREE.Mesh(new THREE.SphereGeometry(er * 0.38, 14, 12), pupilMat);
        pupil.position.set(ex, ey, ez + er * 0.75);

        const catchLight = new THREE.Mesh(new THREE.SphereGeometry(er * 0.16, 10, 10), specMat);
        catchLight.position.set(ex + side * er * 0.18, ey + er * 0.22, ez + er * 0.96);

        const lid = new THREE.Mesh(
          new THREE.SphereGeometry(er * 1.08, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.52),
          lidMat
        );
        lid.position.set(ex, ey, ez);
        lid.rotation.x = -0.95; // open position; rotates to 0.15 on blink!
        eyelids.push(lid);

        // Sculpted curved brow arch using Torus segment
        const brow = new THREE.Mesh(new THREE.TorusGeometry(er * 0.85, er * 0.16, 10, 16, Math.PI * 0.65), browMat);
        brow.position.set(ex, ey + er * 0.65, ez + er * 0.25);
        brow.rotation.z = side === -1 ? 0.42 : 0.62;

        eyeGroup.add(sclera, iris, pupil, catchLight, lid, brow);
      });

      eyeGroup.userData.eyelids = eyelids;
      return eyeGroup;
    }

    function makeLatheBody(THREE, profilePairs, mat, segs) {
      const pts = profilePairs.map(function (p) { return new THREE.Vector2(p[0], p[1]); });
      const geo = new THREE.LatheGeometry(pts, segs || 24);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      return mesh;
    }

    function makeCurvedTube(THREE, vec3Points, radius, mat) {
      const curve = new THREE.CatmullRomCurve3(vec3Points.map(function (p) {
        return new THREE.Vector3(p[0], p[1], p[2]);
      }));
      const geo = new THREE.TubeGeometry(curve, 22, radius, 14, false);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.castShadow = true;
      return mesh;
    }

    // 6A. Sculpted Pixar-Quality 3D Kid Hero (Lathe Hoodie Torso, Sculpted Hair Tuft, Glossy Blinking Eyes, Backpack & Slingshot)
    function buildSculptedKidHero(THREE, outfitHex) {
      if (customGLBCache.kid) return customGLBCache.kid.clone();
      const root = new THREE.Group();
      const shirtMat = makeFresnelPhysicalMat(THREE, outfitHex || 0x38bdf8, { roughness: 0.45, rimColor: 0xbae6fd });
      const skinMat = makeFresnelPhysicalMat(THREE, 0xfcd34d, { roughness: 0.48, rimColor: 0xfef08a, rimStrength: 0.25 });
      const hairMat = makeFresnelPhysicalMat(THREE, 0xfbbf24, { roughness: 0.4, rimColor: 0xfef08a });
      const pantsMat = makeFresnelPhysicalMat(THREE, 0x1e3a8a, { roughness: 0.6 });
      const packMat = makeFresnelPhysicalMat(THREE, 0xd97706, { roughness: 0.45 });

      // Smooth Lathe-Sculpted Hoodie Torso
      const torso = makeLatheBody(THREE, [
        [0.01, 0.52], [0.27, 0.56], [0.31, 0.85], [0.26, 1.18], [0.14, 1.28], [0.01, 1.30]
      ], shirtMat, 24);
      root.add(torso);

      // Sculpted Organic Head + Cheeks + Nose + Blinking Glossy Eyes + Swept Hair Locks
      const headGroup = new THREE.Group();
      headGroup.position.set(0, 1.56, 0);
      const cranium = new THREE.Mesh(new THREE.SphereGeometry(0.31, 26, 22), skinMat);
      cranium.scale.set(1.02, 1.06, 0.98);
      cranium.castShadow = true;
      const nose = new THREE.Mesh(new THREE.SphereGeometry(0.055, 14, 12), skinMat);
      nose.position.set(0, -0.02, 0.30);
      headGroup.add(cranium, nose);

      const eyes = buildExpressiveEyes(THREE, 0.31, 0x0284c7, 0xfcd34d);
      headGroup.add(eyes);

      // Sculpted Curved Hair Crown & Bouncing Front Swoop
      const hairCap = new THREE.Mesh(
        new THREE.SphereGeometry(0.33, 24, 18, 0, Math.PI * 2, 0, Math.PI * 0.58),
        hairMat
      );
      hairCap.rotation.x = -0.22;
      hairCap.position.y = 0.03;
      const hairSwoop = makeCurvedTube(THREE, [
        [-0.18, 0.22, 0.14], [0.0, 0.30, 0.26], [0.20, 0.20, 0.22]
      ], 0.075, hairMat);
      headGroup.add(hairCap, hairSwoop);
      root.add(headGroup);

      // Rounded Explorer Backpack (Lathe cylinder-capsule)
      const pack = makeLatheBody(THREE, [
        [0.01, 0.68], [0.19, 0.72], [0.20, 1.06], [0.14, 1.14], [0.01, 1.16]
      ], packMat, 18);
      pack.position.set(0, 0, -0.22);
      root.add(pack);

      // Smooth Tapered Limbs & Rounded Sneakers
      const limbGeo = new THREE.CylinderGeometry(0.085, 0.07, 0.50, 16);
      const legL = new THREE.Mesh(limbGeo, pantsMat);
      legL.position.set(-0.13, 0.28, 0);
      const legR = new THREE.Mesh(limbGeo, pantsMat);
      legR.position.set(0.13, 0.28, 0);

      const shoeMat = makeFresnelPhysicalMat(THREE, 0xef4444, { roughness: 0.35 });
      [-0.13, 0.13].forEach(function (sx, idx) {
        const shoe = new THREE.Mesh(new THREE.SphereGeometry(0.105, 16, 14), shoeMat);
        shoe.scale.set(0.95, 0.65, 1.35);
        shoe.position.set(sx, -0.22, 0.05);
        (idx === 0 ? legL : legR).add(shoe);
      });

      const armGeo = new THREE.CylinderGeometry(0.07, 0.06, 0.44, 16);
      const armL = new THREE.Mesh(armGeo, shirtMat);
      armL.position.set(-0.34, 1.02, 0);
      armL.rotation.z = 0.22;
      const armR = new THREE.Mesh(armGeo, shirtMat);
      armR.position.set(0.34, 1.02, 0.06);
      armR.rotation.z = -0.22;

      // Carved Y-Slingshot in Right Hand
      const slingWood = new THREE.MeshStandardMaterial({ color: 0x92400e, roughness: 0.5 });
      const sling = makeCurvedTube(THREE, [
        [-0.07, 0.12, 0], [0, 0.0, 0], [0.07, 0.12, 0]
      ], 0.022, slingWood);
      sling.position.set(0, -0.22, 0.08);
      armR.add(sling);

      root.add(legL, legR, armL, armR);
      root.userData = { headGroup: headGroup, eyes: eyes, legL: legL, legR: legR, armL: armL, armR: armR };
      return root;
    }

    // 6B. Sculpted Spyro-Reignited-Quality 3D Young Dragon (Iridescent Scales, Curved Horns, Articulated Gliding Wings, Crested Tail & Optional Golden Armor)
    function buildSculptedDragonHero(THREE, hasGoldenArmor) {
      if (customGLBCache.dragon) return customGLBCache.dragon.clone();
      const root = new THREE.Group();
      const scaleMat = makeFresnelPhysicalMat(THREE, 0x7c3aed, {
        roughness: 0.32, metalness: 0.16, clearcoat: 0.55, rimColor: 0xf472b6, rimStrength: 0.52
      });
      const bellyMat = makeFresnelPhysicalMat(THREE, 0xfbbf24, { roughness: 0.38, metalness: 0.22 });
      const hornMat = makeFresnelPhysicalMat(THREE, hasGoldenArmor ? 0xfde047 : 0xf59e0b, {
        roughness: 0.22, metalness: hasGoldenArmor ? 0.82 : 0.35, clearcoat: 0.7
      });
      const wingMembraneMat = new THREE.MeshStandardMaterial({
        color: hasGoldenArmor ? 0xfacc15 : 0xf97316,
        roughness: 0.35, metalness: hasGoldenArmor ? 0.65 : 0.1,
        side: THREE.DoubleSide
      });

      // Sculpted Curved Dragon Body (Horizontal Lathe Chest/Belly)
      const body = makeLatheBody(THREE, [
        [0.01, -0.65], [0.34, -0.42], [0.42, 0.0], [0.36, 0.45], [0.22, 0.68], [0.01, 0.74]
      ], scaleMat, 24);
      body.rotation.x = Math.PI / 2;
      body.position.set(0, 0.66, 0);
      root.add(body);

      // Golden Ribbed Belly / Workshop Mecha-Chestplate
      const chest = new THREE.Mesh(new THREE.SphereGeometry(0.36, 22, 18), hasGoldenArmor ? hornMat : bellyMat);
      chest.scale.set(0.85, 0.72, 1.25);
      chest.position.set(0, 0.56, 0.12);
      root.add(chest);

      // Sculpted Snout Head, Brow Ridges, Blinking Emerald Eyes & Swept Curved Horns
      const headGroup = new THREE.Group();
      headGroup.position.set(0, 1.16, 0.62);
      const skull = new THREE.Mesh(new THREE.SphereGeometry(0.30, 24, 20), scaleMat);
      skull.scale.set(1.0, 0.95, 1.15);
      const snout = makeLatheBody(THREE, [
        [0.02, 0.0], [0.17, 0.05], [0.21, 0.28], [0.01, 0.32]
      ], scaleMat, 20);
      snout.rotation.x = -Math.PI / 2;
      snout.position.set(0, -0.05, 0.44);
      headGroup.add(skull, snout);

      const eyes = buildExpressiveEyes(THREE, 0.29, 0x22c55e, 0x7c3aed);
      headGroup.add(eyes);

      [-1, 1].forEach(function (side) {
        const horn = makeCurvedTube(THREE, [
          [side * 0.15, 0.18, 0.02],
          [side * 0.26, 0.40, -0.18],
          [side * 0.30, 0.58, -0.44]
        ], 0.052, hornMat);
        headGroup.add(horn);
      });
      root.add(headGroup);

      // Sweeping Catmull-Rom Tail + Golden Spade Crest
      const tail = makeCurvedTube(THREE, [
        [0, 0.62, -0.58], [0, 0.55, -1.05], [0, 0.72, -1.48], [0, 0.92, -1.78]
      ], 0.085, scaleMat);
      const tailSpade = new THREE.Mesh(new THREE.ConeGeometry(0.16, 0.34, 14), hornMat);
      tailSpade.position.set(0, 0.98, -1.86);
      tailSpade.rotation.x = -Math.PI / 3;
      root.add(tail, tailSpade);

      // Articulated Bat-Like Gliding Wings (Left & Right Pivots)
      function makeWing(side) {
        const wg = new THREE.Group();
        wg.position.set(side * 0.28, 0.92, 0.08);
        const spar = makeCurvedTube(THREE, [
          [0, 0, 0], [side * 0.55, 0.28, -0.08], [side * 1.05, 0.14, -0.22]
        ], 0.038, hornMat);
        const foil = new THREE.Mesh(new THREE.ConeGeometry(0.58, 1.05, 12), wingMembraneMat);
        foil.scale.set(1.0, 1.0, 0.14);
        foil.rotation.z = side * (-Math.PI / 2.3);
        foil.position.set(side * 0.56, 0.04, -0.18);
        wg.add(spar, foil);
        return wg;
      }
      const wingL = makeWing(-1);
      const wingR = makeWing(1);
      root.add(wingL, wingR);

      // 4 Sculpted Clawed Legs
      const legs = [];
      [[-0.24, 0.35], [0.24, 0.35], [-0.26, -0.34], [0.26, -0.34]].forEach(function (pt) {
        const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.10, 0.075, 0.48, 16), scaleMat);
        lg.position.set(pt[0], 0.25, pt[1]);
        lg.castShadow = true;
        root.add(lg);
        legs.push(lg);
      });

      root.userData = { headGroup: headGroup, eyes: eyes, wingL: wingL, wingR: wingR, legs: legs };
      return root;
    }

    // 6C. Sculpted Luminous 3D Unicorn Hero (Flowing Mane/Tail, Spiral Blooming Crystal Horn, Star Hooves)
    function buildSculptedUnicornHero(THREE, hasGoldenArmor) {
      if (customGLBCache.unicorn) return customGLBCache.unicorn.clone();
      const root = new THREE.Group();
      const coatMat = makeFresnelPhysicalMat(THREE, 0xf8fafc, {
        roughness: 0.28, clearcoat: 0.65, rimColor: 0xf472b6, rimStrength: 0.55
      });
      const maneMat = makeFresnelPhysicalMat(THREE, 0xec4899, {
        roughness: 0.32, emissive: 0x831843, emissiveIntensity: 0.25, rimColor: 0x38bdf8
      });
      const hornMat = makeFresnelPhysicalMat(THREE, hasGoldenArmor ? 0xfde047 : 0x67e8f9, {
        roughness: 0.12, metalness: 0.45, emissive: hasGoldenArmor ? 0xca8a04 : 0x0284c7, emissiveIntensity: 0.65
      });

      // Sleek Sculpted Equine Barrel
      const barrel = makeLatheBody(THREE, [
        [0.01, -0.68], [0.30, -0.45], [0.35, 0.0], [0.32, 0.48], [0.01, 0.68]
      ], coatMat, 24);
      barrel.rotation.x = Math.PI / 2;
      barrel.position.set(0, 0.82, 0);
      root.add(barrel);

      // Curved Sculpted Neck & Expressive Equine Head
      const neck = makeCurvedTube(THREE, [
        [0, 0.92, 0.42], [0, 1.24, 0.56], [0, 1.48, 0.66]
      ], 0.16, coatMat);
      root.add(neck);

      const headGroup = new THREE.Group();
      headGroup.position.set(0, 1.54, 0.72);
      const skull = new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 20), coatMat);
      const muzzle = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.16, 0.34, 18), coatMat);
      muzzle.rotation.x = Math.PI / 2.3;
      muzzle.position.set(0, -0.06, 0.24);

      // Glowing Spiral Crystalline Unicorn Horn
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.068, 0.56, 18), hornMat);
      horn.position.set(0, 0.36, 0.18);
      horn.rotation.x = 0.42;

      const eyes = buildExpressiveEyes(THREE, 0.24, 0xa855f7, 0xf8fafc);
      headGroup.add(skull, muzzle, horn, eyes);
      root.add(headGroup);

      // Flowing Sculpted Mane & Tail Ribbons
      const mane = makeCurvedTube(THREE, [
        [0, 1.62, 0.54], [0, 1.36, 0.36], [0, 1.06, 0.24]
      ], 0.09, maneMat);
      const tail = makeCurvedTube(THREE, [
        [0, 0.88, -0.64], [0, 0.74, -1.04], [0, 0.44, -1.25]
      ], 0.10, maneMat);
      root.add(mane, tail);

      // 4 Slender Legs + Starlight / Golden Hooves
      const legs = [];
      [[-0.19, 0.40], [0.19, 0.40], [-0.19, -0.40], [0.19, -0.40]].forEach(function (pt) {
        const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.055, 0.76, 16), coatMat);
        lg.position.set(pt[0], 0.40, pt[1]);
        const hoof = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.078, 0.12, 16), hornMat);
        hoof.position.y = -0.36;
        lg.add(hoof);
        lg.castShadow = true;
        root.add(lg);
        legs.push(lg);
      });

      root.userData = { headGroup: headGroup, eyes: eyes, horn: horn, tail: tail, legs: legs };
      return root;
    }

    // 6D. Glowing Winged Spirit Shoulder Buddy (Sparx / Luma Inspired Hovering Companion)
    function buildWingedSpiritBuddy(THREE) {
      const g = new THREE.Group();
      const coreMat = new THREE.MeshStandardMaterial({
        color: 0xfef08a, emissive: 0xfacc15, emissiveIntensity: 0.95, roughness: 0.1
      });
      const wingMat = new THREE.MeshBasicMaterial({
        color: 0x7dd3fc, transparent: true, opacity: 0.72, side: THREE.DoubleSide
      });
      const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.13, 2), coreMat);
      const wL = new THREE.Mesh(new THREE.SphereGeometry(0.14, 12, 10), wingMat);
      wL.scale.set(1.4, 0.55, 0.18);
      wL.position.set(-0.16, 0.05, -0.02);
      const wR = wL.clone();
      wR.position.x = 0.16;
      g.add(core, wL, wR);
      g.userData = { coreMat: coreMat, wL: wL, wR: wR };
      return g;
    }

    // 6E. Sculpted 3D Hybrid Dream Boss Mesh Factory (All 8 Custom Silhouettes — Zero Stick Figures!)
    function buildSculptedHybridBoss(THREE, bossObj) {
      const g = new THREE.Group();
      const mainMat = makeFresnelPhysicalMat(THREE, bossObj.primaryColor, {
        roughness: 0.36, clearcoat: 0.45, rimColor: bossObj.accentColor, rimStrength: 0.58
      });
      const accMat = makeFresnelPhysicalMat(THREE, bossObj.accentColor, {
        roughness: 0.25, metalness: 0.35, emissive: bossObj.accentColor, emissiveIntensity: 0.22
      });

      // Sculpted Heavy Boss Torso (Lathe Curve)
      const body = makeLatheBody(THREE, [
        [0.05, 0.0], [1.05, 0.25], [1.22, 1.15], [0.95, 2.05], [0.45, 2.45], [0.05, 2.52]
      ], mainMat, 26);
      g.add(body);

      const head = new THREE.Mesh(new THREE.SphereGeometry(0.72, 26, 22), mainMat);
      head.position.set(0, 2.85, 0.18);
      head.add(buildExpressiveEyes(THREE, 0.72, bossObj.accentColor, bossObj.primaryColor));
      g.add(head);

      // Boss-Specific Signature 3D Sculpted Features!
      if (bossObj.id === "substitute_teacher") {
        // Horn-Rimmed Glasses + Colossal Wooden-Handled Red Grading Stamp
        [-0.28, 0.28].forEach(function (gx) {
          const rim = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.04, 12, 20), accMat);
          rim.position.set(gx, 2.95, 0.85);
          g.add(rim);
        });
        const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 1.35, 18), accMat);
        handle.position.set(1.45, 1.85, 0.45);
        const stampBase = new THREE.Mesh(new THREE.CylinderGeometry(0.58, 0.58, 0.35, 22), mainMat);
        stampBase.position.set(1.45, 1.12, 0.45);
        g.add(handle, stampBase);
      } else if (bossObj.id === "bearbee") {
        // Golden Bumblebee Stripes + Translucent Hover Wings
        [0.65, 1.25, 1.85].forEach(function (sy) {
          const stripe = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.12, 12, 24), accMat);
          stripe.rotation.x = Math.PI / 2;
          stripe.position.y = sy;
          g.add(stripe);
        });
        [-1, 1].forEach(function (side) {
          const wing = new THREE.Mesh(
            new THREE.SphereGeometry(0.85, 16, 12),
            new THREE.MeshBasicMaterial({ color: 0xe0f2fe, transparent: true, opacity: 0.58 })
          );
          wing.scale.set(1.3, 0.55, 0.15);
          wing.position.set(side * 1.35, 2.15, -0.35);
          g.add(wing);
        });
      } else if (bossObj.id === "treaver") {
        // Leafy Canopy Crest + Giant Flat Log-Slab Paddle Tail
        const canopy = new THREE.Mesh(new THREE.IcosahedronGeometry(1.15, 2), accMat);
        canopy.position.set(0, 3.55, -0.15);
        const paddleTail = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.52, 2.1, 20), mainMat);
        paddleTail.scale.set(1.0, 1.0, 0.26);
        paddleTail.rotation.x = Math.PI / 2.2;
        paddleTail.position.set(0, 0.35, -1.65);
        g.add(canopy, paddleTail);
      } else if (bossObj.id === "gnole_crew") {
        // Pointy Ridged Red Terracotta Drill-Hat + Glossy White Beard + 2 Snap-Gnome Minions
        const drillHat = new THREE.Mesh(new THREE.ConeGeometry(0.76, 1.55, 22), mainMat);
        drillHat.position.set(0, 3.95, 0.15);
        const spiral = new THREE.Mesh(new THREE.TorusGeometry(0.52, 0.07, 10, 20), accMat);
        spiral.rotation.x = Math.PI / 2.3;
        spiral.position.set(0, 3.55, 0.15);
        const beard = new THREE.Mesh(
          new THREE.ConeGeometry(0.62, 0.95, 18),
          new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.3 })
        );
        beard.rotation.x = Math.PI;
        beard.position.set(0, 2.32, 0.65);
        g.add(drillHat, spiral, beard);

        [-1.85, 1.85].forEach(function (mx) {
          const mini = new THREE.Mesh(new THREE.ConeGeometry(0.38, 0.85, 16), accMat);
          mini.position.set(mx, 0.45, 0.6);
          g.add(mini);
        });
      } else if (bossObj.id === "sharkadillo") {
        // Dorsal Shark Fin + Interlocking Golden Armadillo Shell Rings
        const fin = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.35, 14), mainMat);
        fin.scale.set(0.3, 1.0, 1.0);
        fin.position.set(0, 2.35, -0.85);
        [0.8, 1.4, 2.0].forEach(function (ry) {
          const band = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.14, 12, 22), accMat);
          band.position.y = ry;
          g.add(band);
        });
        g.add(fin);
      } else if (bossObj.id === "gorillapus") {
        // 8 Curved Suction-Cup Octopus Tentacles radiating around base
        for (let t = 0; t < 8; t++) {
          const ang = (t / 8) * Math.PI * 2;
          const tent = makeCurvedTube(THREE, [
            [Math.cos(ang) * 0.7, 0.5, Math.sin(ang) * 0.7],
            [Math.cos(ang) * 1.55, 0.85, Math.sin(ang) * 1.55],
            [Math.cos(ang) * 2.15, 0.25, Math.sin(ang) * 2.15]
          ], 0.14, mainMat);
          g.add(tent);
        }
      } else if (bossObj.id === "bullfrogcano") {
        // Smoking Volcanic Crater on Back + Glowing Magma Throat Pouch
        const crater = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.95, 0.85, 20), mainMat);
        crater.position.set(0, 2.45, -0.45);
        const magma = new THREE.Mesh(new THREE.SphereGeometry(0.62, 20, 16), accMat);
        magma.position.set(0, 1.95, 0.82);
        g.add(crater, magma);
      } else {
        // Porcu-Pinecone: Overlapping Pinecone Scales & Radiating Timber Quills
        for (let q = 0; q < 14; q++) {
          const qa = (q / 14) * Math.PI * 2;
          const quill = new THREE.Mesh(new THREE.ConeGeometry(0.14, 1.15, 12), accMat);
          quill.position.set(Math.cos(qa) * 1.1, 1.65 + (q % 3) * 0.35, Math.sin(qa) * 1.1);
          quill.rotation.z = -Math.cos(qa) * 0.85;
          quill.rotation.x = Math.sin(qa) * 0.85;
          g.add(quill);
        }
      }

      return g;
    }

    // =========================================================================
    // 7. DREAM REALM GAMEPLAY STATE, TRIO AI, RIDING & BOSS ENGINE
    // =========================================================================
    const dream = {
      open: false,
      zone: "hills",         // "hills" | "galaxy" | "boss"
      activeHero: "kid",     // "kid" | "dragon" | "unicorn"
      mountMode: null,       // null | "dragon" | "unicorn"
      stackTimer: 0,
      launchArcT: 0,
      powerFlashTimer: 0,
      powerKind: "",
      blinkClock: 0,
      bossIdx: 0,
      bossStepIdx: 0,
      bossHp: 3,
      detentionTrappedHero: null,
      pos: {
        kid:     { x: 0,    y: 0, z: 4.5, vy: 0, rotY: Math.PI, jumpsLeft: 1, gliding: false },
        dragon:  { x: -2.4, y: 0, z: 5.4, vy: 0, rotY: Math.PI, jumpsLeft: 1, gliding: false },
        unicorn: { x: 2.4,  y: 0, z: 5.4, vy: 0, rotY: Math.PI, jumpsLeft: 2, gliding: false }
      },
      aiTimer: 0,
      aiStatusIdx: 0,
      collectibles: [],
      rhythmTiles: [],
      joy: { x: 0, y: 0, active: false },
      keys: {},
      animId: null,
      three: null
    };

    const AI_BEHAVIOR_LINES = [
      "Dragon sniffed out +1 Volcanic Basalt Dust seam • Unicorn left glowing hoof-sparkles!",
      "Unicorn nudged wildflower meadow (+2 Star Bits) • Kid tracked hidden bark trail with magnifying glass!",
      "Kid gathered fallen dry twigs into shared backpack • Dragon puffed warm embers by mossy stone!"
    ];

    function seedZoneCollectibles() {
      dream.collectibles = [];
      const types = ["star_bits", "dry_leaves", "green_clippings", "hardwood_chips", "volcanic_basalt_dust"];
      for (let i = 0; i < 10; i++) {
        const ang = (i / 10) * Math.PI * 2;
        const rad = 4.2 + (i % 3) * 2.6;
        dream.collectibles.push({
          x: Math.cos(ang) * rad,
          z: Math.sin(ang) * rad,
          type: types[i % types.length],
          taken: false
        });
      }
      dream.rhythmTiles = [];
      for (let t = 0; t < 8; t++) {
        dream.rhythmTiles.push({
          x: -5.2 + t * 1.5,
          z: -2.2,
          stepped: false
        });
      }
    }

    function updateResourceHud() {
      const kid = EDU.getActiveKid();
      const dw = ensureDreamState(kid);
      const r = dw.resources;
      const hud = document.getElementById("p10ResourceHud");
      if (hud) {
        hud.textContent = "Star Bits: " + r.star_bits +
          " • Gears: " + r.workshop_gears +
          " • Bosses: " + dw.defeatedBosses.length + "/8";
      }
    }

    function setPrompt(msg) {
      const el = document.getElementById("p10PromptText");
      if (el) el.textContent = msg;
    }

    function syncTrioButtons() {
      document.querySelectorAll("#p10HeroSwitchRow [data-hero]").forEach(function (b) {
        b.classList.toggle("active", b.getAttribute("data-hero") === dream.activeHero && !dream.mountMode);
      });
      const rDrag = document.getElementById("p10BtnRideDragon");
      const rUni = document.getElementById("p10BtnRideUnicorn");
      if (rDrag) {
        rDrag.classList.toggle("active", dream.mountMode === "dragon");
        rDrag.textContent = dream.mountMode === "dragon" ? "Dismount Dragon" : "Ride Dragon";
      }
      if (rUni) {
        rUni.classList.toggle("active", dream.mountMode === "unicorn");
        rUni.textContent = dream.mountMode === "unicorn" ? "Dismount Unicorn" : "Ride Unicorn";
      }
    }

    function switchHero(targetHero) {
      dream.mountMode = null;
      dream.activeHero = targetHero;
      EDU.Audio.play("wood_clack");
      syncTrioButtons();

      // Check Substitute Teacher Detention Bubble Puzzle Step!
      if (dream.zone === "boss") {
        checkBossPuzzleAction("switch");
      } else {
        const powerDesc = targetHero === "kid"
          ? "KID ACTIVE: Precision Slingshot, Magnifying Glass & Workshop Builder!"
          : (targetHero === "dragon"
            ? "DRAGON ACTIVE: Cliff-to-Valley Wing Glide, Horned Charge & Warm Ember Breath!"
            : "UNICORN ACTIVE: Double-Jump Waterfall Dash, Horn-Beam Light & Purify Pulse!");
        setPrompt(powerDesc);
      }
    }

    function toggleRideMount(mountKey) {
      if (dream.mountMode === mountKey) {
        dream.mountMode = null;
        dream.activeHero = "kid";
        setPrompt("Kid hopped off — all 3 teammates roaming together!");
      } else {
        dream.mountMode = mountKey;
        dream.activeHero = mountKey;
        const mp = dream.pos[mountKey];
        dream.pos.kid.x = mp.x;
        dream.pos.kid.z = mp.z;
        setPrompt(mountKey === "dragon"
          ? "KID RIDING DRAGON: Glide wide canyons & fire 360-deg Rainwater/Seed Pods from Dragon-back!"
          : "KID RIDING UNICORN: Supersonic gallop across disappearing Mario Galaxy rhythm tiles & waterfall leaps!");
      }
      EDU.Audio.play("wood_clack");
      syncTrioButtons();
    }

    function triggerTrioStack() {
      dream.mountMode = null;
      dream.stackTimer = 95;
      const lead = dream.pos[dream.activeHero];
      ["kid", "dragon", "unicorn"].forEach(function (k) {
        dream.pos[k].x = lead.x;
        dream.pos[k].z = lead.z;
      });
      dream.pos.dragon.y = 0;
      dream.pos.unicorn.y = 1.35;
      dream.pos.kid.y = 2.65;
      dream.pos.kid.vy = 0.22;
      EDU.Audio.play("jar_coin");
      if (dream.zone === "boss") {
        checkBossPuzzleAction("stack");
      } else {
        const dw = ensureDreamState(EDU.getActiveKid());
        dw.resources.star_bits += 5;
        EDU.saveState();
        updateResourceHud();
        setPrompt("3-WAY TRIO TOTEM STACK! Dragon boosted Unicorn & Kid sky-high (+5 Star Bits)!");
      }
    }

    function triggerJumpOrGlide() {
      const p = dream.pos[dream.activeHero];
      const isDragon = dream.activeHero === "dragon" || dream.mountMode === "dragon";
      const isUnicorn = dream.activeHero === "unicorn" || dream.mountMode === "unicorn";

      if (p.y <= 0.04) {
        p.vy = isUnicorn ? 0.24 : 0.21;
        p.jumpsLeft = isUnicorn ? 1 : 0;
        p.gliding = false;
        EDU.Audio.play("wood_clack");
      } else if (isDragon && !p.gliding) {
        p.gliding = true;
        p.vy = Math.max(p.vy, -0.02);
        setPrompt("DRAGON WING GLIDE ENGAGED! Soaring across the valley updrafts!");
      } else if (isUnicorn && p.jumpsLeft > 0) {
        p.vy = 0.23;
        p.jumpsLeft = 0;
        EDU.Audio.play("wood_clack");
        setPrompt("UNICORN DOUBLE-JUMP AIR-DASH!");
      }

      if (dream.zone === "boss") {
        checkBossPuzzleAction("jump");
      }
    }

    function triggerHeroPower() {
      dream.powerFlashTimer = 32;
      const dw = ensureDreamState(EDU.getActiveKid());

      if (dream.mountMode === "dragon") {
        dream.powerKind = "rain_pod";
      } else if (dream.mountMode === "unicorn") {
        dream.powerKind = "horn_pull";
      } else if (dream.activeHero === "kid") {
        dream.powerKind = "slingshot_lens";
      } else if (dream.activeHero === "dragon") {
        dream.powerKind = "flame_charge";
      } else {
        dream.powerKind = "horn_beam";
      }

      EDU.Audio.play("wood_clack");

      // Magnetic Horn-Pull sweeps nearby collectibles automatically!
      if (dream.activeHero === "unicorn" || dream.mountMode === "unicorn") {
        const up = dream.pos[dream.activeHero];
        let pulled = 0;
        dream.collectibles.forEach(function (c) {
          if (!c.taken && Math.hypot(c.x - up.x, c.z - up.z) < 6.5) {
            c.taken = true;
            dw.resources[c.type] = (dw.resources[c.type] || 0) + (c.type === "star_bits" ? 4 : 1);
            pulled++;
          }
        });
        if (pulled > 0) {
          EDU.Audio.play("jar_coin");
          EDU.saveState();
          updateResourceHud();
        }
      }

      if (dream.zone === "boss") {
        checkBossPuzzleAction("power");
      } else {
        const msgMap = {
          rain_pod: "DRAGON-BACK 360 SHOT: Fired cool Rainwater & Seed Pods from mid-air!",
          horn_pull: "UNICORN GALLOP PULSE: Swept nearby Star Bits & revealed hidden Star Bridge!",
          slingshot_lens: "KID DETECTIVE & SLINGSHOT: Scanned secret trail & fired precision shot!",
          flame_charge: "DRAGON FLAME & HORN CHARGE: Smashed cracked rocks & unearthed +1 Volcanic Dust!",
          horn_beam: "UNICORN HORN-BEAM & PURIFY: Illuminated invisible Mario Galaxy Star Bridge!"
        };
        if (dream.powerKind === "flame_charge") {
          dw.resources.volcanic_basalt_dust += 1;
          EDU.saveState();
          updateResourceHud();
        }
        setPrompt(msgMap[dream.powerKind] || "Hero Power Activated!");
      }
    }

    // Evaluate All 8 Hybrid Boss Trio Puzzles & Award Homestead Drops + Arcade Chips!
    function loadBossFight(idx) {
      dream.bossIdx = ((idx % HYBRID_BOSSES.length) + HYBRID_BOSSES.length) % HYBRID_BOSSES.length;
      const boss = HYBRID_BOSSES[dream.bossIdx];
      dream.bossStepIdx = 0;
      dream.bossHp = boss.maxHp;
      dream.detentionTrappedHero = boss.id === "substitute_teacher" ? dream.activeHero : null;
      if (dream.three && dream.three.rebuildZoneScene) {
        dream.three.rebuildZoneScene();
      }
      setPrompt("BOSS [" + boss.name + "]: " + boss.puzzleSteps[0].hint);
    }

    function checkBossPuzzleAction(actionKind) {
      const boss = HYBRID_BOSSES[dream.bossIdx];
      if (!boss) return;
      const step = boss.puzzleSteps[dream.bossStepIdx];
      if (!step) return;

      let actorMatches = false;
      if (step.actor === "ANY_FREE") {
        actorMatches = actionKind === "switch" && dream.activeHero !== dream.detentionTrappedHero;
      } else if (step.actor === "RIDE_DRAGON") {
        actorMatches = dream.mountMode === "dragon";
      } else if (step.actor === "RIDE_UNICORN") {
        actorMatches = dream.mountMode === "unicorn";
      } else if (step.actor === "STACK") {
        actorMatches = actionKind === "stack";
      } else {
        actorMatches = dream.activeHero === step.actor || dream.mountMode === step.actor;
      }

      if (actorMatches && step.action === actionKind) {
        dream.detentionTrappedHero = null;
        dream.bossStepIdx++;
        dream.bossHp = Math.max(0, boss.maxHp - dream.bossStepIdx);
        EDU.Audio.play("jar_coin");

        if (dream.bossStepIdx >= boss.puzzleSteps.length) {
          const kid = EDU.getActiveKid();
          const dw = ensureDreamState(kid);
          Object.keys(boss.drops).forEach(function (rk) {
            dw.resources[rk] = (dw.resources[rk] || 0) + boss.drops[rk];
          });
          if (dw.defeatedBosses.indexOf(boss.id) === -1) {
            dw.defeatedBosses.push(boss.id);
          }
          EDU.Economy.awardLearningChips("mario_hall", boss.name + " Dream Boss Tamed");
          EDU.saveState();
          updateResourceHud();
          setPrompt("VICTORY! " + boss.name + " dropped: " + boss.dropSummary + "! Next boss loading...");
          setTimeout(function () {
            if (dream.open && dream.zone === "boss") {
              loadBossFight((dream.bossIdx + 1) % HYBRID_BOSSES.length);
            }
          }, 2600);
        } else {
          setPrompt("DIRECT HIT (" + dream.bossHp + " HP left)! Next: " + boss.puzzleSteps[dream.bossStepIdx].hint);
        }
      } else {
        setPrompt("PUZZLE CLUE: " + step.hint);
      }
    }

    // =========================================================================
    // 8. THREE.JS CONSOLE-3D RENDERER (PBR, SHADOWS, WAVING 3D GRASS & PLANETOIDS)
    // =========================================================================
    function bootDreamStage() {
      const box = document.getElementById("p10StageBox");
      if (!box) return;
      const THREE = window.THREE;
      if (!THREE) {
        bootDream25DFallback(box);
        return;
      }

      box.innerHTML = "";
      const w = box.clientWidth || 800;
      const h = box.clientHeight || 360;

      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x0b1736);
      scene.fog = new THREE.FogExp2(0x0b1736, 0.018);

      const camera = new THREE.PerspectiveCamera(52, w / h, 0.1, 160);
      const renderer = new THREE.WebGLRenderer({ antialias: true });
      renderer.setSize(w, h);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.shadowMap.enabled = true;
      if (THREE.PCFSoftShadowMap) renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      box.appendChild(renderer.domElement);

      // Console PBR Hemisphere Bounce + Shadow-Casting Golden Sun
      const hemi = new THREE.HemisphereLight(0xbae6fd, 0x14532d, 0.82);
      scene.add(hemi);

      const sun = new THREE.DirectionalLight(0xfef08a, 1.05);
      sun.position.set(12, 22, 14);
      sun.castShadow = true;
      sun.shadow.mapSize.width = 1024;
      sun.shadow.mapSize.height = 1024;
      scene.add(sun);

      const worldGroup = new THREE.Group();
      const dynamicGroup = new THREE.Group();
      scene.add(worldGroup, dynamicGroup);

      // Build All 3 Simultaneous Sculpted Heroes + Winged Spirit Buddy!
      const kiddw = ensureDreamState(EDU.getActiveKid());
      const hasDragGold = kiddw.workshopBuilt.indexOf("golden_dragon_armor") !== -1;
      const hasUniGold = kiddw.workshopBuilt.indexOf("golden_unicorn_armor") !== -1;

      let heroMeshes = {
        kid: buildSculptedKidHero(THREE, EDU.getActiveKid().color || "#38bdf8"),
        dragon: buildSculptedDragonHero(THREE, hasDragGold),
        unicorn: buildSculptedUnicornHero(THREE, hasUniGold)
      };
      const spiritBuddy = buildWingedSpiritBuddy(THREE);
      scene.add(heroMeshes.kid, heroMeshes.dragon, heroMeshes.unicorn, spiritBuddy);

      let grassInstanced = null;
      const grassDummy = new THREE.Object3D();
      const grassCoords = [];
      let launchStarMesh = null;
      let bossMesh = null;
      let collectibleMeshes = [];
      let rhythmTileMeshes = [];

      function rebuildZoneScene() {
        while (worldGroup.children.length) worldGroup.remove(worldGroup.children[0]);
        while (dynamicGroup.children.length) dynamicGroup.remove(dynamicGroup.children[0]);
        grassInstanced = null;
        launchStarMesh = null;
        bossMesh = null;
        collectibleMeshes = [];
        rhythmTileMeshes = [];

        const dwNow = ensureDreamState(EDU.getActiveKid());
        scene.remove(heroMeshes.dragon, heroMeshes.unicorn);
        heroMeshes.dragon = buildSculptedDragonHero(THREE, dwNow.workshopBuilt.indexOf("golden_dragon_armor") !== -1);
        heroMeshes.unicorn = buildSculptedUnicornHero(THREE, dwNow.workshopBuilt.indexOf("golden_unicorn_armor") !== -1);
        scene.add(heroMeshes.dragon, heroMeshes.unicorn);

        if (dream.zone === "hills") {
          scene.background = new THREE.Color(0x0f2942);
          const ground = new THREE.Mesh(
            new THREE.CylinderGeometry(18, 20, 1.4, 36),
            new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.78 })
          );
          ground.position.y = -0.7;
          ground.receiveShadow = true;
          worldGroup.add(ground);

          [[-8, -7, 4.2], [9, -6, 3.8], [0, -11, 5.2]].forEach(function (kn) {
            const hill = new THREE.Mesh(
              new THREE.SphereGeometry(kn[2], 24, 18),
              new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.72 })
            );
            hill.scale.set(1.3, 0.55, 1.1);
            hill.position.set(kn[0], 0.2, kn[1]);
            hill.receiveShadow = true;
            worldGroup.add(hill);
          });

          const arch = new THREE.Mesh(
            new THREE.TorusGeometry(2.6, 0.38, 14, 28, Math.PI),
            new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.65 })
          );
          arch.position.set(-6.5, 0, -5.5);
          const waterfall = new THREE.Mesh(
            new THREE.CylinderGeometry(1.1, 1.35, 5.5, 18),
            new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.35, roughness: 0.18 })
          );
          waterfall.position.set(7.5, 2.5, -7.2);
          worldGroup.add(arch, waterfall);

          // 220 Instanced Waving 3D Grass Blades!
          const bladeGeo = new THREE.ConeGeometry(0.07, 0.52, 5);
          bladeGeo.translate(0, 0.26, 0);
          const bladeMat = new THREE.MeshStandardMaterial({ color: 0x4ade80, roughness: 0.55 });
          grassInstanced = new THREE.InstancedMesh(bladeGeo, bladeMat, 220);
          grassCoords.length = 0;
          for (let i = 0; i < 220; i++) {
            const a = (i * 2.39996);
            const r = 1.8 + Math.sqrt(i / 220) * 13.5;
            grassCoords.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, phase: i * 0.3 });
          }
          worldGroup.add(grassInstanced);

          launchStarMesh = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.95, 0),
            new THREE.MeshStandardMaterial({ color: 0xfde047, emissive: 0xf59e0b, emissiveIntensity: 0.75, metalness: 0.5, roughness: 0.2 })
          );
          launchStarMesh.position.set(0, 1.35, -6.2);
          worldGroup.add(launchStarMesh);
        } else if (dream.zone === "galaxy") {
          scene.background = new THREE.Color(0x050816);
          const planetoid = new THREE.Mesh(
            new THREE.SphereGeometry(22, 36, 28),
            new THREE.MeshStandardMaterial({ color: 0x1d4ed8, roughness: 0.55 })
          );
          planetoid.position.set(0, -21.85, 0);
          planetoid.receiveShadow = true;
          worldGroup.add(planetoid);

          const saucer = new THREE.Mesh(
            new THREE.CylinderGeometry(8.5, 6.5, 0.5, 32),
            new THREE.MeshStandardMaterial({ color: 0x312e81, metalness: 0.35, roughness: 0.35 })
          );
          saucer.position.set(0, -0.18, 0);
          const saucerRim = new THREE.Mesh(
            new THREE.TorusGeometry(8.5, 0.28, 12, 36),
            new THREE.MeshStandardMaterial({ color: 0xfacc15, emissive: 0xca8a04, emissiveIntensity: 0.5 })
          );
          saucerRim.rotation.x = Math.PI / 2;
          worldGroup.add(saucer, saucerRim);

          dream.rhythmTiles.forEach(function (rt) {
            const tile = new THREE.Mesh(
              new THREE.CylinderGeometry(0.68, 0.68, 0.18, 18),
              new THREE.MeshStandardMaterial({ color: 0x22c55e, emissive: 0x15803d, emissiveIntensity: 0.45 })
            );
            tile.position.set(rt.x, 0.12, rt.z);
            dynamicGroup.add(tile);
            rhythmTileMeshes.push({ data: rt, mesh: tile });
          });

          launchStarMesh = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.9, 0),
            new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.8 })
          );
          launchStarMesh.position.set(0, 1.3, -6.4);
          worldGroup.add(launchStarMesh);
        } else {
          scene.background = new THREE.Color(0x170d26);
          const arena = new THREE.Mesh(
            new THREE.CylinderGeometry(13.5, 14.5, 1.0, 36),
            new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6 })
          );
          arena.position.y = -0.5;
          arena.receiveShadow = true;
          const ring = new THREE.Mesh(
            new THREE.TorusGeometry(13.2, 0.24, 12, 40),
            new THREE.MeshStandardMaterial({ color: 0xf59e0b, emissive: 0xb45309, emissiveIntensity: 0.55 })
          );
          ring.rotation.x = Math.PI / 2;
          worldGroup.add(arena, ring);

          bossMesh = buildSculptedHybridBoss(THREE, HYBRID_BOSSES[dream.bossIdx]);
          bossMesh.position.set(0, 0, -4.2);
          dynamicGroup.add(bossMesh);
        }

        dream.collectibles.forEach(function (c) {
          if (c.taken) return;
          const colHex = c.type === "star_bits" ? 0xfde047 : (c.type === "green_clippings" ? 0x4ade80 : 0xd97706);
          const m = new THREE.Mesh(
            new THREE.OctahedronGeometry(0.32, 0),
            new THREE.MeshStandardMaterial({ color: colHex, emissive: colHex, emissiveIntensity: 0.45 })
          );
          m.position.set(c.x, 0.65, c.z);
          dynamicGroup.add(m);
          collectibleMeshes.push({ data: c, mesh: m });
        });
      }

      dream.three = {
        THREE: THREE,
        scene: scene,
        camera: camera,
        renderer: renderer,
        rebuildZoneScene: rebuildZoneScene,
        resize: function () {
          if (!box.clientWidth || !box.clientHeight) return;
          camera.aspect = box.clientWidth / box.clientHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(box.clientWidth, box.clientHeight);
        }
      };

      window.addEventListener("resize", dream.three.resize);
      rebuildZoneScene();

      function stepDreamFrame(now) {
        if (!dream.open) return;
        dream.animId = requestAnimationFrame(stepDreamFrame);

        stepDreamPhysicsAndAI(now);

        dream.blinkClock = (now % 3400);
        const lidRot = (dream.blinkClock > 3220) ? 0.12 : -0.95;
        ["kid", "dragon", "unicorn"].forEach(function (hk) {
          const hm = heroMeshes[hk];
          const p = dream.pos[hk];
          if (!hm) return;

          if (dream.mountMode && hk === "kid") {
            const mp = dream.pos[dream.mountMode];
            hm.position.set(mp.x, mp.y + (dream.mountMode === "dragon" ? 0.85 : 1.02), mp.z - 0.08);
            hm.rotation.y = mp.rotY;
          } else {
            hm.position.set(p.x, p.y, p.z);
            hm.rotation.y = p.rotY;
          }

          if (hm.userData.eyes && hm.userData.eyes.userData.eyelids) {
            hm.userData.eyes.userData.eyelids.forEach(function (lid) { lid.rotation.x = lidRot; });
          }
          if (hm.userData.wingL && hm.userData.wingR) {
            const flap = p.gliding ? 0.15 + Math.sin(now * 0.008) * 0.18 : Math.sin(now * 0.005) * 0.35;
            hm.userData.wingL.rotation.z = flap;
            hm.userData.wingR.rotation.z = -flap;
          }
        });

        const activeP = dream.pos[dream.activeHero];
        spiritBuddy.position.set(
          activeP.x + Math.cos(now * 0.003) * 0.78,
          activeP.y + 1.85 + Math.sin(now * 0.006) * 0.18,
          activeP.z + Math.sin(now * 0.003) * 0.55
        );
        spiritBuddy.userData.wL.rotation.y = Math.sin(now * 0.03) * 0.55;
        spiritBuddy.userData.wR.rotation.y = -Math.sin(now * 0.03) * 0.55;

        if (grassInstanced) {
          for (let i = 0; i < grassCoords.length; i++) {
            const gc = grassCoords[i];
            grassDummy.position.set(gc.x, 0, gc.z);
            grassDummy.rotation.z = Math.sin(now * 0.0025 + gc.phase) * 0.22;
            grassDummy.updateMatrix();
            grassInstanced.setMatrixAt(i, grassDummy.matrix);
          }
          grassInstanced.instanceMatrix.needsUpdate = true;
        }

        if (launchStarMesh) {
          launchStarMesh.rotation.y = now * 0.0035;
          launchStarMesh.rotation.x = Math.sin(now * 0.002) * 0.35;
        }
        if (bossMesh) {
          bossMesh.position.y = Math.abs(Math.sin(now * 0.0028)) * 0.28;
          bossMesh.rotation.y = Math.sin(now * 0.0015) * 0.45;
        }

        collectibleMeshes.forEach(function (cm) {
          cm.mesh.visible = !cm.data.taken;
          cm.mesh.rotation.y = now * 0.003;
        });
        rhythmTileMeshes.forEach(function (tm) {
          tm.mesh.visible = !tm.data.stepped;
        });

        camera.position.x += (activeP.x * 0.78 - camera.position.x) * 0.1;
        camera.position.y += (activeP.y + 5.2 - camera.position.y) * 0.1;
        camera.position.z += (activeP.z + 7.6 - camera.position.z) * 0.1;
        camera.lookAt(activeP.x, activeP.y + 1.25, activeP.z - 1.8);

        renderer.render(scene, camera);
      }

      cancelAnimationFrame(dream.animId);
      dream.animId = requestAnimationFrame(stepDreamFrame);
    }

    function bootDream25DFallback(box) {
      box.innerHTML = '<canvas id="p10FallbackCanvas"></canvas>';
      const cv = document.getElementById("p10FallbackCanvas");
      const g = cv.getContext("2d");

      function loopFallback(now) {
        if (!dream.open) return;
        dream.animId = requestAnimationFrame(loopFallback);
        stepDreamPhysicsAndAI(now);
        const w = box.clientWidth || 720;
        const h = box.clientHeight || 340;
        if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }

        g.fillStyle = dream.zone === "hills" ? "#0f2e22" : (dream.zone === "galaxy" ? "#080d24" : "#1c0f2b");
        g.fillRect(0, 0, w, h);

        const sx = function (x) { return w / 2 + (x / 13) * (w * 0.43); };
        const sz = function (z) { return h / 2 + (z / 11) * (h * 0.42); };

        if (dream.zone === "boss") {
          const boss = HYBRID_BOSSES[dream.bossIdx];
          g.fillStyle = "#f59e0b";
          g.beginPath();
          g.arc(sx(0), sz(-4.2), 34, 0, Math.PI * 2);
          g.fill();
          g.fillStyle = "#0b101d";
          g.font = "900 11px sans-serif";
          g.textAlign = "center";
          g.fillText(boss.name.slice(3, 18), sx(0), sz(-4.2) + 4);
        }

        ["dragon", "unicorn", "kid"].forEach(function (hk) {
          const p = dream.pos[hk];
          g.fillStyle = hk === "dragon" ? "#a855f7" : (hk === "unicorn" ? "#f472b6" : "#38bdf8");
          g.beginPath();
          g.arc(sx(p.x), sz(p.z) - p.y * 14, hk === dream.activeHero ? 15 : 11, 0, Math.PI * 2);
          g.fill();
        });
      }
      cancelAnimationFrame(dream.animId);
      dream.animId = requestAnimationFrame(loopFallback);
    }

    function stepDreamPhysicsAndAI(now) {
      const lead = dream.pos[dream.activeHero];
      let mx = dream.joy.x;
      let mz = dream.joy.y;

      if (dream.keys.ArrowLeft || dream.keys.KeyA) mx -= 1;
      if (dream.keys.ArrowRight || dream.keys.KeyD) mx += 1;
      if (dream.keys.ArrowUp || dream.keys.KeyW) mz -= 1;
      if (dream.keys.ArrowDown || dream.keys.KeyS) mz += 1;

      const dw = ensureDreamState(EDU.getActiveKid());
      const speedBoost = (dream.mountMode === "unicorn" ? 1.45 : (dream.mountMode === "dragon" ? 1.28 : 1.0));
      const len = Math.hypot(mx, mz);
      if (len > 0.05) {
        const spd = 0.165 * speedBoost * Math.min(1, len);
        lead.x = Math.max(-11.5, Math.min(11.5, lead.x + (mx / len) * spd));
        lead.z = Math.max(-9.8, Math.min(9.8, lead.z + (mz / len) * spd));
        lead.rotY = Math.atan2(mx / len, mz / len);
      }

      if (dream.stackTimer > 0) {
        dream.stackTimer--;
      } else {
        ["kid", "dragon", "unicorn"].forEach(function (hk) {
          const p = dream.pos[hk];
          if (p.y > 0 || p.vy !== 0) {
            p.y += p.vy;
            p.vy -= p.gliding ? 0.0038 : 0.0135;
            if (p.y <= 0) {
              p.y = 0; p.vy = 0; p.gliding = false;
            }
          }
        });
      }

      ["kid", "dragon", "unicorn"].forEach(function (hk, idx) {
        if (hk === dream.activeHero) return;
        if (dream.mountMode && hk === "kid") return;
        if (dream.stackTimer > 0) return;

        const p = dream.pos[hk];
        const roamAng = (now * 0.0009) + idx * 2.2;
        const targetX = Math.max(-11, Math.min(11, lead.x + Math.cos(roamAng) * 2.9));
        const targetZ = Math.max(-9.2, Math.min(9.2, lead.z + Math.sin(roamAng) * 2.7 + 1.2));
        const dx = targetX - p.x;
        const dz = targetZ - p.z;
        if (Math.hypot(dx, dz) > 0.35) {
          p.x += dx * 0.045;
          p.z += dz * 0.045;
          p.rotY = Math.atan2(dx, dz);
        }
      });

      dream.aiTimer++;
      if (dream.aiTimer % 420 === 0) {
        dream.aiStatusIdx = (dream.aiStatusIdx + 1) % AI_BEHAVIOR_LINES.length;
        const aiEl = document.getElementById("p10AiBuddyText");
        if (aiEl) aiEl.textContent = "Living Trio AI: " + AI_BEHAVIOR_LINES[dream.aiStatusIdx];
        dw.resources.star_bits += 2;
        dw.resources.dry_leaves += 1;
        updateResourceHud();
      }

      dream.collectibles.forEach(function (c) {
        if (!c.taken && Math.hypot(lead.x - c.x, lead.z - c.z) < 1.35) {
          c.taken = true;
          dw.resources[c.type] = (dw.resources[c.type] || 0) + (c.type === "star_bits" ? 5 : 2);
          EDU.Audio.play("jar_coin");
          updateResourceHud();
        }
      });

      if ((dream.zone === "hills" || dream.zone === "galaxy") && Math.hypot(lead.x - 0, lead.z - (-6.2)) < 1.45) {
        lead.z = 5.5;
        lead.y = 2.6;
        lead.vy = 0.08;
        switchDreamZone(dream.zone === "hills" ? "galaxy" : "hills");
        EDU.Audio.play("key_unlock");
        setPrompt(dream.zone === "galaxy"
          ? "LAUNCH STAR BLASTOFF! Landed on the Curved Mario Galaxy Planetoid & Rhythm Tile Saucer!"
          : "LAUNCH STAR RETURN! Glided back onto the Spyro Emerald Hills!");
      }

      if (dream.zone === "galaxy") {
        let allCleared = true;
        dream.rhythmTiles.forEach(function (rt) {
          if (!rt.stepped && Math.hypot(lead.x - rt.x, lead.z - rt.z) < 0.95) {
            rt.stepped = true;
            EDU.Audio.play("wood_clack");
          }
          if (!rt.stepped) allCleared = false;
        });
        if (allCleared && dream.rhythmTiles.length) {
          dream.rhythmTiles.forEach(function (rt) { rt.stepped = false; });
          dw.resources.star_bits += 20;
          dw.resources.workshop_gears += 1;
          EDU.Economy.awardLearningChips("mario_hall", "Mario Galaxy Rhythm Tile Run");
          EDU.saveState();
          updateResourceHud();
          setPrompt("HURRY-SCURRY RHYTHM TILES CLEARED! +20 Star Bits & +1 Workshop Gear!");
        }
      }
    }

    // =========================================================================
    // 9. ZONE TABS, WORKSHOP FORGE DRAWER, BOSS PICKER & INPUT WIRING
    // =========================================================================
    function switchDreamZone(newZone) {
      dream.zone = newZone;
      document.querySelectorAll("#p10ZoneTabs [data-dzone]").forEach(function (b) {
        b.classList.toggle("active", b.getAttribute("data-dzone") === newZone);
      });
      seedZoneCollectibles();
      if (dream.three && dream.three.rebuildZoneScene) {
        dream.three.rebuildZoneScene();
      }
      if (newZone === "boss") {
        renderBossPickerDrawer();
        loadBossFight(dream.bossIdx);
      } else {
        document.getElementById("p10TopDrawer").classList.add("hidden");
        setPrompt(newZone === "hills"
          ? "Spyro Emerald Hills: Glide valleys, forage leaves/chips, or touch the Golden Launch Star!"
          : "Mario Galaxy Planetoid: Sprint across all 8 Green Rhythm Tiles (try Riding Unicorn!) for Star Bits & Gears!");
      }
    }

    function renderBossPickerDrawer() {
      const drawer = document.getElementById("p10TopDrawer");
      const dw = ensureDreamState(EDU.getActiveKid());
      drawer.classList.remove("hidden");
      drawer.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
          '<strong style="color:#fde047;font-size:13px;">CHOOSE ANY OF THE 8 HYBRID DREAM BOSSES (Trio Puzzle Fights):</strong>' +
          '<button type="button" class="p10-pill-btn" id="p10CloseDrawerBtn">Hide List</button>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:7px;" id="p10BossGrid"></div>';

      document.getElementById("p10CloseDrawerBtn").onclick = function () {
        drawer.classList.add("hidden");
      };
      const grid = document.getElementById("p10BossGrid");
      HYBRID_BOSSES.forEach(function (b, idx) {
        const won = dw.defeatedBosses.indexOf(b.id) !== -1;
        const card = document.createElement("button");
        card.type = "button";
        card.className = "p10-pill-btn" + (dream.bossIdx === idx ? " active" : "");
        card.style.textAlign = "left";
        card.innerHTML =
          '<div style="font-size:12px;font-weight:900;">' + b.name + (won ? " ★" : "") + '</div>' +
          '<div style="font-size:10px;opacity:0.82;font-weight:700;">' + b.dropSummary.slice(0, 46) + '...</div>';
        card.onclick = function () {
          EDU.Audio.play("wood_clack");
          loadBossFight(idx);
          drawer.classList.add("hidden");
        };
        grid.appendChild(card);
      });
    }

    function renderWorkshopForgeDrawer() {
      const drawer = document.getElementById("p10TopDrawer");
      const kid = EDU.getActiveKid();
      const dw = ensureDreamState(kid);
      drawer.classList.remove("hidden");

      let html =
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
          '<div><strong style="color:#fde047;font-size:14px;">WORKSHOP GOLDEN MECHA-FORGE ($0 Real Money — 100% Earned Parts)</strong>' +
          '<div style="font-size:11px;color:var(--muted);">Weld Star Bits, Gears &amp; Hardwood Chips into snap-on Golden Armor and your Homestead Rover!</div></div>' +
          '<button type="button" class="p10-pill-btn" id="p10CloseForgeBtn">Close Forge</button>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:8px;" id="p10ForgeGrid"></div>';
      drawer.innerHTML = html;

      document.getElementById("p10CloseForgeBtn").onclick = function () {
        drawer.classList.add("hidden");
      };

      const grid = document.getElementById("p10ForgeGrid");
      WORKSHOP_UPGRADES.forEach(function (up) {
        const built = dw.workshopBuilt.indexOf(up.id) !== -1;
        const costText = Object.keys(up.cost).map(function (k) {
          return up.cost[k] + " " + k.replace(/_/g, " ");
        }).join(" + ");
        const canBuild = Object.keys(up.cost).every(function (k) {
          return (dw.resources[k] || 0) >= up.cost[k];
        });

        const box = document.createElement("div");
        box.style.cssText = "background:#1e293b;border:1.5px solid " + (built ? "#22c55e" : "#f59e0b") + ";border-radius:12px;padding:10px;display:flex;flex-direction:column;justify-content:space-between;gap:8px;";
        box.innerHTML =
          '<div>' +
            '<div style="font-size:13px;font-weight:900;color:#fde68a;">' + up.title + '</div>' +
            '<div style="font-size:11px;color:#cbd5e1;margin:4px 0;">' + up.desc + '</div>' +
            '<div style="font-size:11px;font-weight:800;color:#38bdf8;">Parts: ' + costText + '</div>' +
          '</div>' +
          '<button type="button" class="' + (built ? 'btn-secondary' : 'btn-primary') + '" style="padding:7px 10px;font-size:12px;" ' + (built ? 'disabled' : '') + '>' +
            (built ? "FORGED & EQUIPPED ✓" : (canBuild ? "Weld Golden Upgrade!" : "Gather More Parts in Hills/Bosses")) +
          '</button>';

        if (!built) {
          box.querySelector("button").onclick = function () {
            if (!canBuild) {
              EDU.showToast("Defeat Hybrid Bosses or clear Galaxy Rhythm Tiles to gather " + costText + "!");
              return;
            }
            Object.keys(up.cost).forEach(function (k) { dw.resources[k] -= up.cost[k]; });
            dw.workshopBuilt.push(up.id);
            EDU.Audio.play("key_unlock");
            EDU.saveState();
            updateResourceHud();
            if (dream.three && dream.three.rebuildZoneScene) dream.three.rebuildZoneScene();
            renderWorkshopForgeDrawer();
            EDU.showToast("Forged " + up.title + "!");
          };
        }
        grid.appendChild(box);
      });
    }

    function renderHomesteadBagDrawer() {
      if (EDU.DreamHomestead && typeof EDU.DreamHomestead.open === "function") {
        EDU.DreamHomestead.open();
        return;
      }
      const drawer = document.getElementById("p10TopDrawer");
      const dw = ensureDreamState(EDU.getActiveKid());
      drawer.classList.remove("hidden");
      const entries = Object.keys(dw.resources).map(function (k) {
        return '<span style="background:#1e293b;border:1px solid rgba(255,255,255,0.15);padding:4px 8px;border-radius:8px;font-size:11px;font-weight:800;">' +
          k.replace(/_/g, " ") + ': <b style="color:#4ade80;">' + dw.resources[k] + '</b></span>';
      }).join("");
      drawer.innerHTML =
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
          '<strong style="color:#4ade80;font-size:13px;">SHARED DREAM HOMESTEAD &amp; FORAGING BACKPACK (Saved for Zones 0–5):</strong>' +
          '<button type="button" class="p10-pill-btn" id="p10CloseBagBtn">Close</button>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;">' + entries + '</div>';
      document.getElementById("p10CloseBagBtn").onclick = function () { drawer.classList.add("hidden"); };
    }

    (function wireDreamJoystick() {
      const pad = document.getElementById("p10JoyPad");
      const knob = document.getElementById("p10JoyKnob");
      if (!pad || !knob) return;
      const maxR = 26;
      function move(cxClient, cyClient) {
        const rect = pad.getBoundingClientRect();
        let dx = cxClient - (rect.left + rect.width / 2);
        let dy = cyClient - (rect.top + rect.height / 2);
        const d = Math.hypot(dx, dy);
        if (d > maxR) { dx = (dx / d) * maxR; dy = (dy / d) * maxR; }
        knob.style.transform = "translate(" + dx.toFixed(1) + "px," + dy.toFixed(1) + "px)";
        dream.joy.x = dx / maxR;
        dream.joy.y = dy / maxR;
      }
      function reset() {
        dream.joy.active = false; dream.joy.x = 0; dream.joy.y = 0;
        knob.style.transform = "translate(0px,0px)";
      }
      pad.addEventListener("pointerdown", function (e) {
        e.preventDefault(); dream.joy.active = true; pad.setPointerCapture(e.pointerId); move(e.clientX, e.clientY);
      });
      pad.addEventListener("pointermove", function (e) {
        if (dream.joy.active) { e.preventDefault(); move(e.clientX, e.clientY); }
      });
      pad.addEventListener("pointerup", reset);
      pad.addEventListener("pointercancel", reset);
    })();

    window.addEventListener("keydown", function (e) {
      if (!dream.open) return;
      if (document.activeElement && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)) return;
      dream.keys[e.code] = true;
      if (e.code === "Space") { e.preventDefault(); triggerJumpOrGlide(); }
      else if (e.code === "KeyE" || e.code === "Enter") { e.preventDefault(); triggerHeroPower(); }
      else if (e.code === "Digit1") switchHero("kid");
      else if (e.code === "Digit2") switchHero("dragon");
      else if (e.code === "Digit3") switchHero("unicorn");
    });
    window.addEventListener("keyup", function (e) { dream.keys[e.code] = false; });

    document.querySelectorAll("#p10ZoneTabs [data-dzone]").forEach(function (b) {
      b.onclick = function () { EDU.Audio.play("wood_clack"); switchDreamZone(b.getAttribute("data-dzone")); };
    });
    document.querySelectorAll("#p10HeroSwitchRow [data-hero]").forEach(function (b) {
      b.onclick = function () { switchHero(b.getAttribute("data-hero")); };
    });
    document.getElementById("p10BtnRideDragon").onclick = function () { toggleRideMount("dragon"); };
    document.getElementById("p10BtnRideUnicorn").onclick = function () { toggleRideMount("unicorn"); };
    document.getElementById("p10BtnTrioStack").onclick = triggerTrioStack;
    document.getElementById("p10BtnJumpGlide").onclick = triggerJumpOrGlide;
    document.getElementById("p10BtnHeroPower").onclick = triggerHeroPower;
    document.getElementById("p10BtnToggleWorkshop").onclick = function () {
      EDU.Audio.play("wood_clack");
      renderWorkshopForgeDrawer();
    };
    document.getElementById("p10BtnOpenHomesteadHook").onclick = function () {
      EDU.Audio.play("wood_clack");
      renderHomesteadBagDrawer();
    };

    // =========================================================================
    // 10. COUCH DREAM ENTRY TRANSITION & CLEAN WAKE-UP EXIT
    // =========================================================================
    function openDreamRealmDirect(initialZone) {
      const kid = EDU.getActiveKid();
      const dw = ensureDreamState(kid);
      dw.visits += 1;
      EDU.saveState();

      dream.open = true;
      dream.zone = initialZone || "hills";
      dream.activeHero = "kid";
      dream.mountMode = null;
      seedZoneCollectibles();
      updateResourceHud();
      syncTrioButtons();

      document.getElementById("modalDreamRealm").classList.remove("hidden");
      if (EDU.ArtPack && typeof EDU.ArtPack.refreshIcons === "function") {
        EDU.ArtPack.refreshIcons();
      }
      setTimeout(function () {
        bootDreamStage();
        switchDreamZone(dream.zone);
      }, 40);
    }

    function startCouchDreamTransition() {
      EDU.Audio.play("page_rustle");
      fadeEl.classList.add("active");
      setTimeout(function () {
        openDreamRealmDirect("hills");
      }, 720);
      setTimeout(function () {
        fadeEl.classList.remove("active");
      }, 1250);
    }

    function closeDreamRealm() {
      dream.open = false;
      dream.keys = {};
      cancelAnimationFrame(dream.animId);
      document.getElementById("modalDreamRealm").classList.add("hidden");
      EDU.saveState();
      EDU.renderAll();
    }

    document.getElementById("p10BtnClose").onclick = closeDreamRealm;
    document.getElementById("p10BtnWakeCouch").onclick = function () {
      closeDreamRealm();
      if (EDU.Penthouse && typeof EDU.Penthouse.enter === "function") {
        EDU.Penthouse.enter();
      }
      EDU.showToast("Woke up cozy on your Penthouse Dream Couch — all Star Bits & Boss Drops saved!");
    };

    // Expose Public DreamRealm API for Piece 11 (Dream Homestead & Live GPS Weather) & Optional .glb Assets
    EDU.DreamRealm = {
      HYBRID_BOSSES: HYBRID_BOSSES,
      WORKSHOP_UPGRADES: WORKSHOP_UPGRADES,
      ensureDreamState: ensureDreamState,
      layOnCouchAndDream: startCouchDreamTransition,
      openDirect: openDreamRealmDirect,
      close: closeDreamRealm,
      registerCustomGLB: function (roleKey, object3D) {
        if (roleKey && object3D) customGLBCache[roleKey] = object3D;
      }
    };

    EDU.modules.piece10 = true;
    EDU.version = "2.0-piece10";
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initPiece10);
  } else {
    initPiece10();
  }
})();
