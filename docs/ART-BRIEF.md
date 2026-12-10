# Art, voice and models still to make

The named portrait roster is complete, and all 21 bridge officers' battle-opening lines are recorded. Every 3D ship model is in, the Bloom-Mother last. The prompts below are kept for reference.

**25 October 2026 status:** all eight named characters now display distinct **photorealistic generated portraits**, cropped from `img/commanders/photoreal-atlas.webp` (4 × 2; 96 × 120 pixels per tile), through `crew/personnel.js` and `crew/personnel.css`. Earlier 768 × 960-viewBox SVG concept portraits remain as fallbacks in `img/commanders/<id>.svg`. High-resolution per-character WebP masters were generated but are not in GitHub; the current atlas is optimised for the small in-game UI. Harlan's 13 transmissions are now recorded (see below).

- **Voice** is picked up automatically once the files exist: each clip plays when its transmission opens (and stops when it closes). Until then Harlan's transmissions are text only.
- **Ship models** need a small code change each when they arrive (file, length and proportions in `crew/ships.js`; `refit()` fits the hit and shield ellipsoids and the gun and engine mounts).

## Portraits

**31 October 2026 portrait pass:** `img/commanders/portrait-atlas-v2.webp` contains a 5 × 5 grid of 25 generated photorealistic faces (20 named characters and five stable fallback identities) with 180 × 225-pixel tiles. The shared `BroadsidePersonnel.portrait()` resolver covers all static officers and commanders as well as previously initial-only replacements and saved rivals; CSS increases portraits in roster cards, encounters, mission briefings and hails. Harlan's existing dedicated portrait stays unchanged. Individual high-resolution-upscaled WebP masters were prepared separately, but the repository uses the lightweight atlas for loading efficiency.


For a future high-resolution per-character replacement pass, save each image as WebP, 768 × 960 (4:5), in `img/commanders/` with the file name given. Replace the atlas mapping in `crew/personnel.js` and `crew/personnel.css` with individual WebP sources when approved. They should match the existing painted portraits (`vex.webp`, `thorne.webp`, `img/admiral-harlan.webp`): photorealistic, cinematic, chest-up, on a dark starship set, with black Navy uniforms and gold shoulder boards for Navy officers.

| File | Character | Prompt |
| --- | --- | --- |
| `adeyemi.webp` | Lt. Yusuf Adeyemi, First Officer (recruit, Meridian) | A Black man in his late forties, a seasoned naval starship first officer: close-cropped greying hair, short beard, calm steady gaze, a faint burn scar on his jaw. Black high-collared naval uniform with gold shoulder boards. Dark starship bridge, blurred blue holographic screens, a planet through a viewport. |
| `fenn.webp` | Lt. Dario Fenn, Tactical Officer (recruit, Peregrine) | A wiry Mediterranean man in his thirties, a former merchant-marine gunner: dark curly hair, stubble, sharp confident half-smile, scar through one eyebrow. Black naval jacket open over a weathered grey flight undershirt, a battered gunnery headset round his neck. Dark bridge, blurred blue targeting displays. |
| `osei.webp` | Chief Ama Osei, Chief Engineer (recruit, Tarn) | A Ghanaian woman in her fifties, a veteran starship chief engineer: short grey-streaked natural hair, amused knowing look, a smudge of grease on one cheek. Dark engineering coveralls with a gold rating badge, a tool harness. Engine room with warm orange reactor glow. |
| `marlow.webp` | Ensign Kit Marlow, Helm Officer (recruit, Juniper) | A young pilot in their early twenties with an androgynous look: short choppy auburn hair, freckles, bright restless eyes, a cocky grin. Black naval uniform with ensign insignia over a worn flight-jacket collar, a small racing patch. Dark bridge, navigation displays, stars through a viewport. |
| `achterberg.webp` | Lt. Soren Achterberg, Intelligence Officer (recruit, Elysia) | A tall pale Dutch man in his forties, a signals scientist: thin wire-framed glasses, fair hair thinning at the temples, thoughtful intense expression. Black naval uniform with lieutenant shoulder boards, a slim earpiece. Dark bridge, green and blue signal waveforms on screens. |
| `halloran.webp` | Commodore Ingrid Halloran, Ash Fleet (Act I finale) | A Scandinavian woman in her late fifties, a renegade former navy commodore: silver hair pulled back severely, piercing pale eyes, a hard proud face lined with grief and resolve. Scorched charcoal commodore's greatcoat, old insignia scratched off, an ash-grey and crimson armband. Warship bridge under red alert, a burning debris field outside. |
| `vigil.webp` | The VIGIL Array, Directorate pickets (Operation 6) | The "face" of a machine intelligence: two identical sleek dark-metal heads side by side, faceless visors joined by one shared line of pale blue light, fine engraved circuitry. A dark data-relay chamber with blue light columns. |
| `choir.webp` | The Choir, Wraith brood (Operation 7) | An alien collective: three translucent organic forms grown together like coral and orchid, ridged membranes with bioluminescent green veins, a suggestion of eyeless faces in the folds. The living interior of a bioship, green spore haze. |

