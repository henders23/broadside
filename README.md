# Broadside

A tactical capital-ship combat game with a developing persistent galactic campaign, running in the browser. Pick one of four ships under **Select ship** on the title screen. An AI captain flies one of the other three, or one of four hostile ships you can only meet in battle.

Ships you can command:

- **Bastion** – a slow, wide heavy battleship with six-turret broadsides on each beam, dorsal turrets and thick shields.
- **Halberd** – a narrow, quicker lance cruiser built around a spinal lance that only fires dead ahead.
- **Sabre** – the fastest hull: a battlecruiser with a three-turret bow battery covering the forward quarter and thin shields.
- **Warden** – the heaviest and slowest: a siege dreadnought with long-range siege cannons that fire only ahead, and six torpedo tubes.

Enemy-only ships:

- **Wraith** – an alien bioship. Slow green plasma bolts that drain shields, swarms of homing spore missiles, and a hull that grows back when it isn't under fire.
- **Scrapjaw** – a pirate ram. Heavy armour and weak shields; autocannon tracer streams, shotgun-like scatterguns at short range, and a reinforced prow it drives into you.
- **Seraph** – a beam frigate. Strong, fast-recharging shields on a fragile hull; three tracking beam emitters and a long-range railgun. It keeps its distance.
- **Revenant** – an Ash Fleet minelayer: a rust-streaked renegade warship. Missile salvos, flak broadsides, and proximity mines dropped astern for anyone chasing it.

Met only in the campaign, from Act II and Act III:

- **Sentinel** – a Directorate lance frigate: a white needle of a ship with blue running lights. It holds at four kilometres and lines up a long spinal lance that charges, with a warning, before it fires; up close its broadsides are light and it carries no torpedoes.
- **Thrall** – a young Wraith, a green, beak-prowed organic ship about half a bioship's size. Thralls hunt in packs of three or four, close fast to ram and spit plasma, and their thin hulls knit quickly.

The game is about shield facings, reactor power, firing arcs and turning circles rather than twitch flying.

The title screen is a live engagement: two AI captains fight a real battle behind the menu, filmed by a cinematic camera that cuts between close shots and moves on to a new matchup and setting when one ship is destroyed.

The menu sits bottom-left over the fight: **Campaign** (shown as *Continue campaign* with the act and flagship once one is under way), **Skirmish** and **Training**, with ship, enemy captain, graphics, controls, music and full screen in a smaller grid underneath. The arrow keys walk the buttons. Left alone for sixteen seconds the menu steps back to leave the title over the fight; any key or mouse movement brings it back. The title music is *Event Horizon Drift* (`music/event-horizon-drift.mp3`).

**Training** is a short exercise against a target hulk that never fires: eleven coached steps, each finished by pressing the keys it names (engine telegraph, rudder, climb and dive, afterburner, shields, reactor power, plot and camera, broadside, forward guns, torpedo), then sink the target. `index.html?training` opens it directly. The steps are `TRAINING` in `crew/tutorial.js`; a new campaign's first battle still coaches the shorter set.

## Campaign: The Shattered Reach

Play the new **captain-led campaign** at [campaign.html](campaign.html) (or use **Campaign** from the title menu). The existing skirmish mode remains available.

