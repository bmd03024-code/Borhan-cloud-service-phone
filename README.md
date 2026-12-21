# BORHAN CLOUD PHONE SERVICE

Responsive front-end prototype for a planned browser-accessible cloud Android service.

## Current status
This repository currently contains a **UI prototype only**. It does not provision Android virtual machines, stream a live Android screen, store user files in cloud storage, authenticate real users, process payments, or allocate real RAM/storage. Numbers and package cards shown in the interface are illustrative targets, not active resources.

## Pilot planning assumptions
- Initial registered accounts target: 50–100.
- Initial simultaneous cloud-phone sessions target: 10–12.
- Architecture should later scale independently from registered-account count to concurrent sessions.
- Each customer needs an isolated, persistent Android instance or equivalent securely separated environment, persistent storage, resource quotas, and account lifecycle controls.

## Planned production architecture
1. **Web client:** responsive browser UI; WebRTC or a suitable remote-display protocol for interactive screen streaming.
2. **Identity/API:** secure registration, authentication, session authorization, rate limits, audit events and admin roles.
3. **Orchestration:** queue and scheduler to allocate Android instances; enforce per-user CPU, RAM, disk and concurrency quotas.
4. **Android runtime:** licensed and technically validated Android virtualization/container solution on dedicated Linux hosts. GitHub Pages cannot run this workload.
5. **Persistent storage:** isolated per-user volumes, backups, encryption and retention policies.
6. **Realtime gateway:** authenticated signaling and media transport; TURN may be needed for difficult networks.
7. **Billing/admin:** subscriptions, payment-provider integration, usage metering, suspension and support tools.

## Important compatibility limits
- GitHub Pages can host this static prototype; it cannot host Android VMs or a production API.
- Camera and microphone access require HTTPS, browser permission, and a secure WebRTC/media bridge.
- A web page cannot directly expose the phone's SIM, cellular radio, or native call stack to a remote Android VM. That requires a separately designed and permissioned companion/telephony integration; iOS has additional restrictions.
- Banking and payment apps may reject virtual devices, remote environments, uncertified Play services, or device-integrity failures. Test each app with its provider's rules before advertising support.
- RAM and storage must be reported from the actual provisioned server instance, never from package labels alone.
- Confirm Android distribution/licensing, app-store terms, privacy, data protection and local telecom/payment requirements before commercial launch.

## Run locally
Open `index.html` in a browser, or serve this folder with any static web server.

## GitHub Pages
In the repository, open **Settings → Pages**, choose **Deploy from a branch**, select **main** and **/(root)**, then save. The resulting Pages URL will be shown by GitHub after deployment.

## Next engineering milestones
- [ ] Enable GitHub Pages for the UI prototype.
- [ ] Add API service and database for accounts and admin roles.
- [ ] Select and benchmark an Android runtime on a dedicated server.
- [ ] Prove one persistent Android session end-to-end before multi-user rollout.
- [ ] Load-test 10–12 concurrent sessions and size server capacity from measured CPU/RAM/network usage.
- [ ] Add monitoring, backups, abuse controls, privacy policy and recovery procedures.