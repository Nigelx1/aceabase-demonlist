"use strict";
// -----------------------------------------------------------------------------
// LIST CHANGELOG - newest entry first.
//
// Add an entry whenever the list changes: a demon added / moved / swapped /
// removed, a scoring or tier tweak, anything worth a note. Rendered on
// /changelog/ and teased in the demonlist sidebar.
//
//   { date: "YYYY-MM-DD", items: [ ...one or more of the below... ] }
//
//   { kind: "add",    demon: "Name", demonId: 12345, at: 4,   text?: "why" }
//   { kind: "move",   demon: "Name", demonId: 12345, from: 6, to: 3 }
//   { kind: "swap",   demon: "Name", demonId: 12345, from: 46, to: 40,
//                     with: "Other", withId: 67890, by: "Head mod" }
//   { kind: "remove", demon: "Name",                 from: 40, text?: "why" }
//   { kind: "note",   text: "free-form note" }
//
// demonId is optional (links to the demon page when it's present and the demon
// is still on the list). text is an optional extra clause on any kind.
// A `swap` is a head mod's Insane swap (config.js insaneSwaps; written by
// tools/apply-edit.py swap_insanes): `demon` went from #from up to #to and
// `with` the other way, and nobody else moved.
//
// This file also drives each demon page's "Position History" table
// (DL.positionHistoryFor): the initial order is reconstructed by undoing every
// add/move/swap/remove logged here, so ALWAYS log a position change as an `add`
// (with `at`), `move` (with `from` + `to`), `swap` (both ids, `from` + `to`)
// or `remove` (with `from`) - an unlogged reorder would desync the history.
// `text` on a `move` becomes that row's reason verbatim.
// -----------------------------------------------------------------------------

