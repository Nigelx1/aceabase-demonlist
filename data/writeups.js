"use strict";
// -----------------------------------------------------------------------------
// DEMON PAGE WRITE-UPS - a short write-up about each level on the list, shown
// on its demon page (demonlist/demon.html) under the in-game description, in
// the same box a Grind page's write-up uses (static/js/demonlist.js; Nigel,
// 2026-10-31). Hand-written and EDITORIAL: no tool writes this file.
//
// Keyed by the level's Geometry Dash id, as a string, in list order:
//   "86084399": {
//     "text": "One paragraph of plain text (the page escapes it - no HTML).",
//     "source": "Geometry Dash Wiki",
//     "url": "https://geometrydash.wiki.gg/wiki/LIMBO"
//   }
// The page shows the text, then "via <source>" linking the url.
//
// To add one: a new entry with all three fields, the url pointing at the page
// the facts came from. A level with no entry here shows its Grind write-up
// (data/goal-levels.js `writeup`) when it has one - don't copy that in; an
// entry here would replace it. tools/test-functions.mjs checks that every key
// is a level on the list, every entry has its text, source and url (no "<"
// anywhere), and none repeats a Grind write-up.
//
// Voice: one paragraph - a short hook, who made and verified it (and when), how it plays, its standing only as dated history (no current position, "currently" or numbers that go stale); extremes ~60-110 words, insanes ~40-90; plain American English, " - " as the dash, no emoji, every fact from the source it cites.
// -----------------------------------------------------------------------------