## The prologue

The film before the Act I briefing (`campaign/prologue.js`). To replace a shot, keep its file name; stills are 16:9 WebP, 1280 × 720 or larger.

- **Stills** (`img/prologue/`): `reach`, `settlers`, `war` and `reserve` were generated with ElevenLabs (gpt-image-2.5-sunburst, 1280 × 720); `corsairs` and `resolute` with Canva (cropped to 16:9, 1600 × 900). All share one closing line in their prompts: *Photorealistic, anamorphic lens, muted teal and amber colour grade, deep blacks, fine film grain. No text, no lettering, no logos, no borders.* Navy ships are described as *long, slab-sided gunmetal-grey space battleships with a stepped superstructure tower and rows of gun turrets*.
- **Clip** (`video/prologue-departure.webm` and `.mp4`): a 7-second Suno Visuals take (video-2, 720p) of the flagship leaving dock, played at 0.8 speed. The other shots are stills because the accounts had no more video credit; each can become a clip by giving its entry in `PROLOGUE.shots` a `video` list in place of `img`.
- **Rendered alternates.** A second set of all six stills and the clip, rendered from the original ship models (the Tripo `.glb` files in Google Drive) instead of generated, was tried and set aside in favour of the generated film; it is in the history at commit `e08b034`. `tools/prologue-shots/` keeps the renderer and one scene file per shot.
- **Narration** (`voice/prologue-narration.mp3`): ElevenLabs, eleven_v4, the library voice *Maven* (`OtHu0lbpdNTqJVqaxDtR`), one take. The text is the `cues` in `PROLOGUE`. A new take needs new cue times.
- **Score** (`music/prologue-score.mp3`): "The Long Watch (Prologue)", generated with Suno. `tools/prologue.sh` mixes the two into `voice/prologue.mp3`, with the narration starting 3 s in, at about −18.5 LUFS so it sits level with Harlan's transmissions (both play at the same volume).

## Harlan's voice

**Status.** All 13 are recorded, generated with ElevenLabs in the voice The Clay Jockey (Broadside collection). In the Act I briefing `{ship}` is read as "your ship". Each clip is then softened (a cut around 2.6 kHz, a gentle de-ess and a high-shelf cut above 7 kHz, a small lift at 220 Hz) and mixed over a low-passed loop of `sfx/engine.mp3` about 22 dB under the voice, with a 0.35 s lead-in and 0.6 s tail of hum; loudness stays matched to the original take. A re-recorded line should get the same treatment.

**Intercom.** The clips in `voice/` are now run through a ship intercom with `tools/intercom.sh in.mp3 out.mp3`. The script narrows the voice to radio bandwidth (330 Hz to 3.3 kHz) with a midrange lift, compression and a little grit. It adds a faint hiss underneath, and the same half-second burst of dry white-noise static before and after, loudness-matched to −18 LUFS. The versions before the intercom are kept in `voice/harlan-original/`. To go back, copy them over the files in `voice/`.

