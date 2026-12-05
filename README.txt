Not Your Mother's Arcade — Complete Build + Secret Luna Reading Jump (drdirt)
=============================================================================
Built directly on AAA_ARCADE_ALL_IN_ONE_DEC5 (all microscope fixes, 4-track coaster, and live multiplayer challenges intact):

1. Secret Wiley Door Code "drdirt":
   - Typing "drdirt" at the Wiley secret door opens Luna's 3-Layer Reading Jump!
   - Hidden everywhere else in the arcade; Wave & Chat buttons are hidden while playing.
   - Microphone & audio permissions enabled on the game frame (allow="microphone; autoplay; fullscreen").

2. Wiley Door Auto-Locks on Exit:
   - Every time you leave the Wiley wing (or close Luna's Reading Jump), the Wiley door automatically re-locks so you can type "Wiley" or "drdirt" again anytime.

3. Connected to withYou's Luna Voice:
   - Wired window.LUNA_SPEAK_OVERRIDE to POST to https://can-help-studio.pages.dev/api/tts with voiceId: "luna" at 0.8x / 0.9x speed (pitch preserved + in-memory cache so repeated pages/words play instantly).
   - Automatic fallback to the built-in browser Luna voice if offline or if withYou's /api/tts does not yet send the Access-Control-Allow-Origin: * header on audio responses.

DEPLOY TIP:
- Upload index.html to your Drdirtjosh/virtual-arcade GitHub repo so kids_vs_parents.html and secret_train.html stay intact alongside it.
