# VPN RADIO

Portable internet radio player for Windows 10/11 (64-bit).

## Build
1. Install Node.js 20 and Git on a build machine.
2. Run `npm install`.
3. Run `npm run dist:win`.
4. The portable executable is generated in `dist/`.

GitHub Actions can build it automatically: open **Actions → Build Windows Portable → Run workflow**, then download the artifact.

## Network and access
The player connects to publicly available station stream URLs and station-directory services. It does not bypass workplace, school, administrator, firewall, or network access controls. If a network blocks streaming, ask its administrator to allow the selected station stream domains or use an authorized connection.

## Privacy
Favorites and preferences are stored locally in the app's browser storage. No account is required.