- Code-drawn star chart with **33 clickable systems**, jump lanes and faint borders around each of the six regions. Hover a system to **set course**; the flagship jumps there and a **system arrival** screen shows its details and any operation you can take on. Only operations you can launch now are listed.
- **The jump.** Every jump plays a short film of your own flagship, rendered from its game model: the drive spools under a *3, 2, 1* countdown while a jump field opens off the bow, she leaps into it with a whoosh and a white flash, and a card says where you came out (*Arrived at Solace system*, or *Contact at Emberfall* when an ambush or blockade pulls the fleet out early). About six seconds; a click, Enter or Escape skips it.
- **Briefings are short.** An operation or contract briefing is a paragraph on the situation and four facts (objective, hostiles, your ships and their hull, the reward), with a warning line only when something needs doing (more ships to bring, a hull to repair) and what has changed since the last visit. Faces are kept for the act finales, whose briefings also show the officer briefing it, the boss's portrait and tactics, and the phases of the fight.
- **The story: the Kestrel warning.** Eleven years ago a machine signal warned that something was coming to the Reach, and Command buried it. Act I uncovers Commodore Halloran, who heard the warning and set out to empty the frontier by force. Act II finds the machines that sent it. Act III meets what they were warning about. Harlan sends a transmission after every story operation, Intel keeps a **Story so far**, and four decisions change later battles and the ending.
- **Frontlines.** Each contested region has a front, from Enemy-held to Secured, moved only by battle results. The current act's front slips back if you fight elsewhere for three battles without a win there. Fronts change ambush odds, enemy strength, pay and prices in their region, weaken or strengthen each act's boss, and appear on the map as region borders that turn Navy blue.
- **A prologue film** opens a new campaign: under a minute of narrated background on the Reach, the Navy and the fourteen quiet years. It hands over through a card (the day, the place, your ship and officers) and a shot of the flagship to an incoming transmission, and Harlan's Act I orders play over that shot with his portrait in the corner. Skip with Escape; replay the film from **Intel**.
- **Three acts**: *The Long Watch* (pirates and Ash Fleet renegades), *The Machine Signal* (ORACLE-9 and the Directorate) and *The Wraith*. Each opens with a full-screen briefing from **Fleet Admiral Gideon Harlan**; replay the current one from **Intel**.
- **Ten story operations** with named enemies: Captain Kora Vex, Commander Orren Sable, Captain Garrick Thorne, ORACLE-9, the VIGIL Array, the Cantor and the Choir, and a **boss battle to close each act**:
  - *The Pyre at Grimhold* — Commodore Ingrid Halloran's Ash Fleet dreadnought. The pirate clans join her at 65% hull; below 30% she unleashes an inferno missile salvo.
  - *The Arbiter* at Halcyon — the Directorate's mind in a warship. At 60% it raises a shield lattice that soaks 80% of incoming damage until its two node ships are destroyed; below 30% it restores its shields and fires a spinal lance.
  - *Mother of the Bloom* at Verdant — the Wraith brood-mother. Her brood of Thralls wakes at 65%; below 35% she regrows nearly twice as fast and fills the sky with a spore storm.
  - Bosses are re-armed versions of the enemy hulls, each with a model of its own, with a boss health bar showing their phases. Each makes an entrance (a title card alone on screen, the rest of the HUD hidden, while the camera circles it; any key skips), and its special weapon (the inferno salvo, the Judgement lance, the spore storm) charges for 2.6 seconds with a warning on the boss bar before it fires, time enough to break off.
  - Bringing a boss down earns a **trophy** fitted to the flagship: *Pyre armour plate* (8% less hull damage), the Arbiter's *Lattice emitter* (stronger, faster shields) or the Bloom-Mother's *Living graft* (the hull knits when not under fire).
