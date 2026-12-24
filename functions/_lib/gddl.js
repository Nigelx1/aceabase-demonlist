// gdladder's answer about a level (/api/levels/<id>) under the names the
// Functions read: ID, Rating, Showcase, Meta.Name, Meta.Difficulty "Extreme",
// Meta.Length 6 for a platformer. gdladder used those itself until December
// 2026; now it says levelId, rating, Meta.name, "extreme", "platformer". An
// answer in the old names comes back as it is, and so does anything that isn't
// a level. tools/gdlevel.py's gddl() does the same for the tools; change both
// together (tools/test-functions.mjs checks they agree).

const LENGTHS = { tiny: 1, short: 2, medium: 3, long: 4, xl: 5, platformer: 6 };
const object = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v : {});

export function fromGddl(raw) {
  if (!raw || typeof raw !== "object" || raw.ID || !raw.levelId) return raw;
  const m = object(raw.Meta), song = object(m.Song);
  const face = typeof m.difficulty === "string" ? m.difficulty : "";
  return {
    ID: raw.levelId,
    Rating: raw.rating ?? null,
    Showcase: m.showcase || null,
    Meta: {
      Name: m.name ?? null,
      Description: m.description ?? null,
      Difficulty: face ? face[0].toUpperCase() + face.slice(1) : null,
      Length: Object.hasOwn(LENGTHS, m.length ?? "") ? LENGTHS[m.length] : null,
      objects: m.objects ?? null,
      Song: { ID: song.id ?? null, Name: song.name ?? null },
      Publisher: { name: object(m.Publisher).name ?? null },
    },
  };
}