One MP3 per transmission in `voice/`, with the file names below. The voice should be an older British or mid-Atlantic man: measured, weary and authoritative, warm underneath. Speak each line as written. In the Act I briefing, `[ship name]` is the player's ship; record it as "your ship" or leave the phrase out. The source text is `NARRATIVE` and `ACTS[].briefing` in `crew/campaign-data.js`.

| File | When it plays | Line |
| --- | --- | --- |
| `harlan-act1.mp3` | Act I briefing: The Long Watch | Captain, For fourteen years the Shattered Reach has been quiet. That quiet is over. Three merchant ships have vanished on the Kestrel lanes in six days, and the last signal out of Kestrel was not a distress call. It was a warning. Command calls it piracy. I am not convinced. Corsairs do not fly with Navy transponders, and they do not vanish without wreckage. Someone is arming them, and someone wants this frontier empty. You will take [ship name] out of Meridian and answer that warning. Find out who sent it, and who is acting on it. She is the only capital ship I can spare, so bring her home. Every plate of hull you lose comes out of the fleet’s requisition, and the frontier cannot afford to lose you. |
| `harlan-act2.mp3` | Act II briefing: The Machine Signal | Captain, Halloran is dead, and the Ash Fleet with her. Before the Pyre went down she told you why she did it: eleven years ago a machine signal out of the Halcyon Belt warned her what was coming to the Reach. Command buried the report. She took the fleet and set about emptying the frontier the only way she could. The Kestrel warning was that same signal. It repeats every eleven minutes, and every repetition answers a question we have not yet asked. The colonies at Midway have stopped talking to anyone. Find the source, captain. I want to know what it saw, and why it never said so plainly. |
| `harlan-act3.mp3` | Act III briefing: The Wraith | Captain, The machines were never the enemy. They were the alarm. Halloran heard it eleven years ago, and she and the Directorate each tried to empty the Reach before something else arrived: she by terror, they by silence. We fought them both, and we were wrong about why. That something is here. Harrow has gone silent, and our probes are coming back coated in living tissue. The Directorate called it the Wraith, and its projections for the Reach are not survivable. So we do what they tried to do, and we do it properly. Look this thing in the eye, get our people out of its way, and then find where it grows and burn it. |
| `harlan-1.mp3` | After Operation 01 (Distress at Kestrel) | Pirates who do not take cargo are not pirates. Somebody is paying them to empty the Kestrel lanes, and I want to know who. |
| `harlan-2.mp3` | After Operation 02 (The Cinder Wake) | The Ash Fleet. Halloran’s people. I signed her death certificate myself, eleven years ago. If she is alive, she has had a long time to plan. |
| `harlan-3.mp3` | After Operation 03 (The Widow’s Toll) | Halloran is at Grimhold. Whatever she thinks is coming, she is killing people to keep them out of its way. End it, captain. |
| `harlan-8.mp3` | After the Act I finale (The Pyre at Grimhold) | She was right about one thing. There is a signal in the Halcyon Belt, and it has been talking for eleven years. It was the Kestrel warning. I want to know what it is saying. |
| `harlan-4.mp3` | After Operation 04 (Ghost Frequency) | It is a casualty projection, captain. Ours. The machines have been counting our dead before we die. What you do with the archive is your call. |
| `harlan-6.mp3` | After Operation 06 (The Quiet Relay) | It is not hiding any more. It is coming out to stop us, and it thinks it is protecting someone. So do I. |
| `harlan-9.mp3` | After the Act II finale (The Arbiter) | We killed the only thing in the Reach that saw this coming. Then we had better be as good as it feared we were not. Harrow, captain. |
| `harlan-5.mp3` | After Operation 05 (The First Bloom) | Every colony from Nex to Mire evacuates. Today. Halloran tried to do this with fear and the machines with silence. We do it with ships. |
| `harlan-7.mp3` | After Operation 07 (Exodus at Nex) | The brood is coming from Verdant. Burn it out, captain, and the Reach is ours again. |
| `harlan-end.mp3` | The ending, first paragraph | Captain, eleven years ago a machine at Halcyon told Ingrid Halloran what was coming to the Reach, and nobody listened. You listened. The Bloom-Mother is dead in the sky over Verdant and the brood is dying with her. |