- **Five starbases** (Meridian, Tarn, Peregrine, Elysia, Juniper) with **mission boards**: eighteen hand-written station missions that open act by act (Acts II and III add **station defences**, where waves of attackers go for a station that fights beside you, **pursuits**, where a fleeing ship must be disabled before its jump drive spools up, and **convoy runs**, escorts across two or three systems in a row where the convoy carries its damage from one fight to the next and the reward is paid at the end), and three generated contracts per station (bounty, escort, and a patrol or, in Acts II–III, a pursuit on alternating board cycles) that change after every victory; from Act II some Directorate work is against Sentinels, and from Act III some Wraith work is against Thrall swarms. Hold up to four orders at once; fly to the target and engage from its arrival screen.
- **A fleet of up to three ships.** Commission new hulls at any starbase (Sabre 1,100, Halberd 1,250, Bastion 1,500, Warden 1,700 requisition), name them, make any one the flagship, hold one in reserve, or sell one back for half its price. Every ship keeps its own damage, torpedoes and upgrades.
- **Fleet battles, up to 3 v 3.** You fly the flagship; your escorts fly under the AI and follow your standing order: **U** focus my target, **I** defend the flagship, **O** engage freely (also buttons on the Escorts panel). Bring escorts and the enemy may bring support ships too, but not every fight is matched: some operations stay one enemy against your fleet, and generated work varies. A disabled escort is towed home at 30% hull rather than lost.
- Repairs, rearming, upgrades and buying or selling ships only at a starbase.
- **Reputation** with each starbase (Neutral, Friendly, Trusted, Honoured) rises with the work you do for it: up to 15% off its yard, up to 15% more pay, and a priority contract once it trusts you. Abandoning its work costs standing.
- **Claim wrecks.** After a victory, tow home a defeated Scrapjaw, Revenant or Seraph and refit it for a Navy helm (650–800 requisition, joins in reserve damaged), then fly it like any other ship. Impound Thorne's Scrapjaw, the Widow, if he surrenders.
- **Officers for hire**, one at each starbase, each with a new battle command (Rally the Crew, Overcharge, Hull Patch, Burn Hard, Jamming Field). Assign who serves at each post on the Officers screen; the rest wait in reserve.
- **Codex** of ships, factions, people, places and a captain's guide, opening as the campaign reveals them.
- **Ships and their captains.** Human enemies fly named ships (Corsair raiders like the *Gallows Bird* or *Saltjack*, Ash Fleet warships like the *ASF Cinderhawk*; Vex flies the *Blackwake*, Sable the *ASF Mourner*, Thorne the *Widow*, Halloran the *ASF Pyre*). Each named captain always flies the same ship. The target panel shows the ship with the captain under it, and the end screen announces the ship destroyed. Under that it says what became of the captain: escaped in a lifeboat (30%), escaped gravely wounded (20%), killed (35%) or missing (15%). The story fixes a few fates: Halloran dies at Grimhold. The after-action report lists every captain's fate. Machines and the Wraith are their own ships, with no captain.
- **Rivals.** A named bounty target or ambusher may spool a jump drive below a quarter hull. You then have 14 seconds to stop them, and if they get away the job pays half. They come back later in their own space, refitted against how you fought them (the shield facing you broke doubled, hardened shields against a lance, plated hull against guns, then new gunners and tuned drives). They hail you with what they remember, and a wanted poster goes up at the nearest starbase. A captain who escapes a sunk ship becomes a rival too, in a lifeboat or gravely wounded: they come back in a new ship (the *Second Chance*, the *ASF Rekindled*) with a hail about the one you sank or the burns ward you put them in. At most three rivals are at large at once; beyond that, a captain who gets away just disappears into the Reach. Kill one for a 300-requisition bounty and the *Old Score Settled* medal (a returning rival does not survive their ship). Kora Vex becomes one if the Peregrine escapes Kestrel with her still alive or if she gets out of the Blackwake, and Commander Sable if he gets out of the ASF Mourner. Rivals are listed on the Officers screen and in Intel.
- **Jump-lane events.** About one journey in four brings an event on the lane: a distress beacon, a dead frigate, a smuggler, grumbling below decks, a refugee liner, a machine probe, spores on the hull, a Navy tender, an ion storm, a rumour about a rival, an escape pod, a salvage race, a hospital ship. Each is a choice. The outcomes can cost or pay requisition, hull, torpedoes, standing or ground on a front, give officers experience or wound them, and a few are traps that end in a fight.
- **Bridge casualties.** When a badly damaged flagship (below 55% hull) takes a heavy hit, the bridge can be hit: an officer is wounded and their command is out for 30 seconds while the medics work. A wounded officer keeps serving, with their command at 60% strength and a 40% longer cooldown, until the wound heals after three engagements or is treated in a starbase sickbay (120 requisition, on the Officers screen or in the shipyard). An officer who goes into battle wounded and is hit again is killed. Navy Command posts a replacement ensign with the same command to a dead regular's post. A hired officer's post goes back to its regular. The fallen are remembered on the Officers screen and in Intel. There is no ironman mode: the three save slots work as before.
- **Battle honours.** Every ship keeps a service record (engagements, victories, damage dealt, times disabled) and kill marks for the ships she finished, including named kills. Thirteen medals are won for feats in a single battle: *Iron Hull*, *Last Stand*, *Bare Hull*, *Gunlayer's Star*, *Torpedo Ace*, *Lancer's Mark*, *Giant Killer*, *Against the Odds*, *Swift Sword*, *Old Score Settled*, *Shepherd's Crook*, *No One Left Behind* and *Ramming Speed*. Six of them unlock paint schemes (Parade ivory, Ash black, Cobalt, Frontier olive, Crimson, Gilded) that show in battle and in the shipyard. *Service record* and *Paint* are on the shipyard's ship panel.
- **Character portrait overhaul:** twenty named bridge officers, recruits and enemy commanders now have distinct cinematic portraits, plus five stable faces for procedural replacement officers and recurring rivals. A [25-face WebP atlas](img/commanders/portrait-atlas-v2.webp) provides 180 × 225-pixel tiles in every portrait renderer: officer dossiers and lists, mission briefings, hails, after-action reports, casualties and rivals. The previous sprites, SVGs and atlas remain as fallbacks and concept art. Harlan retains his existing full-resolution admiral portrait.
- **Three save slots** and a **difficulty** per campaign (Ensign, Captain, Admiral): enemy skill, hull and damage, ambush rate and pay. **Saves** on the campaign bar switches, starts or deletes campaigns.
- Jumps are free, but routes through hostile space can be **intercepted**: fight for salvage, or try to break away (fast hulls and healthy engines get away more often).
- Persistent campaign save in browser localStorage (key `broadside-campaign-v1`): selected flagship, progress, decisions, hull condition, critical subsystem damage, surviving torpedoes and requisition.
- **Battle openings.** Fights no longer always start nose to nose. Each battle opens one of six ways, turned to a random heading on a freshly laid asteroid field: *head-on* (the old start, now the exception, and closer than it was: see *A shorter run-in* below), *crossing* (the enemy passes across your bow, side-on), *running battle* (side by side on the same heading, two kilometres apart), *ambushed* (they come out of the lane on your quarter, already closing; most interceptions open this way), *out of the rocks* (the enemy lies hidden in a cluster of big asteroids ahead, off the plot and with its guns cold, until you close to about two kilometres, hit it, or half a minute passes) and *jump-in* (you hold the field alone; six to thirteen seconds later they drop out of a jump at a bearing nobody can call). The bridge calls each one. Escorts, station defences and pursuits keep their fixed geometry, the tutorial battle and act finales never hide or delay the enemy, and four story operations choose their own (the Cinder Wake crossing, Ghost Frequency jumping in, the Quiet Relay's pickets in the rocks, an ambush at Nex). `crew/openings.js` holds the openings.
- **Mid-battle twists.** About one battle in three takes a turn partway through: *enemy reinforcements* jump in on the far side from the lead, a *Navy ship* drops out of the lane to fight beside you (sooner if you are in trouble) and takes escort orders, an *ion storm* stops every ship's shields recharging for twenty seconds, the enemy lead suffers a *reactor breach* that drops all its shields for twelve, or a beaten pirate or renegade captain, alone on the field, *offers to surrender*: press Y within ten seconds to accept (a win, with the ship to claim), or keep firing to refuse. Act finales, station defences, pursuits and the tutorial have no twists; a skirmish can have only the storm and the breach. `crew/twists.js` holds the rules. Battles opened with `?sim` (the tests and the balance tool) keep the old head-on start with no twist unless `?opening=<id>` or `?twist=<id>` asks for one.
- Battles are staged from data: escorts to a jump beacon, timed holds, forced surrenders, two-ship pincers, station defences in waves and pursuits, for story operations and generated work alike.
- **A coached first battle.** A new campaign's first fight walks through the controls one step at a time (throttle, rudder, shields, power, broadsides, officers) while the enemy holds its fire; each step finishes when you do it. Skip it from its panel, or replay it in your next battle from **Intel**.
- **Shipyard** (works while docked) with a fleet column to pick a ship, showing the selected ship's 3D model side-on, with its seven systems (engines, hull, reactor, broadsides, forward weapon, shields, torpedo bay) as slots tied to their hardpoints and battle condition. Each system has three permanent **upgrades** to buy with requisition (21 in all, 260–450 each); they apply in every campaign battle, alongside any boss trophies. Hull overhaul, emergency repairs and torpedo resupply are here too.
- **Officers** screen with each bridge officer's dossier, battle command (key, cooldown, effect), service record and field reports, plus the enemy commanders identified so far. Officers start at the bottom of their career (ensigns, and a petty officer for the engineer) and gain **experience** in every engagement, more for each command you give them; each promotion, up to Captain, makes their command stronger and its cooldown shorter, and **Intel** for campaign clues and branching narrative decisions.
- Completing a story operation unlocks the next. A loss tows the flagship to the nearest starbase, damaged but recoverable, rather than deleting the save.

The grand campaign's four milestones are in: acts and starbases, the three-ship fleet, the act finales, and the depth features (reputation, claimed hulls, officers for hire, codex, save slots and difficulty). Each region has its own generated 3D battle environment and nebula lighting. Named officer combat abilities (keys 5–9), cycling hostile targets (J), and multiple-contact tactical plots are playable. Full WebGL campaign QA and tuning are still required. See the [adversarial design review](docs/ADVERSARIAL_REVIEW.md) for the ranked problems, fixes and manual QA checklist. `campaign.html` supplies the strategic UI, and `index.html?encounter=1` stages the battle it saved (`crew/campaign-data.js` holds the campaign's data).