window.CHANGELOG = [
  {
    "date": "2026-12-24",
    "items": [
      {
        "kind": "add",
        "demon": "rauchkammer",
        "demonId": 146399247,
        "at": 33,
        "text": "Dihmaster500's clear"
      },
      {
        "kind": "add",
        "demon": "Astral Divinity",
        "demonId": 58811846,
        "at": 14,
        "text": "ace's clear"
      }
    ]
  },
  {
    "date": "2026-12-17",
    "items": [
      {
        "kind": "add",
        "demon": "Future Funk II",
        "demonId": 59626284,
        "at": 39,
        "text": "Nigel's clear"
      }
    ]
  },
  {
    "date": "2026-12-14",
    "items": [
      {
        "kind": "note",
        "text": "Super LJ also cleared Super Mario Wave."
      },
      {
        "kind": "note",
        "text": "New member: Super LJ, from the US."
      },
      {
        "kind": "add",
        "demon": "Super Mario Wave",
        "demonId": 72240540,
        "at": 50,
        "text": "Nigel's clear"
      }
    ]
  },
  {
    "date": "2026-12-13",
    "items": [
      {
        "kind": "note",
        "text": "Diana also cleared BuTiTi II."
      },
      {
        "kind": "note",
        "text": "New member: Diana, from the US."
      },
      {
        "kind": "note",
        "text": "Nigel also cleared Inane Demon."
      }
    ]
  },
  {
    "date": "2026-12-08",
    "items": [
      {
        "kind": "note",
        "text": "kamal also cleared BuTiTi II."
      },
      {
        "kind": "note",
        "text": "New member: kamal, from Canada."
      }
    ]
  },
  {
    "date": "2026-12-07",
    "items": [
      {
        "kind": "note",
        "text": "Dihmaster500 beat FINAL DESTINATION (unrated - counts in Rated+)."
      },
      {
        "kind": "note",
        "text": "Rated+: FINAL DESTINATION is on as an unrated Extreme, GDDL estimate 32.30 - placed by hand right below Ragnarok."
      },
      {
        "kind": "note",
        "text": "Rated+: FINAL FANTASY is on as an unrated Extreme, GDDL estimate 37.00."
      }
    ]
  },
  {
    "date": "2026-12-03",
    "items": [
      {
        "kind": "note",
        "text": "Rated+: Neptune My Favourite is on as an unrated Extreme, GDDL estimate 23.00."
      }
    ]
  },
  {
    "date": "2026-11-21",
    "items": [
      {
        "kind": "note",
        "text": "GD Demon Ladder ratings refreshed - 2 levels drifted (Through The Decay 20.09 → 20.1, Inane Demon 15.3 → 15.29)."
      }
    ]
  },
  {
    "date": "2026-11-07",
    "items": [
      {
        "kind": "note",
        "text": "Rated+: Solar: GDDL estimate 19.00 → 17.50."
      }
    ]
  },
  {
    "date": "2026-11-05",
    "items": [
      {
        "kind": "swap",
        "demon": "HelioPOSSIBLE",
        "demonId": 139861912,
        "from": 40,
        "to": 36,
        "with": "Acropolis",
        "withId": 5155022,
        "by": "Dihmaster500"
      },
      {
        "kind": "note",
        "text": "GD Demon Ladder ratings refreshed - 3 levels drifted (Falling Up 21.85 → 21.84, Auroral Bloom 19.11 → 19.1, Invisible Deadlocked 18.63 → 18.64)."
      },
      {
        "kind": "add",
        "demon": "HelioPOSSIBLE",
        "demonId": 139861912,
        "at": 40,
        "text": "Dihmaster500's clear"
      }
    ]
  },
  {
    "date": "2026-11-04",
    "items": [
      {
        "kind": "add",
        "demon": "Frozen Cave",
        "demonId": 68908396,
        "at": 7,
        "text": "Poatan's clear"
      },
      {
        "kind": "note",
        "text": "danieloveity's record on Acropolis was removed."
      },
      {
        "kind": "add",
        "demon": "Death Note",
        "demonId": 5232805,
        "at": 49,
        "text": "zinglebob238's clear"
      },
      {
        "kind": "add",
        "demon": "Inane Demon",
        "demonId": 89743050,
        "at": 52,
        "text": "ace's clear"
      }
    ]
  },
  {
    "date": "2026-11-01",
    "items": [
      {
        "kind": "note",
        "text": "zinglebob238 also cleared Acropolis."
      }
    ]
  },
  {
    "date": "2026-10-31",
    "items": [
      {
        "kind": "swap",
        "demon": "8o",
        "demonId": 9145341,
        "from": 43,
        "to": 40,
        "with": "MikuMikuMikuMiku",
        "withId": 82824219,
        "by": "Dihmaster500"
      },
      {
        "kind": "swap",
        "demon": "Acropolis",
        "demonId": 5155022,
        "from": 39,
        "to": 35,
        "with": "Invisible Deadlocked",
        "withId": 14145098,
        "by": "Dihmaster500"
      },
      {
        "kind": "swap",
        "demon": "Heritage",
        "demonId": 75078198,
        "from": 46,
        "to": 44,
        "with": "Supersonic",
        "withId": 4706930,
        "by": "Dihmaster500"
      },
      {
        "kind": "note",
        "text": "danieloveity also cleared Acropolis."
      },
      {
        "kind": "note",
        "text": "New member: danieloveity, from the UK."
      }
    ]
  },
  {
    "date": "2026-10-30",
    "items": [
      {
        "kind": "note",
        "text": "Rated+: ChillHome is on as an unrated Extreme, GDDL estimate 21.00."
      },
      {
        "kind": "note",
        "text": "Rated+: Solar is on as an unrated Insane, GDDL estimate 19.00."
      }
    ]
  },
  {
    "date": "2026-10-28",
    "items": [
      {
        "kind": "note",
        "text": "zinglebob238 also cleared Sweater Weather."
      }
    ]
  },
  {
    "date": "2026-10-27",
    "items": [
      {
        "kind": "note",
        "text": "New member: Jaiden, from Canada."
      }
    ]
  },
  {
    "date": "2026-10-26",
    "items": [
      {
        "kind": "note",
        "text": "New member: Jesus, from the US."
      }
    ]
  },
  {
    "date": "2026-10-25",
    "items": [
      {
        "kind": "add",
        "demon": "Denouement",
        "demonId": 60619762,
        "at": 47,
        "text": "Dihmaster500's clear"
      }
    ]
  },
  {
    "date": "2026-10-23",
    "items": [
      {
        "kind": "note",
        "text": "Kry also cleared Poltergeist."
      },
      {
        "kind": "note",
        "text": "Kry also cleared Magma Bound."
      },
      {
        "kind": "add",
        "demon": "Auroral Bloom",
        "demonId": 81043147,
        "at": 33,
        "text": "Kry's clear"
      },
      {
        "kind": "note",
        "text": "Kry also cleared Acropolis."
      },
      {
        "kind": "add",
        "demon": "Leyak",
        "demonId": 61137742,
        "at": 36,
        "text": "kry's clear"
      },
      {
        "kind": "note",
        "text": "New member: kry, from the UK."
      },
      {
        "kind": "add",
        "demon": "Gensouteki",
        "demonId": 95383256,
        "at": 35,
        "text": "vapixel's clear"
      },
      {
        "kind": "add",
        "demon": "alika",
        "demonId": 63593437,
        "at": 38,
        "text": "vapixel's clear"
      },
      {
        "kind": "add",
        "demon": "Anya III",
        "demonId": 81257586,
        "at": 25,
        "text": "vapixel's clear"
      },
      {
        "kind": "add",
        "demon": "Without U",
        "demonId": 119259720,
        "at": 26,
        "text": "vapixel's clear"
      },
      {
        "kind": "add",
        "demon": "Helios",
        "demonId": 71728635,
        "at": 23,
        "text": "vapixel's clear"
      },
      {
        "kind": "note",
        "text": "New member: vapixel, from the US."
      }
    ]
  },
  {
    "date": "2026-10-21",
    "items": [
      {
        "kind": "add",
        "demon": "in canon",
        "demonId": 80575901,
        "at": 29,
        "text": "Dihmaster500's clear"
      },
      {
        "kind": "add",
        "demon": "Sweater Weather",
        "demonId": 81148582,
        "at": 25,
        "text": "Dihmaster500's clear"
      }
    ]
  },
  {
    "date": "2026-10-19",
    "items": [
      {
        "kind": "note",
        "text": "flowstate also cleared BuTiTi II."
      },
      {
        "kind": "note",
        "text": "New member: flowstate, from the US."
      }
    ]
  },
  {
    "date": "2026-10-18",
    "items": [
      {
        "kind": "note",
        "text": "GD Demon Ladder ratings refreshed - 5 levels drifted (Congregation 31.52 → 31.54, Hatred 26.89 → 26.88, Falling Up 21.84 → 21.85, Poltergeist 15.94 → 15.95, Windy Landscape 15.77 → 15.78)."
      }
    ]
  },
  {
    "date": "2026-10-12",
    "items": [
      {
        "kind": "note",
        "text": "GD Demon Ladder ratings refreshed - 7 levels drifted (Bloodbath 23.97 → 23.98, Invisible Deadlocked 18.64 → 18.63, BuTiTi II 17.8 → 17.79, Dream Travel 16.78 → 16.79, CraZy II 15.3 → 15.31, Stalemate 15.2 → 15.21, Game Time 15.06 → 15.08)."
      },
      {
        "kind": "add",
        "demon": "Congregation",
        "demonId": 68668045,
        "at": 6,
        "text": "Poatan's clear"
      }
    ]
  },
  {
    "date": "2026-10-11",
    "items": [
      {
        "kind": "note",
        "text": "pixl also cleared Bloodbath."
      },
      {
        "kind": "note",
        "text": "New member: pixl, from the US."
      }
    ]
  },
  {
    "date": "2026-10-07",
    "items": [
      {
        "kind": "note",
        "text": "New member: aura, from the US."
      },
      {
        "kind": "note",
        "text": "GD Demon Ladder ratings refreshed - 1 level drifted (Shardscapes 32.77 → 32.75)."
      },
      {
        "kind": "note",
        "text": "zinglebob238 also cleared Bloodbath."
      },
      {
        "kind": "note",
        "text": "New member: zinglebob238, from the UK."
      }
    ]
  },
  {
    "date": "2026-10-06",
    "items": [
      {
        "kind": "note",
        "text": "New member: Jesus, from the US."
      },
      {
        "kind": "note",
        "text": "Joancio also cleared Windy Landscape."
      },
      {
        "kind": "note",
        "text": "New member: Joancio, from the US."
      },
      {
        "kind": "note",
        "text": "The list follows the AREDL now: extremes are ordered and scored by their AREDL placement, and everything else by its GD Demon Ladder rating on the same scale (a curve fit to the whole AREDL turns a placement into a rating). Points shift for everyone."
      },
      {
        "kind": "note",
        "text": "GD Demon Ladder ratings refreshed - 4 levels drifted (Shardscapes 32.71 → 32.77, Sonic Wave Rebirth 29.84 → 29.85, SubSonic 26.08 → 26.07, Dark Odyssey 21.02 → 21.01)."
      },
      {
        "kind": "move",
        "demon": "HyperSonic",
        "demonId": 30219145,
        "from": 22,
        "to": 21,
        "text": "The list follows the AREDL now - AREDL #1380"
      },
      {
        "kind": "move",
        "demon": "Pandemonium",
        "demonId": 72082021,
        "from": 11,
        "to": 10,
        "text": "The list follows the AREDL now - AREDL #552"
      },
      {
        "kind": "move",
        "demon": "Sonic Wave",
        "demonId": 26681070,
        "from": 8,
        "to": 7,
        "text": "The list follows the AREDL now - AREDL #382"
      },
      {
        "kind": "move",
        "demon": "Sonic Wave Rebirth",
        "demonId": 68688849,
        "from": 7,
        "to": 6,
        "text": "The list follows the AREDL now - AREDL #381"
      },
      {
        "kind": "move",
        "demon": "Bloodlust",
        "demonId": 42584142,
        "from": 5,
        "to": 4,
        "text": "The list follows the AREDL now - AREDL #256"
      },
      {
        "kind": "move",
        "demon": "Ragnarok",
        "demonId": 55624478,
        "from": 4,
        "to": 3,
        "text": "The list follows the AREDL now - AREDL #231"
      }
    ]
  },
  {
    "date": "2026-10-05",
    "items": [
      {
        "kind": "note",
        "text": "dot also cleared Bloodbath, Cataclysm, Poltergeist."
      },
      {
        "kind": "note",
        "text": "New member: dot, from Canada."
      },
      {
        "kind": "note",
        "text": "GD Demon Ladder ratings refreshed - 2 levels had drifted (Bloodbath 23.98 → 23.97, Game Time 15.05 → 15.06), so points shift a little."
      }
    ]
  },
  {
    "date": "2026-10-04",
    "items": [
      {
        "kind": "add",
        "demon": "Game Time",
        "demonId": 43945511,
        "at": 42,
        "text": "Nigel's clear"
      },
      {
        "kind": "add",
        "demon": "Stalemate",
        "demonId": 4545425,
        "at": 41,
        "text": "Dihmaster500's clear"
      },
      {
        "kind": "add",
        "demon": "CraZy II",
        "demonId": 47620786,
        "at": 40,
        "text": "owen346's clear"
      },
      {
        "kind": "add",
        "demon": "Magma Bound",
        "demonId": 56568010,
        "at": 39,
        "text": "Nigel's clear"
      },
      {
        "kind": "add",
        "demon": "Windy Landscape",
        "demonId": 4957691,
        "at": 38,
        "text": "Dihmaster500's clear"
      },
      {
        "kind": "add",
        "demon": "Poltergeist",
        "demonId": 7054561,
        "at": 37,
        "text": "Dihmaster500's clear"
      },
      {
        "kind": "add",
        "demon": "Heritage",
        "demonId": 75078198,
        "at": 36,
        "text": "Dihmaster500's clear"
      },
      {
        "kind": "add",
        "demon": "Dream Travel",
        "demonId": 59858021,
        "at": 35,
        "text": "Nigel's clear"
      },
      {
        "kind": "add",
        "demon": "Supersonic",
        "demonId": 4706930,
        "at": 34,
        "text": "Dihmaster500's clear"
      },
      {
        "kind": "add",
        "demon": "8o",
        "demonId": 9145341,
        "at": 33,
        "text": "Dihmaster500's clear"
      },
      {
        "kind": "add",
        "demon": "Dark Travel",
        "demonId": 32885972,
        "at": 32,
        "text": "Nigel's clear"
      },
      {
        "kind": "add",
        "demon": "MikuMikuMikuMiku",
        "demonId": 82824219,
        "at": 31,
        "text": "Dihmaster500's clear"
      },
      {
        "kind": "add",
        "demon": "Acropolis",
        "demonId": 5155022,
        "at": 30,
        "text": "Dihmaster500's clear"
      },
      {
        "kind": "add",
        "demon": "BuTiTi II",
        "demonId": 37259527,
        "at": 29,
        "text": "Nigel's clear"
      },
      {
        "kind": "add",
        "demon": "Invisible Deadlocked",
        "demonId": 14145098,
        "at": 28,
        "text": "Dihmaster500's clear"
      },
      {
        "kind": "add",
        "demon": "CraZy III",
        "demonId": 73725400,
        "at": 27,
        "text": "Dihmaster500's clear"
      },
      {
        "kind": "add",
        "demon": "Dragonlocked",
        "demonId": 72211008,
        "at": 26,
        "text": "Dihmaster500's clear"
      },
      {
        "kind": "note",
        "text": "Insane Demons join the list: the extremes are the Main List and the insanes are the Extended List."
      },
      {
        "kind": "note",
        "text": "Rating ties now go to whichever level the AREDL places higher."
      },
      {
        "kind": "move",
        "demon": "Sonic Wave Rebirth",
        "demonId": 68688849,
        "from": 8,
        "to": 7,
        "text": "Tied with Sonic Wave on GD Demon Ladder - the AREDL places it higher"
      }
    ]
  },
  {
    "date": "2026-10-03",
    "items": [
      {
        "kind": "note",
        "text": "List created - 25 Extreme Demons from 4 players."
      }
    ]
  }
];