The ending's later paragraphs change with the player's decisions and the state of the war, so only its opening paragraph is recorded.

## Officers' voices

Each campaign battle opens with a line from a bridge officer (`OPENERS`, `FRIEND_LINES` in `index.html`, and `briefLines` in `crew/personnel.js` for story operations). A line plays its clip from `voice/officers/<officer>-<key>.mp3` when the file exists, and the shot holds until it has been said. Without the file, the line is a subtitle only. Only the five regulars are voiced. A recruit or a replacement in the post speaks in subtitles.

**Status.** All 21 are recorded. Renn's Operation 1 and Operation 4 briefings came first; the other 19 were generated on 9 December 2026 with the casting and treatment below, one take each, loudness-matched to Renn's first take (−17.4 LUFS). **Varro was recast:** the library voice *Evelyn, resourceful and ironic* (`XEoBW4iDmiawQP72xnAF`) is no longer available, so her lines use *Evelyn*, an RP-accented, refined British voice (`KKqCgJEpQqvlGXepFfmn`). Listen to Varro's nine first; re-record any that don't fit.

**Casting** (ElevenLabs library voices, model eleven_v4, a one-word direction tag before each line):
- Varro, first officer: *Evelyn* (`KKqCgJEpQqvlGXepFfmn`, RP accent; first cast as *Evelyn, resourceful and ironic*, `XEoBW4iDmiawQP72xnAF`, since withdrawn). Composed, dry, British.
- Okoye, tactical: *Nadine* (`U7oTY6CYdy8HFU0yn9om`). Smooth and precise.
- Vale, chief engineer: *Rob, tough, calloused, British* (`2ajXGJNYBR0iNHpS4VZb`).
- Sato, helm: *Ruby B* (`jUPSOpRcPt8GMPsWx5fy`). Young, confident, a little cocky.
- Renn, intelligence: *Cavendish* (`Cx1u6YPIa1SPiAbYj3gJ`). Dry, quiet, not sure of himself.

**Treatment** for each take: trim the leading silence, high-pass at 170 Hz, low-pass at 7.2 kHz, a 2 dB dip at 2.6 kHz, gentle compression, loudness-normalised to −17 LUFS (−1.5 dBTP), then a 0.25 s tail. Encode mono at 44.1 kHz and 128 kbps.

| File | Officer | Line |
| --- | --- | --- |
| `renn-destroy` ✓ | Renn | Contacts on the plot, captain. Closing on our bow. |
| `renn-intercept` ✓ | Renn | They dropped out of the lane right on top of us. Battle stations. |
| `renn-rival` ✓ | Renn | I know that transponder, captain. They have come back for us. |
| `renn-pursuit` ✓ | Renn | Their jump drive is already warming. We do not have long. |
| `renn-op1` ✓ | Renn | Civilian beacons are cutting out. One raider is trying to drive the convoy into the rocks. |
| `renn-op4` ✓ | Renn | That frequency is correcting for us before we change course. Something is predicting our intentions. |
| `renn-op9` ✓ | Renn | Its shields lean on those node ships. Kill the nodes and the numbers stop working for it. |
| `varro-escort` ✓ | Varro | The convoy is spooling for the beacon. Keep them off her and she makes it. |
| `varro-defend` ✓ | Varro | The station is calling for help, captain. Here they come. |
| `varro-survive` ✓ | Varro | We hold here, captain. Whatever comes, we hold. |
| `varro-friend-convoy` ✓ | Varro | Slow, unarmed and full of people. Nothing gets near her. |
| `varro-friend-station` ✓ | Varro | It has guns of its own, captain, and not nearly enough of them. |
| `varro-friend-escort` ✓ | Varro | On our flank, captain. Ready when you are. |
| `varro-friend-friend` ✓ | Varro | Flying Navy colours today. Strange times. |
| `varro-op3` ✓ | Varro | Thorne values his ship more than his cause. If we can break his nerve, we can take prisoners. |
| `varro-op7` ✓ | Varro | Eleven thousand people on one ship. Whatever happens to us, the Lantern reaches that beacon. |
| `okoye-op2` ✓ | Okoye | The mine pattern matches a navy doctrine manual, but these signal codes were deleted years ago. |
| `okoye-op6` ✓ | Okoye | Two ships, one set of decisions. Break the link between them and they are just two thin hulls. |
| `vale-op8` ✓ | Vale | The Pyre is twice our tonnage and she knows every trick we do. Keep the damage-control teams close, captain. |
| `sato-op5` ✓ | Sato | Its hull is alive. We are here to record what we can, not prove we can kill it. |
| `sato-op10` ✓ | Sato | The longer this takes, the more of it grows back. We go in, we keep firing, and we do not stop. |