See [Campaign design and technical notes](docs/CAMPAIGN.md) for current architecture, known limitations and roadmap.

## Play

Open `index.html` through any static web server (modules and model loading do not work from `file://`):

```sh
npx serve .
# or
python3 -m http.server 8000
```

### Controls

| Key | Action |
| --- | --- |
| W / S | Engine telegraph up / down |
| A / D | Rudder (stays where you leave it) · X centres it |
| R / F | Climb / dive |
| Shift (hold) | Afterburner: about 7 s at 1.7× top speed, refills in about 22 s; widens the turn and halves shield regeneration while burning |
| Arrow keys | Reinforce the fore, aft, port or starboard shield (same arrow again balances) |
| 1 / 2 / 3 | Move reactor power to engines / shields / weapons · 4 splits evenly |
| Q / E | Fire port / starboard battery |
| Space | Forward weapon: dorsal turrets (Bastion), spinal lance (Halberd), bow battery (Sabre) or siege cannons (Warden) |
| T | Torpedo |
| B | Batteries free: guns fire automatically when loaded and in arc |
| J | Cycle enemy targets (campaign battles) |
| U / I / O | Escort orders: focus my target / defend the flagship / engage freely (campaign battles with escorts) |
| H | Hold / resume an escorted convoy (escort missions; also an on-screen button) |
| Y | Accept a surrender when an enemy captain offers one (campaign battles) |
| 5 / 6 / 7 / 8 / 9 | Bridge officer abilities (campaign battles) |
| Drag / wheel | Orbit / zoom the camera · C looks toward the enemy |
| Tab | Enlarged tactical plot |
| G | Cycle graphics quality · P pause · M sound effects on/off · N music on/off |
| M (campaign screens) | Ship ambience on/off (also the speaker button in the top bar; remembered in this browser) |

