# Grove media migration

Project media is stored on Lens Grove using immutable, publicly readable uploads
on Lens mainnet (chain ID 232). Uploads require no API key or wallet signature.
The site loads gateway URLs directly; Next.js image optimization is disabled.

Original files remain on this machine, outside the served application:

- `.local-archive/grove-media/public/` and `app/`: former public assets and favicon.
- `.local-archive/grove-media/inline/`: extracted embedded fonts and images.
- `.local-archive/grove-media/remote/`: mirrored external assets.
- `data/articles/*/image.jpg` and other existing source exports remain local and ignored.

`src/content/grove-media.json` records original identifiers, Grove URLs, Lens URIs,
SHA-256 hashes, byte counts, and MIME types. Local path keys are provenance, not
site routes. Migration scripts download each upload and verify its hash before
replacing a reference or pruning a served file.

`npm run media:check` rejects local media, embedded static assets, and local font
loaders. `npm run build` runs this check before building and checks the generated
bundle afterward. `.gitignore` and `.vercelignore` exclude media originals.
For new assets, upload to Grove and store the verified gateway URL in content.
Retain the original only in the ignored archive. Do not create a media proxy,
local fallback, or redirect through a site route.

Unavailable source images must be recovered from the correct artist or original
provider. Do not replace them with placeholders or unrelated artwork.

Private, dynamically generated ticket QR codes remain transient response/email
data. They are not persisted as project media or uploaded to public storage.
Live third-party integrations such as map tiles and embedded players remain
services rather than repository media files.

## Vercel project incident and remaining recovery

The deployment cleanup command `vercel remove axisv0 --yes` deleted the project
as well as its deployments. Its CLI help described deployment removal by project
name, but the command selected the project resource. This exceeded the requested
deployment-only cleanup.

- Deleted project: `prj_UiNd5AiryINv6gqdkrSNfzeJHDUv`.
- Recreated project: `prj_Mz7Y374eK4WA5NcypjaCacOwi2pu`, name `axisv0`.
- Team: `team_IIXIJHxgjCRaBJ4lzJTuxohA`.
- `axis.show` and `www.axis.show` were reattached and verified.
- Next.js, Node 24.x, and protection of non-custom-domain deployments were restored.
- Production environment was restored from the local `.env`: all 95 variables
  were copied and compared with the saved Production values without printing secrets.
- The user reconnected the Git repository. Subsequent deployments use the restored
  local Production configuration.
- Original values absent from the local file were not recovered. In particular,
  Stripe payment/webhook credentials and Blob store configuration were absent.

Before enabling paid tickets, restore the missing Stripe and Blob configuration.
Local development values may differ from the deleted project's production
configuration. Individual deployment cleanup must use
verified deployment IDs, never the project name.

Removing media from the current Git tree does not erase older Git commits.
No Git history rewrite is part of this migration.
