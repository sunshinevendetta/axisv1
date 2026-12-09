# Missing media sources

These 19 references need the correct source file or a verified source URL.
They were already missing, generic, or unconfigured before this migration.
No unavailable-image graphics or unrelated assets should be substituted.

## Artist images: 7

| Artist | Recorded profile | Previous generic image |
| --- | --- | --- |
| Factures | No profile supplied | `https://thisartworkdoesnotexist.com/18.jpg` |
| Martinakav | No profile supplied | `https://thisartworkdoesnotexist.com/31.jpg` |
| Naghual | `https://zora.co/@naghual` — no profile found | `https://thisartworkdoesnotexist.com/34.jpg` |
| Roccano | `https://zora.co/@roccano` — no profile found | `https://thisartworkdoesnotexist.com/44.jpg` |
| Sato | `https://zora.co/@sato` — account has no avatar or cached artwork | `https://thisartworkdoesnotexist.com/45.jpg` |
| Shellplant | `https://zora.co/@shellplant` — no profile found | `https://thisartworkdoesnotexist.com/47.jpg` |
| Stella | `https://zora.co/@stella` — no profile found | `https://thisartworkdoesnotexist.com/51.jpg` |

The other 52 visual-artist images have been recovered from the artist's cached
Zora profile or an identified artist page and uploaded to immutable Grove storage.
Provenance is recorded in `src/content/artist-image-sources.json`.

## Collectible models: 4

The catalog referenced these paths, but none of the files existed locally:

- `/assets/3d/episode1/ep1-0.glb` — Portal Pass / Prism Entry.
- `/assets/3d/episode1/ep1-1.glb` — Signal Fragment / Edition 01.
- `/assets/3d/episode2/ep2-0.glb` — After Room Skin / Wearable Shell.
- `/assets/3d/episode2/ep2-1.glb` — Archive Poster / Black Room Print.

Their catalog model URLs are empty pending the correct files. Other episode
models exist but are not assumed to represent these four separate collectibles.

## Optional FluidGlass models: 2

These original references had no local files:

- `/assets/3d/lens.glb` — lens mode.
- `/assets/3d/cube.glb` — cube mode.

The existing bar model was migrated, but is not substituted for these shapes.

## Pizza Day mission medal models: 6

`src/lib/pizzaday-medals.ts` contains six unresolved upload identifiers:

| Medal | Unresolved identifier |
| --- | --- |
| Entry Medal | `GROVE_HASH_ENTRY_GLB` |
| Sponsor Medal | `GROVE_HASH_SPONSOR_GLB` |
| Artist Medal | `GROVE_HASH_ARTIST_GLB` |
| Activity Medal | `GROVE_HASH_ACTIVITY_GLB` |
| DJ Set — Opening | `GROVE_HASH_DJ_OPENING_GLB` |
| DJ Set — Headliner | `GROVE_HASH_DJ_HEADLINER_GLB` |

The separate `pizzaday/ready/` collection has eight sponsor collectibles already
hosted on Grove. Its token IDs and identities differ from the six mission medals;
they have not been assigned to these slots without a verified mapping.
