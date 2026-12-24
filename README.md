# VPN RADIO

Portable internet radio player for Windows 10/11 (64-bit).

## Current features
- Search radio stations by name.
- Browse stations by country (Egypt, Saudi Arabia, UAE, United States, United Kingdom).
- Filter by genre: music, news, sports, talk, classical, jazz, and Quran.
- Save and manage favorites locally.
- Built-in live audio player with play, pause, stop, and volume controls.
- Portable x64 Windows build; no installer is intended.

Station listings are retrieved from the public Radio Browser directory. Station availability, stream formats, and playback depend on the station and the network.

## Build
1. Install Node.js 20 and Git on a build machine.
2. Run `npm install`.
3. Run `npm run dist:win`.
4. The portable executable is generated in `dist/`.

GitHub Actions builds automatically after relevant pushes to `main`, or manually from **Actions → Build Windows Portable → Run workflow**. Download the generated `VPN-RADIO-Windows-Portable` artifact after a successful run.

## Network and access
The player connects to publicly available station stream URLs and station-directory services. It does not bypass workplace, school, administrator, firewall, or network access controls. If a network blocks streaming, ask its administrator to allow the selected station stream domains or use an authorized connection.

## Privacy
Favorites are stored locally in the app's browser storage. No account is required.