window.WRITEUPS = {
  "86084399": {
    "text": "FOCUS, it flashes on a black screen just before the drop. MindCap's megacollab, co-hosted by Djoxy and set to NightHawk22's Isolation, glows neon indigo and blue, turning red near the end, and it's built on memory: fake spikes, invisible orbs, decoy routes and moving platforms. Its finale shuffles eight keys like a cups-and-balls game - lose track of the right one and you fall onto the spikes. BGram verified it in November 2022 after 109,490 attempts. It won Best Demon Megacollab at the 2022 Geometry Dash Awards, and GDToday's list of the 100 greatest levels of all time ranked it #2.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/LIMBO"
  },
  "58161496": {
    "text": "A spirit of darkness, released. The sequel to Allegiance, third in the Dedication Series by nikroplays, plays a lot like it but harder: tougher timings, tighter gaps and much of the screen swallowed by darkness, through a barely visible ship and ball, a fast drop full of portal and speed changes and an extremely tight swing copter. Its name - misspelled on purpose - and its song, The Living Tombstone's Grim Grinning Ghosts, both play on revenants, the dead who return. EndLevel, Aquiver and Wooshi all had the verification before rori, who beat it in November 2019, days after dying on its final triple spike at 98%.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/Renevant"
  },
  "55624478": {
    "text": "Twilight of the gods, three minutes long. knobbelboy and Xaro's 14-creator megacollab took three years to build and was meant to be harder than Yatagarasu. It swings from half-speed timings to quadruple-speed drops through dark caves that shift from icy blue to purple and red, with a creepy grinning face flashing through Rustam's part. Zephal was announced as the verifier but dropped it, and backup Technical beat it in May 2019 - on a stream where he also died twice at 98% and four times in Darwin's part near the end. It placed #6 on the Demonlist that June.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/Ragnarok"
  },
  "64175406": {
    "text": "The challenge behind Final Destination. icedcave put this cube challenge up on his account in 2020, set to Tree Palm's Her Name Is Yubin Lady, then built it out into a full version, Final Destination: a pink-and-black extreme over three and a half minutes long that includes a nerfed take on Silent clubstep's '8 Jumps of Hell' and was verified by telepracity on December 29, 2020. Final Destination's sequel, FINAL FANTASY, went up on telepracity's account. SeptaGon7, known for his progress on Silent clubstep, has beaten the challenge.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/Final_Destination"
  },
  "79997992": {
    "text": "Nothing but the robot. Kiba's minimalist extreme never leaves one game mode, built on precise spike-corner jumps and orbs that need a double click - or, at 74%, a triple. A half-speed mini-robot crosses a pale, dreamlike first half to Creo's Slow Down, then the screen fades through white to black for a faster, darker second half, and near the end your robot vanishes as the level fades out. Moosh and MrSpaghetti both gave up the verification before Eiruni (now kiseta) finished it in May 2022, and that June it became the first Demonlist level with only robot gameplay.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/Shardscapes"
  },
  "68908396": {
    "text": "Welcome to icy hell, says the description. Published by TrueParadoxTeam, this collab set to cYsmix's Fright March has you escaping a collapsing cave high up in the frozen mountains, and it was one of the hardest art-style extremes of its time. Its gameplay is known for a wide array of gimmicks and structuring quirks - double clicks throughout, the final wave and the iconic toggle orb ship at 64%. Verified by khrizmass in May 2021, it entered the Demonlist at #20 that June, and npesta beat it for EricVanWilderman's 12 Demons of Christmas in 2023.",
    "source": "AREDL",
    "url": "https://aredl.net/list/68908396"
  },
  "68688849": {
    "text": "Sonic Wave, redressed for 2.0. After his infamous 98% on his own buffed Sonic Wave in 2016, Mefewe had FunnyGame and Serponge decorate a remake for him to verify, originally called Alter Sonic Wave - but he never got past 55%, and it sat mostly dormant for five years. Moosh finally verified the official, Serponge-approved version on April 28, 2021, and it was rated Epic the same day. Under its new teal, blue and purple look, the gameplay is virtually Cyclic's original, set to F-777's Sonic Blaster, and it entered the Demonlist just above Sonic Wave itself.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/Sonic_Wave_Rebirth"
  },
  "28220417": {
    "text": "The crow that closed out 2.0. Riot and Viprin's hell-themed megacollab, named for a three-legged crow of Japanese myth and set to GLS's Flawless Wings of Yatagarasu, is three red-and-black minutes of stress and chokepoints - in Michigun's part you have to jump right after a triple spike, or the crow itself drops on you with a caw from the music. Riot and Surv both quit verifying it before TrusTa took over, nerfed it and finished it in January 2017 after 50,000+ attempts. It debuted at #1, though only briefly, and days later RobTop released 2.1 with the new Extreme Demon rating.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/Yatagarasu"
  },
  "72082021": {
    "text": "Death Moon, turned extreme. Yakimaru and Terron's remake of FunnyGame's influential 1.9 hell level runs on the same SoundHolicK song and burns red and black from start to finish, with long, zigzagging wave sections through sawtooth corridors and gears. It began as a fun project for the two of them. knoeppel kept putting off the verification after losing motivation, then added some nerfs of his own and beat it in 6,675 attempts, posting the run on August 1, 2021 - the second wave, he said, wasn't the hardest part, but it was definitely the most chokeable. The ending spells out all three names in red pixel letters.",
    "source": "knoeppel's verification",
    "url": "https://www.youtube.com/watch?v=ewvGLBX4ee4"
  },
  "27580467": {
    "text": "Built on timings, drawn in gray. SrGuillester made the layout and AZuLer4 decorated it with outlines of towers, chains and stars over black, set to Xtrullor's Hate Everything. The pace is slow, but the timings are extremely difficult from the opening ball onward, with an infamous ship corridor of gravity portals at 70% and a memory-based mini-cube section near the end, and players often compare it to Acropolis. SrGuillester verified it on a Periscope stream in December 2016, and when the modern Demonlist launched on Pointercrate that January, Hatred was #7. Its official sequel, DEATHWISH, was verified by Wooshi in March 2025.",
    "source": "AREDL",
    "url": "https://aredl.net/list/27580467"
  },
  "33387622": {
    "text": "The Sonic series goes out at quadruple speed. After fans complained about HyperSonic, Viprin brought back Supersonic creators like Ggb0y, Xcy-7, Sumsar and Jeyzor for this fourth and final Sonic level, the only XL one, and most parts run at quadruple speed, as many had asked. There's Viprin's memory ball, where your icon flickers in and out of sight, Rustam's dual-cube section with Sonic the Hedgehog art, and an intimidating quadruple-speed dual by Jeyzor near the end. Combined verified it in May 2017, and it entered the Demonlist at #7 two days later. Called anticlimactic at first, it's now seen as balanced throughout.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/SubSonic"
  },
  "26133601": {
    "text": "Immortal, in Greek - and hellish in red and black. Exenity, Herzilo and Gaero's level, set to Dimrain47's The Falling Mysts, packs its first half with a wave of ridiculously tight spaces and invisible gravity and dual portals, then warns 'Death is Near...' over a straight-fly. The drop brings triple-speed mini-ship and more tight waves, including an infamous dual wave around 70%. Aurorus claimed he verified it in November 2016 after over 40,000 attempts and called it harder than Bloodbath, and it was placed at #1 above Sakupen Hell - but his run was hacked. Sunix and knobbelboy posted the first legitimate completions a day apart that month.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/Athanatos"
  },
  "35448603": {
    "text": "The level that went through verifier after verifier. Manix648 and LazerBlitz's spiritual sequel to A Bizarre Phantasm is mostly blue, black and white, set to Goukisan's Betrayal of Fear, with rows of teeth beside 'Pierce through all matter,' a 'Take a break' eclipse and its best-known part, a tight UFO in front of a black hole. Once an upcoming top 1, it passed from Quantum to DuaL KiKi, TrusTa, Sunix and Combined until Manix648 had RicoLP nerf it to get it out. RicoLP verified it in July 2017; Manix648 guessed top five, but it debuted at #23 two days later. MostDefinitelyAlbert verified the unnerfed version in March 2024.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/Blade_of_Justice"
  },
  "59933468": {
    "text": "Four and a half minutes, mostly orange. Manix648 canceled his original 2.0 Fusion Z, the last of his Fusion series, when he quit the game; the version that got rated is a 1.9-style remake he hosted with more than a dozen other creators, among them Platnuu, Xcy-7, Surv, Bianox, Terron, Xaro and LazerBlitz, published on PlebKingdom's account. Set to Xtrullor's Corrosive, it's long, intense and full of duals, and six of its parts are Manix648's own. LeslieDB, credited in-game as LuigiDB, balanced and verified it on stream in February 2020, then nerfed it and verified it again that November in about 1,200 attempts.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/Fusion_Z_(PlebKingdom)"
  },
  "48175126": {
    "text": "'Remember 1.9?' the level asks, 7% in. Herdys built the layout, then he and Zafkiel hosted it as a fully decorated megacollab and partial tribute to 1.9, with a creator contest to bring in unknown builders. Nearly four minutes long, fast-paced and glowing, it's packed with callbacks - Nine Circles, Windy Landscape, Death Moon and Fire Aura styles, a giant Proximity logo, a spinning 'LAZORS!!1' - and ends on a white Skrillex silhouette. Dorami verified it on stream in August 2018 after two weeks and 3,873 attempts, calling it legendary, and it entered the Demonlist at #51 that September. DoSh7t bug-fixed and nerfed it in 2021.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/Idols"
  },
  "89976481": {
    "text": "A tribute to Lit Fuse. Fafenel spent ten months on it, his original description says, and set it to Cacola's Lit Fuse, the song KrmaL's rainbow-decorated level of the same name was built around. It opens on a dark city skyline under a purple sky, strewn with rainbow blocks and yellow stars, then settles into long, slow-paced ship stretches through color-shifting glowing pillars and rainbow-ringed tunnels. DraxitIII verified it in April 2023 in 1,450 attempts, calling the atmosphere insane, and it was rated later that month. LastPrismAlex verified an update and beat it for EricVanWilderman's 12 Demons of Christmas later that year.",
    "source": "DraxitIII's verification",
    "url": "https://www.youtube.com/watch?v=kqhzFWqIAxA"
  },
  "24301797": {
    "text": "Up from the city, into the clouds. KrmaL's solo level, set to Hinkik's Time Leaper, runs through a night city - '2.1 soon...' billboard and all - goes dark for a first drop you can barely see, passes through rain and finishes with a hard dual among rainbows and clouds, with five precise straight-flys along the way. He verified it live in August 2016, admitting the object limit cut some ideas short, and later had to verify it again. It's credited with popularizing Time Leaper and Hinkik, entered the Demonlist at #47 in January 2017, and has swapped between extreme and insane more than once.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/Falling_Up"
  },
  "30219145": {
    "text": "The first Epic-rated extreme demon in the game. Viprin hosted this third Sonic level, the sequel to UltraSonic, with eleven other creators. After a blue, mechanical opening, Manix648 crams a robot, ball, cube and spider into four seconds, Rustam slows to half speed in a purple part with one of his detailed skulls, and Viprin builds a ball maze strewn with fake orbs before Terron's tilted, color-flashing finale. Combined verified it in February 2017 after about 3,000 attempts, plus some 500 on a copy he lost, and it entered the Demonlist at #27 the next day. Its gameplay drew some praise; its decoration was called outdated.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/HyperSonic"
  },
  "71728635": {
    "text": "Second choice, first verification. Canonlaw, Haidenn, CarlosArt16, s3batr0nic and GTrap hosted this 2021 megacollab, which glows neon purple and gold against black to DMDOKURO's Unholy Insurgency, a track from Terraria's Calamity Mod. With the original verifier not playing it, the level went to backup verifier Easterbuny, whose first verification went up four days later, in July 2021, after 3,000 attempts and a worst fail at 91%. Easterbuny called it super fun, extremely consistent and harder than Acu, but not by much, and its gameplay was memorably well received for its time.",
    "source": "AREDL",
    "url": "https://aredl.net/list/71728635"
  },
  "69010770": {
    "text": "The darkness lingers again. JonathanGD's remake and sequel of his Dark Travel missed its GDS Creator Contest deadline in July 2020; all told, 13 months and more than 140 building streams went into this Epic-rated, six-minute level of over 300,000 objects. It roams from a windmill, a minecart ride and a chase by fireball-spitting monsters to a block-pushing factory, glitching red ship parts and a rainbow dual, likely its hardest stretch. Die to the small spike at 99% and the closing 'GG' becomes a red 'BRUH'. JonathanGD verified it himself in May 2021, his first fully solo extreme, and it won Best XL Demon at the Geometry Dash 2021 Awards.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/Dark_Odyssey"
  },
  "81257586": {
    "text": "Light mode, all the way up. Anya21's level, just over a minute long, runs through white backgrounds washed in pastel pink, blue, green and yellow, broken up by a stretch of neon outlines on black - its original description joked about life before dark mode. The gameplay is fast and flowing, set to Geoxor's Virtual. Gokill verified it in June 2022 on a verification streak, fixing a few spots and hitboxes along the way and guessing it would be an easier extreme; it was rated and featured that July, and the description now credits a later update to Seuni.",
    "source": "Gokill's verification",
    "url": "https://www.youtube.com/watch?v=6L8bv6odUmY"
  },
  "3979721": {
    "text": "Hell, part one. Ggb0y's red, orange and black 1.9 level, heavy on ship and wave, became the hardest demon in the game the moment it came out in January 2015 - though its creator, unable to beat it in a reported 80,000 attempts, had hack-verified it. Cyclic's April 2015 win was clouded by his hacking confession, so Giron, on May 14, is considered its first legitimate victor. In 2.0, Ggb0y buffed the ships and added an 'extra death' and three coins, and Riot verified the update on stream in January 2016. It ends on a hall of fame and Ggb0y's apology, and opened the Apocalyptic Trilogy, before Bloodbath and aftermath.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/Cataclysm"
  },
  "119259720": {
    "text": "Pink, purple and full of hearts. NoobyPro27 never expected the layout to be decorated until Kivixi reached out and hosted it as a megacollab - about 20 creators, extra-bright flashes and a remix of Au5 and Nytrix's Always in a Nightmare. The gameplay is intense and learny, especially the duals, and near the end you must collect eight heart shards to finish. Zeronium verified it in May 2025 on his first attempt from 0%, rating it 10/10 for enjoyment and placing it as an Insane Demon. Rated Legendary about a week after release, it was nominated for Best Extreme Classic at the Geometry Dash Awards 2025.",
    "source": "AREDL",
    "url": "https://aredl.net/list/119259720"
  },
  "61079355": {
    "text": "Sharp by name. neigefeu named it for the Latin root of acupuncture and acute, built it alone in about five weeks and 150 hours, verified it in three days and 18,361 attempts and published it on April 22, 2020. Bold colors and outline-free shapes make it one of the first modern-style extremes, and its orb-heavy timings to Creo's Epilogue are notably 60Hz-friendly, with most of the difficulty near the start and end. Rated Epic that May and third for Best Extreme Demon at the Geometry Dash 2020 Awards, it became the go-to first extreme, and on October 7, 2026, the first level to reach 10,000 AREDL records.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/Acu"
  },
  "114933189": {
    "text": "Two hours on the clock. That was sparktwo's time limit for this slow, minimalist trip through gray brick ruins - gears in the background, green vines climbing the pillars - inspired by R3XX3R and Forest Temple. It's precision timing the whole way, with lots of corner-block jumps, set to Llaappssee's ...and Yet It Goes Nowhere. The creator verified it before uploading it in February 2025, guessing it sat around entry Extreme or high Insane, then beat it again for the stars that July, admitting the level doesn't have the best reputation but finding it more fun the second time.",
    "source": "AREDL",
    "url": "https://aredl.net/list/114933189"
  },
  "72211008": {
    "text": "Deadlocked, with dragons. FrostDragonGD's remake of RobTop's level keeps F-777's song and dresses it in glowing purple, magenta and cyan - his first try at glow design, as its description says. The highlight is its two dragon boss fights: shadowy heads firing beams across a fiery orange arena, then a long dragon silhouette near the end. It came out in August 2021. AeonAir opened his 2021 12 Demons of Christmas with it, calling it one of the hardest Insane Demons and arguing it should be Extreme.",
    "source": "Nexus's showcase",
    "url": "https://www.youtube.com/watch?v=AP-M69JaTm0"
  },
  "80575901": {
    "text": "Two halves, five blocks apart. cordeaux's in canon runs the same gameplay along the top and bottom of the screen, offset by five blocks, and players tag it for memory and timings. TheyCallMeEvan verified it in May 2022 and called it one of his new favorite levels; cordeaux posted it 'for Maymory' and dedicated it to AeonAir. Its glowing teal and green blocks on dark blue use fewer than 40,000 objects, and its first description hedged 'insane/extreme' - one victor called it a lot tougher than it looks.",
    "source": "TheyCallMeEvan's verification",
    "url": "https://www.youtube.com/watch?v=5mLa_YhbqOA"
  },
  "81043147": {
    "text": "Pink, purple and wide open. Set to Creo's Aurora, Loltad's June 2022 level - built 'pretty fast' by his own standards - drifts from violet crystals and stars through a dark red-and-black stretch into giant pink and red spirals and a shadowy forest. Nexus praised its vertical freedom; AeonAir singled out its click-synced gameplay, ship movement and an intimidating, confusing dual. Loltad's first description apologized for any learny or janky gameplay, but AeonAir called it a perfect entry-level Extreme, and it was rated Epic two weeks after release.",
    "source": "Nexus's showcase",
    "url": "https://www.youtube.com/watch?v=5ULYcv_O2Fo"
  },
  "73725400": {
    "text": "Send in the clowns. Two years in the making, DavJT's third CraZy level began as a standalone project called Born, and Nexus verified it for its September 16, 2021 release. It moves from a sepia opening through red stage curtains, a carousel and a frozen monochrome void to a boss fight against Jarak, the clown monster named in DavJT's promotional ARG. It won Best Art Level at the Geometry Dash 2021 Awards, was 2021's most downloaded level, and was formerly rated Extreme.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/CraZy_III"
  },
  "5155022": {
    "text": "Half speed, all the way through. Zobros verified his gray, temple-themed solo level on stream in February 2015 after seven straight hours, and at release it is believed to have been the hardest legitimately verified level in the game. It is known for tight spaces, small spikes, spiked 'thorn balls' and timings - notoriously so in the UFO - and ends in a final wave spam above Zobros's name. Its remakes run from AcropoliX to El Dorado, whose super-buffed remake The Golden became a Top 1.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/Acropolis"
  },
  "139861912": {
    "text": "Heliopolis, but possible. KazaGD's joke remake of MindCap's Heliopolis - the half-speed timing megacollab meant to be the hardest level in the game - kept its song, Bee Hunter's Apoplexy, and was rated Insane Demon. Kaza made the layout; nexel, krynio, shyne, foody, Kaza again, airu, ryoui and elirpscalion decorated it, in that order. The plan was to finish in a week - impossible, it turned out; it took about two to three. Abdieldevil, one of Heliopolis's original verifiers, verified it in May 2026.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/Heliopolis"
  },
  "95383256": {
    "text": "Two years, one megacollab. Subpixel's project was a fresh start - new song, new theme - after the canceled 'Percikan Warna', and with Gr4phite and Kop07 co-hosting, more than twenty creators split its gameplay and decoration. The result is a pastel tour set to Miyolophone's World Box - a blue mountain over green fields, a pink town, Japanese lettering, a purple pagoda against a city skyline - verified by Ijneb and released in October 2023. Subpixel billed it as a mid-high Insane Demon, and it was rated that December.",
    "source": "Subpixel's showcase",
    "url": "https://www.youtube.com/watch?v=0W9eeT7lXcg"
  },
  "61137742": {
    "text": "Indonesian folklore, in red and gold. EnZore decorated Marwec and ILRELL's layout, Boof, around Balinese culture and the leyak - a sorcerer who can shapeshift into a demon and serve Rangda, as its description explains. BoldStep, who replaced TrusTa as verifier, finished it for its April 2020 release. Built on duals, spam sections and music sync, it was rated Extreme, then downrated, and players argued over which it deserved. It was nominated for Best Design Level at the 2020 Geometry Dash Awards, where EnZore won Best Design Creator.",
    "source": "EnZore's showcase",
    "url": "https://www.youtube.com/watch?v=sfx6mccOuSE"
  },
  "37259527": {
    "text": "Welcome to the beautiful future, as the description puts it. The middle chapter of JonathanGD's BuTiTi trilogy promises 'dankest memes and vaporwave' and delivers, to meganeko's Milkshake: a purple neon grid, a grinning cartoon house, a bedroom whiteboard that says 'don't suck', a cat-faced boss and a 'You are winner!' send-off. mbed verified it, at one point grinding to the Super Meat Boy soundtrack because Milkshake had gotten annoying, and the full level went up in September 2017.",
    "source": "JonathanGD's showcase",
    "url": "https://www.youtube.com/watch?v=aw9xw7WiLVo"
  },
  "14145098": {
    "text": "Think you know Deadlocked? KrmaL, then Krazyman50, made RobTop's level completely invisible with an alpha trigger, leaving little on screen but your icon and the shifting background colors, so you play it from memory. He verified it on stream in November 2015 in about 2,800 attempts, calling the waves infuriating. It is the only one of his invisible main-level remakes to get a star rating, and one of the levels behind the community joke that RobTop will rate anything KrmaL makes.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/KrmaL"
  },
  "9145341": {
    "text": "Pronounced Eight-o, like its song, Jomekka's Eighto. Zobros made the gameplay and Etzer the design, and Zobros verified and published it on July 5, 2015. A half-speed cube in two colors builds to the drop; after it, the blocks keep changing color while triple-speed ship corridors - one narrower than half a block - trade off with half-speed UFO timings, gravity portals that may or may not flip you, and invisible ramps. A triple spike waits right after the creators' names at the end.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/8o"
  },
  "63593437": {
    "text": "Machinery in a void. German art creator 2003devin's alika runs nearly five minutes to metea11's Troubles, building gears, cranks and signs out of intricate gray-and-white blocks against bare, single-color backgrounds. A 2020 victor said it takes memorization and timing; para called it less a traditional level than 'an exploration of gameplay mechanics' and came around on its empty space. 2003devin won Best Art Creator at the Geometry Dash 2021 Awards, and a platformer remake, altima, was canceled when he ran out of groups.",
    "source": "para's completion",
    "url": "https://www.youtube.com/watch?v=UpOfN5UrT4Y"
  },
  "32885972": {
    "text": "Six minutes and fourteen seconds of travel. JonathanGD's first 2.1 level took two months and about 208,000 objects, and he warned it could crash phones and low-end PCs; it placed third in Viprin's Creator Contest 8. It runs from sunny fields through a moonlit purple forest, past a 'Halfway Point' sign, into glowing space and a grayscale finish. mbed verified it for its April 2017 release, and it passed Lonely travel as the longest rated level. JonathanGD remade it as the Extreme Demon Dark Odyssey in 2021.",
    "source": "JonathanGD's showcase",
    "url": "https://www.youtube.com/watch?v=lJrmDdTDVaQ"
  },
  "82824219": {
    "text": "Miku, then mayhem. OddMod's Hatsune Miku megacollab opens slow and pastel, with cube and robot gameplay past a red barn and a windmill as a cartoon Miku looks on. Then she glitches out and vanishes, and the rest is extremely fast, flashing wave in pink and cyan, broken up by UFO and cube parts - a heart at the very start turns the flashing off. OddMod began it in 2018 and verified it herself in 1,448 attempts, publishing it in August 2022. Players knock its balance and its slow predrop.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/MikuMikuMikuMiku"
  },
  "75078198": {
    "text": "Nine Circles in all but one rule. Karma8 and AgarOther built the gameplay, heavy on wave, and Vit12 decorated it in vibrant neon: pinks, purples and cyans over starry backgrounds, with bursts of gold, blue and acid green, all to TheBiocide's Death From Above. AgarOther verified it, and it came out in late 2021. The GD Wiki counts it among the Nine Circles 'extras' - levels many players call Nine Circles that miss one of the five strict criteria. Heritage's miss: not enough visible concentric flashing.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/Nine_Circles_Levels"
  },
  "59858021": {
    "text": "Seven and a half minutes of somewhere else. SuprianGD's travel level, five months in the making by its description, drifts from an autumn forest to blue night hills, a sunset town with a clock tower, a neon city, rainbow pastels and stark black-and-white stretches, with a boss fight against a giant block face before a pink-sky finish, all to 1f1n1ty's By Day By Night. Nexus's February 2020 completion video calls it one of the best travel levels.",
    "source": "Nigel's showcase",
    "url": "https://www.youtube.com/watch?v=-5YLPgXGr68"
  },
  "4706930": {
    "text": "Where the Sonic series began. ZenthicAlpha hosted this 1.9 megacollab with Glittershroom, Jeyzor, Sumsar, Xcy7, DaddePro, Evasium, Ggb0y and Viprin, set it to F-777's Ludicrous Speed and published it on February 5, 2015. The colors change with every part, and several builders sign their parts in the scenery. One of the hardest levels of its time, it mixes memory-heavy ball, cube and UFO sections with moderately tight ship and wave, and saves a notorious stretch for last: Viprin's final ship, full of invisible saws and gravity portals.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/Supersonic"
  },
  "60619762": {
    "text": "The hard part comes first. Synactive GD built the start and Pocket the end of this purple-and-magenta collab, set to FyremanMusic's Glory, and souly stayed up six hours decorating the wave, its description says. It opens on a short, punishing wave - SeptaGon7's challenge Epilogue is that wave three times over - then runs through cube, ship, ball and orbs to a final wave past a 'Thanks for Playing!' message. Uploaded in April 2020, it went unrated until January 2026; Cursed's first challenge upload, in November 2020, was a completion of it.",
    "source": "GD Demon Ladder",
    "url": "https://gdladder.com/level/60619762"
  },
  "7054561": {
    "text": "Nine Circles, drained of color. Andromeda's black, white and gray remake, set to NIGHTkilla's Poltergeist, opens with a simple cube and ball, then the beat drops into a triple-speed wave of erratic timings, tight spaces and fakes - one of the game's most notorious. A half-speed cube under the words 'TAKE A BREAK' and a kinder second wave follow. Andromeda hack-verified it, confessed in August 2015 and later beat it legitimately. A March 2018 buff didn't last: in February 2019 he restored the original, with a few bug fixes.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/Poltergeist"
  },
  "5232805": {
    "text": "'My Hardest Level Ever!!! PLS DEMON!' So began the first description of Ruf's level, which also thanked Razor for help with the ship part. Set to ShadowBeatzInc's Death Note Dubstep, it went up in February 2015. A later description reads 'Thank u really much for My first Demon! I decided to make it a bit Harder! hehe'. Players tag it for chokepoints, wave and fast clicking, with long half-speed stretches.",
    "source": "GDHistory",
    "url": "https://history.geometrydash.eu/level/5232805/"
  },
  "4957691": {
    "text": "Bright, busy and built on TheFatRat's Windfall. WOOGI1411 published it on February 15, 2015, saying he'd finally verified it in about 2,000 attempts, tests included, and soon buffed it slightly. Crowded decoration, narrow flying and stacks of timings do the damage: after the drop, a symmetrical dual runs at triple speed through deliberately bright colors, and the last straight-fly ship has ended many runs. A copied version of the song kept it unfeatured until WOOGI swapped in TheFatRat's own Newgrounds upload; the feature came on March 9, 2020.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/Windy_Landscape"
  },
  "56568010": {
    "text": "Meet the cast. ScorchVx spent about a year on this cartoon volcano level, released with his own all-coins run on July 17, 2019. You start beneath Mt. Magmus, a purple volcano with a face, then take a quadruple-speed spider past giant lava worms, meet a boombox-toting cuttlefish, get swallowed by a dragon and flee Mr. Havok, a cross-eyed red demon, through a quadruple-speed robot section. It took second for Best Themed Level at the 2.1 Geometry Dash Awards, behind B, ScorchVx's collab with motleyorc.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/Magma_Bound"
  },
  "47620786": {
    "text": "Step right up. DavJT's sequel to CraZy, built with N R G, opens with a ship through red-and-gray machinery and rolls through N R G's gold-trimmed circus to a carousel labeled CRAZY. Later, a ship boss fight pits you against an evil clown riding a spider-legged walker, hurling fireballs and its own head, and the finale changes game mode with every input. DavJT verified and published it on July 20, 2018, to DirtyPaws's remix of Come To The Circus, and it was rated Epic that August.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/CraZy_II"
  },
  "89743050": {
    "text": "One letter short of Insane. KiwiPenguin found Kingbastard's Brainzap on Newgrounds and thought a quirky level of insanely repetitive gameplay would be funny, but admits going a little too far with the joke and putting a little too much effort into the decoration. KiwiPenguin verified it and called it actually really hard. Its April 1, 2023 release was a coincidence: the finished level had waited a month to come out alongside a new layout. It was rated on April 20, news the showcase greeted with a row of question marks.",
    "source": "KiwiPenguin's showcase",
    "url": "https://www.youtube.com/watch?v=I5dkVwV5D9c"
  },
  "4545425": {
    "text": "No moves left. Nox's 1.9 level, set to KzX's Stalemate, runs from red and gold gears on black through a wave in dark red halls of sawblades, green-and-purple and red-and-yellow brick and a near-black stretch of scattered colored blocks and orbs, to a closing dual ship among saws. Players say its difficulty lies in UFO, ship and memory. 'Wow. This was tough to beat,' Nox wrote, calling it the first level with the song. Its super-buffed remake, Stalemate Redux, debuted at #1 on the Demonlist in September 2017.",
    "source": "Nigel's showcase",
    "url": "https://www.youtube.com/watch?v=Bc2OwdU0p-Y"
  },
  "43945511": {
    "text": "Fifteen Flash games, one level. SimilarAMZ's homage, published March 25, 2018, rebuilds favorites like Space Is Key, Heart Star, The World's Hardest Game, light-Bot and Tower of Heaven, with the top of the screen spelling out what each button does in every game. It runs on Blippblipp, Space Is Key's own track, won Best Game Recreation at the 2.1 Geometry Dash Awards, and ends on a quadruple mini-spike atop blocks spelling 'similar' - the final jump Mulpan missed at 99%, live on stream.",
    "source": "Geometry Dash Wiki",
    "url": "https://geometrydash.wiki.gg/wiki/Game_Time"
  }
};
