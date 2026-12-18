# Bluer: plans, ideas and open work

Goal for every site: one install visit, then remote-only maintenance for about a year, with no board ever
needing a replug. Install steps and how everything works: `Arduino/INSTALL_CHECKLIST.md`. Per-machine registry:
`Arduino/MACHINES.md`.

**January 2027:** reflash every board with the newest firmware, including the firmware ideas below, and retest
every machine's thresholds.

## Business

- **SJU (St. Jerome's, Sieg/Ryan laundry room):** deployed with 10 pairs and paid. The residence head asked
  (Oct 25, 2026) whether she can promote it to residents; first make sure every machine is reliably right.
- **New sites:** use the ESP32-S3 combined board (one board per pair, half the boards, supplies and cables to
  check). Where a washer sits beside its dryer instead of under it, point the mic out the side towards the
  washer's water valve; if it's too far to hear clearly, use separate dryer and washer boards as at SJU.
- **Running costs are free tiers:** Vercel Hobby (1M function calls a month; 10 nodes reporting every 30 s use
  about 93%), MongoDB Atlas free, GitHub Actions (public repo), Gemini free tier. Check Vercel's usage once all
  10 nodes run; if it's close, raise `REPORT_EVERY_S` to 60 (website change only, no reflash), or pay.

## Firmware ideas (not done)

- **Dryer switch-off delay:** stay "running" until `avg10` has been below the threshold for about 60 s, and
  keep watching for the door during that minute. It would hide over 90% of dryer 2's dips (most last under
  60 s); cycles would show as ending about 1 min later. Needs every dryer reflashed. Fix mounting first, so a
  real fault isn't hidden.
- **Washer restarts itself if it hasn't heard its dryer for about 15 min**, like the dryer's 5-min website
  check. Covers a Bluetooth freeze in minutes instead of waiting for the daily restart.
- **Washer reports its reset reason and uptime** in its broadcast and the dryer passes them on, so the website
  can show "keeps restarting: weak power" instead of just "not heard".
  Both washer ideas change the Bluetooth format: flash each pair together.
- **External-antenna ESP32** for spots with poor Wi-Fi if dropouts continue after reflashing and new power.
- End-of-cycle washer signature, piezo sensor on the inlet, OTA updates and device security: see
  INSTALL_CHECKLIST.md.

## Considered and decided against

- **Batteries:** much more costly than wall power.
- **Magnet mounts for S3 boards:** only if clearly better; using 3M tapes instead.
- **Capacitors against brownouts:** not needed with one supply per pair.
- **Saving machine state across restarts:** restarts are rare and only happen while idle; coming back as
  "not running, empty" is fine. Running must be right; "empty" may be wrong now and then.
- **Frozen-sensor or stuck-state checks that only log:** the website's "last seen" already shows a dead node.
- **Reporting less often (45-60 s) to stop Wi-Fi gaps:** the cause was weak signal, not report rate; kept 30 s.
- **Board flash settings (QIO / 80 MHz):** not what fixed the Nov 3 Wi-Fi errors. Use board defaults with the
  right partition scheme.

## Lessons from SJU (Sept-Dec 2026)

- Most failures were power and cables (unplugged extension cables, a missing adapter, a shared 4-way splitter),
  then weak Wi-Fi at some spots, and rarely firmware.
- A red LED only means power. If a full restart or replug doesn't fix a board, look at power or hardware: the
  firmware already restarts itself for every software fault it can detect.
- One pair's connection problem is that board (signal, power, placement); every board silent at once is the
  network, the allow list or the website.
- Ask the network owner before adding firmware workarounds: IST's MAC allow list replaced all the eduroam login
  trouble.