## Ship and station models

**Status.** All in the game: the Revenant, Sentinel, Pyre, Arbiter, Bloom-Mother, Thrall, civilian transport and defence station. The Bloom-Mother came out as a fleshy red, ribbed manta about as wide as it is long (0.95 × 0.31 × 1), with a skull-like prow; the game keeps its own colours rather than tinting it green. Spare models from the same set, not yet used, could become new hulls later: a white swept-wing cruiser, a black and chrome clawed ship, a white armoured cruiser, a long dark warship and a crescent-shaped dreadnought (the last two carry a planet that would need cutting away).

Before these models arrived, several ships reused another hull's model with a tint and a scale, and two of them borrowed the player's own ships:

| Ship | Used before its own model | Seen in |
| --- | --- | --- |
| Revenant (Ash Fleet minelayer) | the player's Warden, tinted red | every Ash Fleet fight in Acts I and II |
| Sentinel (Directorate lance frigate) | the player's Halberd, tinted silver | Act II machine work, the Arbiter fight |
| Pyre (Act I boss) | the Warden, scaled up | the Act I finale |
| Arbiter (Act II boss) | the Seraph, scaled up | the Act II finale |
| Bloom-Mother (Act III boss) | the Wraith, scaled up | the Act III finale |
| Thrall (Wraith swarmer) | the Wraith, scaled down | Act III, in packs |
| Civilian transport | a box shape built in code | every escort and convoy run |
| Defence station | a Warden that cannot move | station defences |

The list below is in priority order. The Revenant and the Sentinel matter most, because enemies that look like the player's own ships are confusing. The transport and station come next, because they appear in so many missions.

**Delivery.** GLB, one object per file, saved in `models/` as the file name given. Each one is simplified to about 65k triangles and compressed (meshopt geometry, 1024 px WebP textures) with glTF Transform, like the existing six. Keep the bow at one end of the long axis. Sizes are game units; only the proportions matter.

**Start every prompt with this**, so the models match the existing ships:

> Game-ready hard sci-fi space warship, single object, no base, no stand, no background, no people. Side-to-side symmetrical, long axis horizontal, bow clearly distinct from stern. Weathered, battle-worn plating with panel lines, PBR textures. Grounded "naval capital ship in space" style, not cartoon.

### 1. Revenant: Ash Fleet minelayer · `revenant.glb`

About 310 long × 72 wide × 64 high (a heavy cruiser). In battle: missile racks forward, flak broadsides, mines dropped astern.

> A renegade navy warship refitted for minelaying. A thick, squat, armoured hull with a high armoured citadel just aft of midships. Two banks of stubby missile racks on the dorsal spine, forward and midships. Four flak turrets along each flank. A wide, flat stern with two large open mine-laying chutes and three big engine bells. The paint is scorched charcoal grey with dull rust-red stripes, the old navy insignia scraped off, and patched armour plates. It looks like a proud navy ship that went rogue and has been repaired with salvage.

### 2. Sentinel: Directorate lance frigate · `sentinel.glb`

About 260 × 60 × 56 (slim and long). In battle: a long-range spinal lance that fires dead ahead, light beam broadsides, no torpedoes.

