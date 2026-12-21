# Android runtime scaffold (private test only)

This folder is a starting point for a single private Redroid test instance. It is not a finished public cloud-phone service.

## Host prerequisites
Redroid needs a compatible Linux kernel with Android binder support. Depending on the host/kernel, binderfs and/or ashmem setup may be required. A normal shared web-hosting plan or GitHub Pages is not sufficient. Verify the Redroid documentation for exact host kernel and image requirements.

## Start
1. Install Docker Engine and the Docker Compose plugin on a dedicated Linux host.
2. Ensure the host exposes a working binder device at `/dev/binder` (or adjust the compose device mapping for binderfs).
3. Run `cp .env.example .env`.
4. Run `docker compose up -d`.
5. On the host only, run `adb connect 127.0.0.1:5555`.

ADB is bound to loopback, not the public interface. Never expose port 5555 to the internet.

## Not included
No browser screen streaming or touch-input bridge; no user accounts, isolation, billing, backups or production monitoring; no guarantee of Google Play Store/Services or certification. Generic Redroid images do not ship with certified Google Play by default. Banking, payment, DRM and device-integrity protected apps may reject virtual devices.

Before real users, build an authenticated gateway, isolate each user's Android instance and storage, use TLS, add resource quotas and validate Play distribution/certification with a compliant provider.
