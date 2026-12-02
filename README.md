# Pocket Sync for Obsidian

![Pocket Sync](obsidian-pocket.png)

Sync Pocket AI conversations and insights into Markdown notes.

## Features

- Sync conversations into split transcript, summary, action item, and mind map notes
- Sync insights tagged with `highlights`
- Auto-sync, startup sync, and manual sync
- Custom folders and filename templates
- Writes Pocket metadata as normal Obsidian properties
- Keeps note content in a managed block so you can add your own notes around it

## Install with BRAT

Use [BRAT](https://github.com/TfTHacker/obsidian42-brat) (Beta Reviewers Auto-update Tester) to install Pocket Sync from GitHub and keep it updated:

1. Install and enable **BRAT** from **Settings -> Community plugins**
2. Open the command palette and run `BRAT: Plugins: Add a beta plugin for testing`
3. Enter this repository's URL: `https://github.com/coreyx/obsidian-pocket`
4. Select **Add plugin**, then enable **Pocket Sync** in **Settings -> Community plugins**

BRAT installs the latest GitHub release and checks for updates on its own. Pocket Sync requires Obsidian 1.11.4 or later.

## Setup

1. Generate a Pocket API key at [Pocket API keys](https://app.heypocket.com/app/settings/api-keys)
2. Open **Settings -> Community plugins -> Pocket Sync**
3. Under **Authentication and privacy**, select or create a secret that holds your API key
4. Click `Test connection`
5. Click `Sync now` or use the ribbon button

## Default output

- Conversations: `Pocket/Conversations/{YYYY-MM-DD}/{Title}`
- Insights: `Pocket/Insights`
- Conversation artifacts: `transcript.md`, `summary.md`, `action-items.md`, `mindmap.md`
- Insight filename: `{{date}} {{title}}`

## Notes

- Imported notes contain copies of your Pocket data
- Your API key is kept in Obsidian secret storage (requires Obsidian 1.11.4 or later), not in the plugin data file. Keys saved by earlier versions are moved there automatically on first load
- No telemetry
- No backend
- No audio downloads

## Star History

<a href="https://www.star-history.com/?repos=Maclean-D%2Fobsidian-pocket&type=date&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=Maclean-D/obsidian-pocket&type=date&theme=dark&legend=top-left&sealed_token=bQ2gRdsBH0tI8lR9ga2JWWotRgUogo6c44XCbt1x4HLSs2W4ANfv_EM3clwMuNaAZOEVZloj6tP1DKgIxxQvyPm7lxVPO8OVYrlX-HvXIMtmfpKJO7nIcE8FAuECOIvvJ4hW4i8wXKbDo9urMQfDTeLdl5YwLoBG7JitHY46Zo5pHBBn-AUkYDLWG1rC" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=Maclean-D/obsidian-pocket&type=date&legend=top-left&sealed_token=bQ2gRdsBH0tI8lR9ga2JWWotRgUogo6c44XCbt1x4HLSs2W4ANfv_EM3clwMuNaAZOEVZloj6tP1DKgIxxQvyPm7lxVPO8OVYrlX-HvXIMtmfpKJO7nIcE8FAuECOIvvJ4hW4i8wXKbDo9urMQfDTeLdl5YwLoBG7JitHY46Zo5pHBBn-AUkYDLWG1rC" />
   <img alt="Star History Chart" src="https://api.star-history.com/chart?repos=Maclean-D/obsidian-pocket&type=date&legend=top-left&sealed_token=bQ2gRdsBH0tI8lR9ga2JWWotRgUogo6c44XCbt1x4HLSs2W4ANfv_EM3clwMuNaAZOEVZloj6tP1DKgIxxQvyPm7lxVPO8OVYrlX-HvXIMtmfpKJO7nIcE8FAuECOIvvJ4hW4i8wXKbDo9urMQfDTeLdl5YwLoBG7JitHY46Zo5pHBBn-AUkYDLWG1rC" />
 </picture>
</a>

## Contributors

<a href="https://github.com/Maclean-D/obsidian-pocket/graphs/contributors">
  <img src="https://contrib.rocks/image?repo=Maclean-D/obsidian-pocket" />
</a>