### Hit feel and the kill cam

- **Battle openings**: a campaign battle opens on a few letterboxed shots before anyone fires. The camera starts on your flagship while an officer says a line for the job in hand (a story operation's lead officer gives their briefing line). It then cuts to the enemy lead, with its name, class and captain and the captain's hail, or a silence: the Wraith never answer, and some Corsair and Ash Fleet captains don't either. Last comes whoever is on your side (the convoy, the station, an escort or an ally) with a word from your first officer. Ships hold their course and fire, shields go up as it ends, and any key or click skips it. Act finales keep their boss entrance.
- **Damage numbers** rise off the ship you hit: blue while the hit lands on shields, amber once it reaches the hull. Hits in quick succession add into one number that grows, so a full broadside reads as one total. Crippling one of the enemy's systems shows as a red tag (*Engines crippled*).
- **Hit pauses**: heavy blows (torpedoes, siege cannons, a whole broadside landing, the lance first biting, an enemy shield facing collapsing) freeze the battle for a few hundredths of a second, with a small zoom punch. A collapsing enemy shield also bursts in blue sparks where it failed. Your own guns rock the camera as they fire.
- **Kills**: a kill mid-battle drops briefly into slow motion. The kill that ends a battle starts the **kill cam**. Letterbox bars close in, the instruments fade and the battle slows. The camera films the wreck in three cuts: close on the burning hull, over the victor's shoulder, then wide for the reactor blast, which throws out a shockwave ring and debris. Any key skips to the results. Sound is muffled while the battle is slowed.
- Both can be turned off on the title screen's **Graphics** page (*Battle openings, kill cam, hit pauses and slow motion*; *Damage numbers*). They only change how fast battle time runs on screen, so the tests and the balance tool, which step the battle directly, are unaffected.

### Seeing the fight and the place

- **Gun camera.** A small window under the enemy panel films the current target through a long lens from your line of fire, so the ship you are fighting is more than a bracket at three kilometres: you see its shields flare, the facing it shows you and the hull burn. It follows the target you cycle to with **J**, shows *No contact* while the enemy is hidden or yet to jump in, and is left out on short or narrow windows. The scene is drawn a second time into a 464 × 200 target every other frame (every third on Low).
- **A quieter HUD.** The systems list shows only what is damaged or under repair (a healthy ship reads *Systems · all nominal*), each weapon is one bar with its name and state on it (*In arc*, *No arc*, seconds left on the lance's charge), and the point-defence line appears only while it is engaging something.
- **Nothing on top of anything else.** Range, the objective, twists, the boss bar, messages and warnings stack in one column at the top centre. The five officer commands are a slim row above the helm, transmissions appear over the tactical plot and tips over the weapons panel. `tests/browser/hud.mjs` measures the panels for overlaps from 1024 × 768 to 1920 × 1080.
- **Retry battle.** A lost campaign battle can be flown again from its end screen. The save goes back to how it stood when the battle began, so the 100 requisition, the damage and any casualties are undone. *Return to campaign* accepts the loss, as does closing the page.
- **Where you are.** A campaign battle's opening shots carry a place card: the region and its scenery, the system's name and a line about it. On the campaign side every system has its own code-drawn view on arrival (`campaign/places.js`): lit worlds and orbital yards in the Core, rock belts in the Kestrel Verge, an ember sun and a cracked cinder in the Ash Marches, wrecks in the Red Narrows, relay rings and node lattices in Halcyon, tendrils and spores in the Harrow Expanse. The system's id seeds the details, so a system always looks like itself.
- **How it sounds.** Each region has a quiet synthesised bed (`crew/soundscape.js`: a few low tones, a band of noise that swells and fades, a far-off ping in machine space) under the battle music and under the ship ambience on the campaign screens. It follows the music switch (**N**) in battle and the ambience switch (**M**) on the campaign screens. These are generated in the browser, not recorded tracks. On the campaign map the bed plays without its noise band, which read as hiss over the ship's hum.
- **What sank you.** A lost flagship's end screen says which shield facing failed first and when, which weapon did most of the hull damage and through which side, with one line of advice for that weapon.
- **A shorter run-in.** A head-on meeting in a skirmish or an ordinary campaign fight now starts about 3.7 km apart with both ships at 70% speed, instead of 5.4 km at half speed. The coached first battle, act finales, escorts, station defences, pursuits and `?sim` runs keep the long approach.
- **A new captain's map.** Until the first operation is won, the sector map leaves out the key, the front strip and three of the selected system's facts (control, region front, holding); they appear after that first victory.

## Tests

- **Rules** (no browser needed): `node tests/<name>.test.js` for each file in `tests/`. They cover the campaign data, fleet, boss, defence and pursuit objectives, the war and story, experience, upgrades and trophies, the shared ship table, the tutorial, environments and a syntax check of both pages.
- **Browser suites**: `tests/browser/` drives the real pages in headless Chromium with software WebGL. It covers a whole campaign loop fought for real (map → battle → save → map, nothing injected), the map, officers, starbases, the fleet, bosses, campaign depth, the war, skirmish, the shield look, hit feel and the kill cam, and the tutorial, boss entrances and trophies, defences and pursuits, about 270 checks in all, with screenshots saved to `tests/browser/out/`. Set up with `npm install --no-save playwright three@0.169.0 && npx playwright install chromium`, then run `node tests/browser/run.mjs`, or name suites to run only those (`node tests/browser/run.mjs war bosses`). The suites start their own web server and serve three.js from `node_modules`, so no network access is needed.
- Both run on every push to `main` and on pull requests (`.github/workflows/campaign-checks.yml`).
- **Balance**: `node tools/balance.mjs [--runs 4] [--only 8,9,10] [--quick] [--contracts 3] [--convoy a2-lifeline]` has the AI fly the flagship through every story operation and finale (or generated contracts, or whole convoy runs with damage carried), faster than real time, and writes win rates to `docs/balance-results.json`. See [docs/BALANCE.md](docs/BALANCE.md) for the targets and the last tuning pass.

## Performance

The title screen's **Graphics** page has Low / Medium / High presets, an optional frame-rate meter, and an option to lower the render resolution automatically when frames run long. The main costs are kept down by:

- baking the nebula and planet into a cube map once instead of shading them every frame;
- capping render resolution per preset and blurring the glow at screen-pixel resolution;
- drawing all shells as three instanced batches;
- updating and uploading only the live part of the particle buffers;
- redrawing the tactical plot and HUD panels about 12 times a second, writing to the page only when a value changes;
- compiling every shader before the battle starts, and avoiding per-frame allocations in the hot paths.

## Project layout

```
index.html      the battle page (three.js 0.169 from jsDelivr via an import map)
campaign.html   the campaign page; its script is split across campaign/ (core, map, places, board, shipyard, crew, reports, ship-view)
crew/           shared modules: ship table (ships.js), campaign data, fleet objectives, crew, upgrades, codex, tutorial, region sound (soundscape.js)
tests/          rule tests (Node) and browser suites (tests/browser, Playwright)
tools/          balance testing (balance.mjs), the jump clips (jump-film/), prologue sound and stills
docs/           design notes, balance notes, and the art and voice still to make (ART-BRIEF.md)
img/            title screen art and portraits (img/commanders/ for painted commander portraits)
music/          title and battle music (.mp3, looped)
video/          the prologue's one filmed shot and the jump clips (.webm and .mp4)
voice/          spoken bridge alerts (.mp3)
models/         ship models (.glb, meshopt-compressed, textures as WebP)
sfx/            sound effects (.mp3)
vercel.json     cache headers for art, models, music and sounds
```

## Deploying to Vercel

Import the repository in Vercel and keep the defaults: framework preset **Other**, no build command, output directory the repository root. Every push to `main` redeploys.

## Assets

- Ship models were generated with Tripo, then simplified to about 65k triangles each and compressed for the web (meshopt geometry, 1024 px WebP textures) with glTF Transform. The Revenant, Sentinel, Pyre, Arbiter, Thrall, Bloom-Mother, civilian transport and defence station were supplied by the project owner from a larger generated set; they were turned bow-forward, centred and scaled to unit length, and the station had floating debris cut away. No hull borrows another's model any more.
- A page loads only the models it can show. A campaign battle loads the hulls its encounter can field (your fleet, every class it names, its convoy or station, matching support ships and reinforcements), so a fight usually starts after four or five models instead of all fifteen; the title and skirmish pages leave out the seven campaign-only hulls. A ship spawned from a hull nobody foresaw gets its model as soon as that loads.
- The jump clips (`video/jump-<hull>.webm` and `.mp4`, one for each hull a captain can fly) are rendered from those models by `node tools/jump-film/render.mjs [hull ...]` (Playwright, three.js 0.169.0 and ffmpeg). Run it again for a hull whose model changes, or for a new flyable hull; a hull without a clip jumps with the countdown and card alone.
- Spoken bridge alerts were generated with ElevenLabs (voice: The Rock, from the Broadside collection): `shields-down`, `enemy-shields-down`, `missiles-inbound`, `torpedoes-inbound`, `mines-detected`, `hull-critical`, `torpedo-away`, `afterburners`, `brace`, `battle-stations`, `enemy-destroyed` and `ship-lost`. To add a line, put its .mp3 in `voice/`, add its name to `VOICE_LINES` in `index.html` and call `Voice.say` with it.
- The title screen art and both music tracks ("Weightless Descent" on the title screen, "Untitled" in battle) were supplied by the project owner. The music was re-encoded at 128 kbps.
- The afterburner roar (`sfx/afterburner.mp3`, credited to freesound_community) and the ship ambience on the campaign screens (`music/ambience.mp3`, "Deep Space Travel Ambience 03", credited to fronbondi_skegs) were supplied by the project owner. The ambience was trimmed and crossfaded end to start so it loops without a seam, and both were level-matched and re-encoded at 128 kbps.
- Every weapon's sound comes from the supplied pack, pitched differently per weapon. Sound effects come from a sci-fi weapon sound pack supplied by the project owner. The original file names credit universfield, rescopicsound, magiazzz, soundreality and freesound_community; check those creators' licence terms before publishing the game widely.


### Artwork and audio status

**Eight photoreal character images have been generated and integrated** into the game via one optimised WebP atlas at `img/commanders/photoreal-atlas.webp` (4 columns × 2 rows, each in-game tile 96 × 120 pixels). `crew/personnel.js` and `crew/personnel.css` select each character independently. The earlier SVG illustrations remain as fallback/source art. Full-resolution masters were generated separately but are **not committed** to this repository; for future high-resolution dossier use, export individual 768 × 960 WebP files as specified in the [art brief](docs/ART-BRIEF.md).

- **Photographic portrait subjects included in the atlas** (all eight portraits are stored together in `photoreal-atlas.webp`): Adeyemi, Fenn, Osei, Marlow, Achterberg, Halloran (Act I finale), VIGIL (Operation 6), and the Choir (Operation 7). The eight individual `.svg` files are the earlier illustrated concept art, not the photoreal sources.
- **Harlan's voice is recorded**: all 13 transmissions were generated with ElevenLabs (voice: The Clay Jockey, from the Broadside collection) and live in `voice/`: `harlan-1.mp3` to `harlan-9.mp3` (after each story operation), `harlan-act1.mp3` to `harlan-act3.mp3` (act briefings) and `harlan-end.mp3` (the ending). Each clip is softened (less 2–3 kHz bite and top end, a touch more chest) and has a low engine hum, made from `sfx/engine.mp3`, laid under it so the transmission sounds like it comes from a ship. The lines are in `NARRATIVE` and `ACTS[].briefing` in `crew/campaign-data.js`; if one changes, its clip needs recording again.
- **Every ship model from the brief is in**, the Bloom-Mother last (December 2026). Prompts, sizes, file names and Harlan's script are in [docs/ART-BRIEF.md](docs/ART-BRIEF.md).


### Fleet balance test (October 2026)

A [focused AI-pilot comparison](docs/BALANCE_FOCUSED_2026-10-25.md) across four ship classes and one-, two- and three-ship fleets showed excessive automated escort firepower. NPC escort damage is now 55% of nominal class damage; your flagship remains at 100%. The revised simulation supports more demanding combat but is **not human WebGL playtesting**, and the Arbiter remains a difficult outlier. Headless comparison commands and results are documented alongside the earlier balance baseline.

### Fleet combat feedback

Escorts now explain their target choice in battle (focus, cover, intercept or nearest threat). Battle-end statistics and campaign after-action reports show each escort's damage dealt, damage absorbed and whether it was disabled. The Halberd's spinal lance now displays how many degrees its target is off the bow or whether it is out of range. `tools/balance.mjs` also records ship accuracy, lance damage and the share of charged-lance time spent aligned with a target; these diagnostics should guide human playtests before modifying ship damage.

### Bridge officer commands (campaign)

During campaign battles, the row above the helm activates five named officer abilities with mouse or keys **5–9**: Brace (restore directional shields), Target Solution (+12% outgoing damage for 14 seconds), Damage Control (repair the worst subsystem and suppress one fire), Evasive Pattern (reduce incoming damage for 12 seconds), or Threat Scan (reveal enemy weaknesses). Cooldowns and transmissions are displayed in combat. The campaign map offers portrait dossiers and commander-to-commander mission briefings.