> An unmanned machine warship, no windows or bridge. A long, narrow, needle-like hull built around a spinal lance cannon that runs the whole length and ends in a glowing aperture at the bow. Thin, angular fins near the stern. Small beam emitters in rows along both flanks. Pale white-silver ceramic plating with fine engraved circuitry, and cold blue light seams along the spine. Clinical, alien and precise, like a sniper rifle shaped into a ship.

### 3. Pyre: Ash Fleet dreadnought flagship · `pyre.glb`

About 430 × 100 × 90 (the biggest ship in Act I). In battle: twin siege cannons in the bow, missiles, flak broadsides, mines, an inferno missile salvo.

> A massive renegade dreadnought, the flagship of a rebel fleet. A fortress-like hull with stepped armour decks and a tall command tower. Twin heavy siege cannons in a long armoured bow casemate. Missile batteries on the dorsal spine, rows of flak turrets on both flanks, and mine chutes at the stern. Charcoal and soot-black plating with ember-red glowing vents and battle damage, and an ash-grey and crimson banner painted on the hull. It should look ancient, brutal and defiant.

### 4. Arbiter: Directorate core warship · `arbiter.glb`

About 420 × 230 × 60 (wide and flat). In battle: beam arrays, a railgun, a spinal Judgement lance, a shield lattice held up by node ships.

> The flagship of a machine intelligence. A broad, flat, wing-like hull, like a manta ray made of white ceramic and dark glass, with a glowing blue core visible through a recess in the centre. A long spinal lance runs along the centreline to a bow emitter. Beam arrays line the leading edges of both wings, and a railgun sits along the dorsal ridge. Smooth, seamless, no windows. Pale silver-white with deep blue light lines. Calm, cold and vast.

### 5. Bloom-Mother: Wraith brood-mother · `mother.glb`

About 400 × 250 × 80. In battle: plasma, spore swarms, a spore storm, a hull that regrows.

> A colossal living alien bioship. An organic, ribbed body like a cross between a manta ray, a jellyfish and a coral reef, covered in swollen spore sacs and brood pods. Bioluminescent green veins run through translucent membranes, with drooping tendrils at the stern. No metal, no straight lines, and no symmetry beyond a rough left-right balance. Dark olive and bone-white with glowing green. It should feel like the mother of a swarm.

### 6. Thrall: Wraith swarmer · `thrall.glb`

About 130 × 80 × 25 (small and fast). In battle: rams, short-range plasma, hunts in packs of three or four.

> A small, fast alien bioship, a predator that hunts in packs. A sleek, arrowhead-shaped organic body with a hard, beak-like ramming prow, swept-back fins and a single glowing green plasma organ under the chin. Ridged chitin shell, mottled olive and pale yellow, with green bioluminescent spots. It should read clearly as a younger, smaller relative of a larger alien bioship.

### 7. Civilian transport · `transport.glb`

About 220 × 60 × 50. In battle: unarmed, flies straight for the jump beacon.

> An unarmed civilian cargo and passenger transport. A boxy, utilitarian hull carrying a long row of standard cargo containers along a central spine, with a small habitation and bridge module at the bow and large lit windows. Two big engines at the stern, with navigation lights and a hazard-striped docking collar. Faded white and orange merchant paint, a registry number on the side, dents and grime. Clearly not a warship.

### 8. Defence station · `station.glb`

About 300 wide × 300 deep × 120 high. In battle: stationary, with turrets that fight beside the player.

> A small military outpost in space: a listening post and picket station. A central hub with a tall antenna and sensor mast, a ring or cross of four habitation arms, docking ports, and a handful of turret emplacements on the arms. Solar panel wings, with radar dishes and lit windows. Navy dark grey with gold trim and running lights. Stationary and sturdy, with no engines.

Wing-shaped hulls (the Arbiter and the Bloom-Mother) may come out narrower than asked; the shield bubble is fitted to whatever arrives. For the station, drop the opening line's "space warship" and "bow clearly distinct from stern".
