# BORHAN CLOUD PHONE SERVICE

Samsung One UI-inspired browser client plus a separately deployable Android runtime.

## What is working now
- Browser phone shell: lock screen, home screen, app drawer and settings.
- Static client is hosted on GitHub Pages.

## Android cloud runtime status
**Not deployed yet.** The browser shell is not an Android operating system. Real Android apps require an Android runtime on a Linux host and a secure interactive screen-streaming gateway. GitHub Pages cannot run Android containers.

The `cloud/` directory contains the first runtime deployment scaffold. It uses Redroid (Android in a container) and keeps ADB bound to localhost by default. It is an engineering starting point, not a public multi-user service.

### Host requirements
- Dedicated Linux VPS/host with a compatible kernel and Android binder support.
- Kernel binder/ashmem (or binderfs) configured as required by the selected Redroid image.
- Sufficient RAM/CPU/disk; a practical single-user test generally needs several GB RAM.
- Docker Engine and Docker Compose plugin.
- Firewall must not expose ADB (port 5555) to the public internet.

### Start a private Android test instance
1. Review `cloud/README.md` and confirm the host kernel supports the required Android binder devices.
2. Copy `.env.example` to `.env` and set a strong local configuration.
3. Run `docker compose up -d` from `cloud/`.
4. Connect with ADB from the host only: `adb connect 127.0.0.1:5555`.

This starts an Android container only. It does **not** automatically provide Google Play Store, Play Protect certification, screen streaming to the browser, user isolation, backups, or production security. Do not expose it publicly or use it for sensitive accounts.

## Google Play and app compatibility
Google Play Services and the Play Store are not included by default in generic Redroid images. Google Play distribution, device certification, integrity checks and app licensing must be validated with an appropriately licensed/certified Android provider or approved image. Banking/payment apps may reject virtual devices.

## Production milestones
- [ ] Provision a Linux host with compatible kernel and enough resources.
- [ ] Validate Android boot and app installation.
- [ ] Select a compliant Google Play-enabled/certified runtime if Play Store is required.
- [ ] Add authenticated per-user Android allocation and persistent volumes.
- [ ] Add encrypted WebRTC/scrcpy screen streaming and input gateway.
- [ ] Add quotas, monitoring, backups, abuse controls and recovery.
- [ ] Load-test concurrent sessions before inviting users.

## GitHub Pages
GitHub Pages hosts only the static browser client. The Android runtime must run on a separate server.
