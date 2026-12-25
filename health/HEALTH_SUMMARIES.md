## Health summary 2026-11-27
Data: Wed 11-25 16:01 to Fri 11-27 16:01 (Waterloo time). Problems: 0 (no alert).

### Verdict
No problems found.

### Problems and what to do
None.

### Connection
- Delivered reports ranged from 97.9% to 99.4% across the pairs, with pair 1 being the lowest at 97.9%.
- Pair 1 had 11 gaps of 2+ minutes, with the most during 19:00 (5), 16:00 (2), and 18:00 (2).
- Pair 2 had 2 gaps of 2+ minutes, occurring at 17:00 (1) and 21:00 (1).
- No pairs were silent.

### Cycles and detection
- Washer sj-w2 was the busiest machine with 14 cycles, while dryer sj-d1 was the quietest with 7 cycles.
- Median cycle lengths were 45 to 50 minutes for dryers and 36 to 37 minutes for washers.
- While idle, dryer sj-d1's highest reading was 2.5, reaching the 2.5 start threshold, and 27 reports came within 15% of it. Dryer sj-d2 reached 4.4, just under the 4.51 threshold, with 12 reports within 15% of it. Washers sj-w1 and sj-w2 reached highest idle readings of 115459 and 94902 against thresholds of 120000 and 100000, each with 1 report within 15% of its threshold.
- Worth watching: sj-d1: 2 false start(s) in 2 days (ran under 2 min, not counted as cycles) at Thu 11-26 08:10, Fri 11-27 12:22; 1 of them while neighbour sj-w1 was running.
- Worth watching: sj-w1: 1 cycle(s) ran to the 42 min hard cap at Thu 11-26 20:20 (sj-w2 also running).
- Worth watching: sj-d2: 7 false start(s) in 2 days (ran under 2 min, not counted as cycles) at Wed 11-25 22:04, Thu 11-26 12:20, Thu 11-26 15:12, Thu 11-26 16:44, Fri 11-27 10:44, Fri 11-27 12:00, Fri 11-27 15:51; 7 of them while neighbour sj-w2 was running.
- Worth watching: sj-w2: 1 cycle(s) ran to the 42 min hard cap at Thu 11-26 20:31 (sj-w1 also running).

### Laundry room usage
- Based on 4 monitored machines from Mon 11-23 16:01 to Fri 11-27 16:01 (4 days).
- The busiest times of day were 20:00-21:00 (1.35 of 4 machines running on average), 11:00-12:00 (1.33 of 4 machines running on average), and 12:00-13:00 (1.25 of 4 machines running on average).
- The quietest daytime hours between 08:00 and 23:00 were 09:00-10:00 (0.09 of 4 machines running on average), 08:00-09:00 (0.25 of 4 machines running on average), and 16:00-17:00 (0.48 of 4 machines running on average).
- Thu 11-26 was the busiest full day with 24 cycles started (busiest hour 20:00-21:00), and Tue 11-24 was the quietest full day with 9 cycles started (busiest hour 20:00-21:00). Mon 11-23 (1 cycle) and Fri 11-27 (12 cycles) were only partly covered.

### Board health
- Each pair had 1 planned restart and 0 unplanned restarts; pair 1 had 1 website-unreachable reset.
- All sensors on all monitored machines are ok.
- Lowest free memory was 83 KB on pair 2 and 88 KB on pair 1.

### Trend since last summary
First summary, no trend yet.

<details><summary>Numbers</summary>

| Pair | Reports arrived | Gaps 2+ min | Longest gap | Unplanned restarts | Website resets | Dryer cycles | Washer cycles | Washer 25:00 / 42:00 ends |
|---|---|---|---|---|---|---|---|---|
| 1 | 97.9% | 11 | 10.3 min | 0 | 1 | 7 | 10 | 0 / 1 of 10 |
| 2 | 99.4% | 2 | 2.3 min | 0 | 0 | 12 | 14 | 0 / 1 of 10 |

</details>

<!-- health-stats {"1":{"deliveredPct":97.9,"gaps2min":11,"unplannedRestarts":0,"dryerCycles":7,"washerCycles":10},"2":{"deliveredPct":99.4,"gaps2min":2,"unplannedRestarts":0,"dryerCycles":12,"washerCycles":14}} -->
<!-- health-events [{"id":"sj-w1","kind":"cap","end":"2026-11-27T01:20:06.607Z","with":["sj-w2"]},{"id":"sj-w2","kind":"cap","end":"2026-11-27T01:31:38.347Z","with":["sj-w1"]}] -->

## Health summary 2026-12-01
Data: Sun 11-29 05:05 to Tue 12-01 05:05 (Waterloo time). Problems: 0 (no alert).

### Verdict
No problems found.

### Problems and what to do
None.

### Connection
- Delivered reports ranged from 96.3% on pair 1 to 99.9% on pair 2.
- Pair 1 was the worst pair with 96.3% delivered reports.
- Pair 1 had 19 gaps of 2+ min, with the most at 20:00 (7), 15:00 (4), 16:00 (3).
- Pair 2 had 0 gaps of 2+ min.
- No pair was silent.

### Cycles and detection
- Busiest machine: dryer sj-d1 with 15 cycles; quietest machine: dryer sj-d2 with 13 cycles.
- Typical cycle lengths: median 50 min for dryer sj-d1, 45 min for dryer sj-d2, 35 min for washer sj-w1, and 36 min for washer sj-w2.
- While idle, dryer sj-d1's highest reading was 2.49, just under the 2.5 that starts a cycle; 20 reports came within 85-100% of it. While idle, dryer sj-d2's highest reading was 4.49, just under the 4.51 that starts a cycle; 19 reports came within 85-100% of it. Washers sj-w1 and sj-w2 never came close to their start thresholds while idle.
- Worth watching: sj-d1: 1 false start(s) in 2 days (ran under 2 min, not counted as cycles) at Sun 11-29 10:27; no neighbouring machine was running at those times.
- Worth watching: sj-d2: 7 false start(s) in 2 days (ran under 2 min, not counted as cycles) at Sun 11-29 09:04, Sun 11-29 11:01, Sun 11-29 11:27, Sun 11-29 14:30, Sun 11-29 19:20, Mon 11-30 09:47, Mon 11-30 10:05; 7 of them while neighbour sj-w2 was running.

### Laundry room usage
- Based on 4 monitored machines from Fri 11-27 05:05 to Tue 12-01 05:05 (4 days).
- Busiest times of day: 16:00-17:00 (1.83 of 4 machines running on average), 15:00-16:00 (1.68 of 4 machines running on average), and 19:00-20:00 (1.63 of 4 machines running on average).
- Quietest daytime times: 08:00-09:00 (0.45 of 4 machines running on average), 09:00-10:00 (0.82 of 4 machines running on average), and 21:00-22:00 (0.98 of 4 machines running on average).
- Full days: Sat 11-28 was the busiest with 31 cycles (busiest hour 12:00-13:00); Sun 11-29 was the quietest with 27 cycles (busiest hour 15:00-16:00). Mon 11-30 had 28 cycles (busiest hour 18:00-19:00). Fri 11-27 was only partly covered with 27 cycles (busiest hour 23:00-00:00).

### Board health
- 2 planned restarts (1 per pair) and 1 unplanned restart (pair 1: Sun 11-29 16:58 software restart).
- Sensors were ok on all machines.
- Lowest free memory was 80 KB on pair 1 and 90 KB on pair 2.

### Trend since last summary
- Pair 1 delivered reports: worse (96.3% vs 97.9%); gaps: worse (19 vs 11); unplanned restarts: worse (1 vs 0); dryer cycles: more (15 vs 7); washer cycles: more (14 vs 10).
- Pair 2 delivered reports: better (99.9% vs 99.4%); gaps: better (0 vs 2); unplanned restarts: the same (0 vs 0); dryer cycles: more (13 vs 12); washer cycles: fewer (13 vs 14).

<details><summary>Numbers</summary>

| Pair | Reports arrived | Gaps 2+ min | Longest gap | Unplanned restarts | Website resets | Dryer cycles | Washer cycles | Washer 25:00 / 42:00 ends |
|---|---|---|---|---|---|---|---|---|
| 1 | 96.3% | 19 | 3.2 min | 1 | 0 | 15 | 14 | 0 / 0 of 10 |
| 2 | 99.9% | 0 | 0.8 min | 0 | 0 | 13 | 13 | 0 / 0 of 10 |

</details>

<!-- health-stats {"1":{"deliveredPct":96.3,"gaps2min":19,"unplannedRestarts":1,"dryerCycles":15,"washerCycles":14},"2":{"deliveredPct":99.9,"gaps2min":0,"unplannedRestarts":0,"dryerCycles":13,"washerCycles":13}} -->
<!-- health-events [] -->

## Health summary 2026-12-05
Data: Wed 12-02 21:58 to Fri 12-04 21:58 (Waterloo time). Problems: 2 (alert sent as a GitHub issue).

### Verdict
2 problems need action: sj-d1, sj-d2.

### Problems and what to do
- **sj-d1**: 2 cycles switched off and back on 3+ times (worst cycle in 5 pieces); started Thu 12-03 18:30 (5 pieces), Thu 12-03 20:18 (4 pieces). Likely cause: the reading dips below the threshold mid-cycle. Do: lower dryerOnThreshold a little.
- **sj-d2**: 1 cycles switched off and back on 3+ times (worst cycle in 8 pieces); started Thu 12-03 18:18 (8 pieces). Likely cause: the reading dips below the threshold mid-cycle. Do: lower dryerOnThreshold a little.

### Connection
- Delivered reports ranged from 86.4% to 100%, with pair 1 being the worst.
- Pair 1 had 74 gaps of 2+ min, with the most occurring at 20:00 (12), 17:00 (10), and 18:00 (8).
- Pair 2 had 0 gaps of 2+ min.
- No pairs are silent.

### Cycles and detection
- Dryer sj-d2 and washer sj-w2 were the busiest machines with 15 cycles each; washer sj-w1 was the quietest with 9 cycles, while dryer sj-d1 had 10 cycles.
- Typical dryer cycles had medians of 45 min on sj-d2 and 50 min on sj-d1; typical washer cycles had medians of 35 min on sj-w1 and 38 min on sj-w2.
- While idle, dryer sj-d1's highest reading was 2.5, matching the 2.5 start threshold, with 10 reports coming within 15% of it.
- While idle, dryer sj-d2's highest reading was 4.51, matching the 4.51 start threshold, with 18 reports coming within 15% of it.
- Washers sj-w1 and sj-w2 never came close to falsely starting while idle, with highest readings of 103374 (threshold 120000; 1 report near threshold) and 94747 (threshold 100000; 1 report near threshold).
- Worth watching: sj-d2: 9 false start(s) in 2 days (ran under 2 min, not counted as cycles) at Thu 12-03 10:33, Thu 12-03 15:46, Thu 12-03 20:24, Fri 12-04 08:06, Fri 12-04 10:01, Fri 12-04 10:25, Fri 12-04 16:31, Fri 12-04 17:54, Fri 12-04 21:17; 9 of them while neighbour sj-w2 was running.
- Worth watching: sj-w2: 2 cycle(s) ended exactly on the 25 min first-fill timer (no refill detected) at Thu 12-03 21:50 (sj-w1 also running), Fri 12-04 19:24.
- Worth watching: sj-w2: 6 cycle(s) ran to the 42 min hard cap at Tue 12-01 13:01 (sj-w1 also running), Tue 12-01 20:38, Wed 12-02 11:56, Thu 12-03 20:39 (sj-w1 also running), Fri 12-04 10:32 (sj-w1 also running), Fri 12-04 14:26.

### Laundry room usage
- Based on 4 monitored machines from Mon 11-30 21:58 to Fri 12-04 21:58 (4 days).
- The busiest times of day were 20:00-21:00 (1.28 of 4 machines running on average), 12:00-13:00 (1.25 of 4 machines running on average), and 13:00-14:00 (1.25 of 4 machines running on average).
- The quietest daytime times were 08:00-09:00 (0.28 of 4 machines running on average), 09:00-10:00 (0.28 of 4 machines running on average), and 18:00-19:00 (0.39 of 4 machines running on average).
- Among full days, Thu 12-03 was the busiest with 23 cycles started (busiest hour 21:00-22:00) and Wed 12-02 was the quietest with 8 cycles started (busiest hour 11:00-12:00); Mon 11-30 (2 cycles, busiest hour 22:00-23:00) and Fri 12-04 (26 cycles, busiest hour 13:00-14:00) were only partly covered.

### Board health
- Each pair had 1 planned restart and 0 unplanned restarts; pair 1 had 3 website-unreachable resets.
- All dryer vibration sensors and washer sensors reported ok.
- Lowest free memory was 76 KB on pair 1 and 89 KB on pair 2.

### Trend since last summary
- For pair 1, delivered reports got worse at 86.4% compared to 96.3%, 2+ min gaps got worse at 74 compared to 19, unplanned restarts got better at 0 compared to 1, dryer cycles were fewer at 10 compared to 15, and washer cycles were fewer at 9 compared to 14.
- For pair 2, delivered reports got better at 100% compared to 99.9%, 2+ min gaps stayed the same at 0 compared to 0, unplanned restarts stayed the same at 0 compared to 0, dryer cycles were more at 15 compared to 13, and washer cycles were more at 15 compared to 13.

<details><summary>Numbers</summary>

| Pair | Reports arrived | Gaps 2+ min | Longest gap | Unplanned restarts | Website resets | Dryer cycles | Washer cycles | Washer 25:00 / 42:00 ends (4 days) |
|---|---|---|---|---|---|---|---|---|
| 1 | 86.4% | 74 | 11.3 min | 0 | 3 | 10 | 9 | 0 / 0 of 11 |
| 2 | 100% | 0 | 1.2 min | 0 | 0 | 15 | 15 | 2 / 6 of 23 |

</details>

<!-- health-stats {"1":{"deliveredPct":86.4,"gaps2min":74,"unplannedRestarts":0,"dryerCycles":10,"washerCycles":9},"2":{"deliveredPct":100,"gaps2min":0,"unplannedRestarts":0,"dryerCycles":15,"washerCycles":15}} -->
<!-- health-events [{"id":"sj-w2","kind":"full","end":"2026-12-04T02:50:49.524Z","with":["sj-w1"]},{"id":"sj-w2","kind":"full","end":"2026-12-05T00:24:27.456Z","with":[]},{"id":"sj-w2","kind":"cap","end":"2026-12-01T18:01:01.403Z","with":["sj-w1"]},{"id":"sj-w2","kind":"cap","end":"2026-12-02T01:38:16.408Z","with":[]},{"id":"sj-w2","kind":"cap","end":"2026-12-02T16:56:47.109Z","with":[]},{"id":"sj-w2","kind":"cap","end":"2026-12-04T01:39:40.106Z","with":["sj-w1"]},{"id":"sj-w2","kind":"cap","end":"2026-12-04T15:32:35.022Z","with":["sj-w1"]},{"id":"sj-w2","kind":"cap","end":"2026-12-04T19:26:45.365Z","with":[]}] -->

## Health summary 2026-12-09
Data: Mon 12-07 00:58 to Wed 12-09 00:58 (Waterloo time). Problems: 2 (alert sent as a GitHub issue).

### Verdict
2 problems need action: sj-d1, sj-d2.

### Problems and what to do
- **sj-d1**: 14 resets because no report reached the website for 5 min. Likely cause: the board couldn't reach the website for 5+ min several times. Do: if many pairs show it, check if the Wi-Fi, allow list or website was down.
- **sj-d2**: 4 cycles switched off and back on 3+ times (worst cycle in 65 pieces); started Mon 12-07 19:34 (4 pieces), Tue 12-08 16:41 (5 pieces), Tue 12-08 17:35 (24 pieces), Tue 12-08 21:13 (65 pieces). Likely cause: the reading dips below the threshold mid-cycle. Do: lower dryerOnThreshold a little.

### Connection
- Delivered reports ranged from 74.4% to 99.1% across the pairs.
- Pair 1 was the worst pair at 74.4% delivered.
- Pair 1 had 162 gaps of 2+ min, with the most at 14:00 (20), 21:00 (19), and 18:00 (18). Pair 2 had 2 gaps of 2+ min, at 20:00 (1) and 23:00 (1).
- No monitored pair is silent.

### Cycles and detection
- Dryer sj-d2 was the busiest machine with 12 cycles, followed by washer sj-w2 with 10 cycles; dryer sj-d1 and washer sj-w1 were the quietest with 9 cycles each.
- Typical median cycle lengths were 12 min for dryer sj-d1, 45 min for dryer sj-d2, 35 min for washer sj-w1, and 38 min for washer sj-w2.
- While idle, dryer sj-d1's highest reading was 2.49, just under the 2.5 that starts a cycle, with 17 reports coming within 15% of it. Dryer sj-d2's highest idle reading was 4.5, just under the 4.51 start threshold, with 112 reports within 15% of it. Washer sj-w2 reached 95467 against its 100000 start threshold, with 1 report within 15% of it. Washer sj-w1 never came close to falsely starting while idle.
- Worth watching: sj-d1: 2 false start(s) in 2 days (brief running blips, none lasting 2 min, not counted as cycles) at Mon 12-07 14:34, Tue 12-08 16:39; 2 of them while neighbour sj-w2 was running.
- Worth watching: sj-d2: 5 false start(s) in 2 days (brief running blips, none lasting 2 min, not counted as cycles) at Mon 12-07 14:39, Mon 12-07 16:59, Tue 12-08 17:27, Tue 12-08 20:11, Tue 12-08 22:54; 3 of them while neighbour sj-w2 was running.
- Worth watching: sj-w2: 3 cycle(s) ended exactly on the 25 min first-fill timer (no refill detected) at Sat 12-05 09:10, Sun 12-06 22:36 (sj-w1 also running), Mon 12-07 11:25.
- Worth watching: sj-w2: 3 cycle(s) ran to the 42 min hard cap at Sat 12-05 22:00 (sj-w1 also running), Sun 12-06 17:45, Mon 12-07 14:44 (sj-w1 also running).

### Laundry room usage
- Based on 4 monitored machines from Sat 12-05 00:58 to Wed 12-09 00:58 (4 days).
- The busiest times of day were 13:00-14:00 (1.59 of 4 machines running on average), 20:00-21:00 (1.49 machines), and 11:00-12:00 (1.41 machines).
- The quietest daytime hours were 08:00-09:00 (0.06 of 4 machines running on average), 09:00-10:00 (0.75 machines), and 21:00-22:00 (0.84 machines).
- Among full days, the busiest was Sun 12-06 with 32 cycles started (busiest hour 10:00-11:00), and the quietest was Tue 12-08 with 16 cycles started (busiest hour 16:00-17:00). Sat 12-05 had 39 cycles started (busiest hour 11:00-12:00), but was only partly covered.

### Board health
- Pair 1 had 0 planned restarts and 0 unplanned restarts, but had 14 website-unreachable resets. Pair 2 had 1 planned restart and 1 unplanned restart (watchdog at Mon 12-07 20:54 after running 10.5 h).
- All sensors are ok.
- The lowest free memory was 70 KB on pair 1 (pair 2 had 86 KB).

### Trend since last summary
- Pair 1: delivered reports were worse (74.4% vs 86.4%), 2+ min gaps were worse (162 vs 74), unplanned restarts were the same (0 vs 0), dryer cycles were fewer (9 vs 10), and washer cycles were the same (9 vs 9).
- Pair 2: delivered reports were worse (99.1% vs 100%), 2+ min gaps were worse (2 vs 0), unplanned restarts were worse (1 vs 0), dryer cycles were fewer (12 vs 15), and washer cycles were fewer (10 vs 15).

<details><summary>Numbers</summary>

| Pair | Reports arrived | Gaps 2+ min | Longest gap | Unplanned restarts | Website resets | Dryer cycles | Washer cycles | Washer 25:00 / 42:00 ends (4 days) |
|---|---|---|---|---|---|---|---|---|
| 1 | 74.4% | 162 | 24.9 min | 0 | 14 | 9 | 9 | 0 / 0 of 24 |
| 2 | 99.1% | 2 | 2.1 min | 1 | 0 | 12 | 10 | 3 / 3 of 32 |

</details>

<!-- health-stats {"1":{"deliveredPct":74.4,"gaps2min":162,"unplannedRestarts":0,"dryerCycles":9,"washerCycles":9},"2":{"deliveredPct":99.1,"gaps2min":2,"unplannedRestarts":1,"dryerCycles":12,"washerCycles":10}} -->
<!-- health-events [{"id":"sj-w2","kind":"full","end":"2026-12-05T14:10:08.587Z","with":[]},{"id":"sj-w2","kind":"full","end":"2026-12-07T03:36:37.877Z","with":["sj-w1"]},{"id":"sj-w2","kind":"full","end":"2026-12-07T16:25:24.996Z","with":[]},{"id":"sj-w2","kind":"cap","end":"2026-12-06T03:00:14.464Z","with":["sj-w1"]},{"id":"sj-w2","kind":"cap","end":"2026-12-06T22:45:51.394Z","with":[]},{"id":"sj-w2","kind":"cap","end":"2026-12-07T19:44:05.823Z","with":["sj-w1"]}] -->

## Health summary 2026-12-13
Data: Fri 12-11 04:13 to Sun 12-13 04:13 (Waterloo time). Problems: 2 (alert sent as a GitHub issue).

### Verdict
2 problems need action: sj-w1, sj-d2.

### Problems and what to do
- **sj-w1**: Dryer board is reporting but hasn't heard its washer for 1751 min (last report Fri 12-11 23:02). Likely cause: washer board unpowered, loose cable, or out of Bluetooth range. Do: check the washer board's power first.
- **sj-d2**: 6 cycles switched off and back on 3+ times (worst cycle in 19 pieces); started Fri 12-11 16:05 (14 pieces), Fri 12-11 18:58 (19 pieces), Fri 12-11 22:27 (12 pieces), Sat 12-12 09:05 (5 pieces), and Sat 12-12 10:45 (11 pieces). There was no sudden change (17 of 34 cycles in 4 days flickered, typical running reading 11.63 vs start threshold 4.51). Likely cause: the readings while running dip just below the threshold. Do: lower dryerOnThreshold a little on /test/nodes (in small steps if the same dryer also has false starts, since a lower threshold causes more of them).

### Connection
- Delivered reports ranged from 86.8% to 100%, with Pair 1 being the worst.
- Pair 1 had 72 gaps of 2+ min, with the most occurring at 22:00 (14 gaps), 23:00 (14 gaps), and 21:00 (13 gaps); its longest gap was 20.6 min starting Fri 12-11 22:29.
- Pair 2 had 0 gaps of 2+ min, with a longest gap of 1 min starting Fri 12-11 17:24.
- No pairs were completely silent.

### Cycles and detection
- Dryer sj-d2 was the busiest machine with 15 cycles, while washer sj-w1 was the quietest with 3 cycles. Dryer sj-d1 ran 7 cycles and washer sj-w2 ran 7 cycles.
- Typical cycle lengths were median 50 min for dryer sj-d1 (shortest 3 min at Fri 12-11 14:39, longest 103 min at Sat 12-12 11:02), median 45 min for dryer sj-d2 (shortest 9 min at Fri 12-11 16:05, longest 71 min at Sat 12-12 09:05), median 35 min for washer sj-w1 (shortest 35 min at Fri 12-11 11:13, longest 36 min at Fri 12-11 14:07), and median 39 min for washer sj-w2 (shortest 38 min at Sat 12-12 10:22, longest 41 min at Fri 12-11 14:20).
- While idle, dryer sj-d2's highest reading was 4.5, just under the 4.51 that starts a cycle, and 395 reports came within 15% of it. Dryer sj-d1 reached 2.46 against its 2.5 threshold (4 reports within 15%), and washer sj-w2 reached 94558 against its 100000 threshold (2 reports within 15%). Washer sj-w1 never came close to falsely starting, with a high of 69172 against its 120000 threshold and 0 reports within 15%.
- Worth watching: sj-d2: 7 false start(s) in 2 days (brief running blips, none lasting 2 min, not counted as cycles) at Fri 12-11 15:50, Fri 12-11 16:23, Fri 12-11 19:35, Sat 12-12 10:25, Sat 12-12 12:31, Sun 12-13 01:21, Sun 12-13 02:33; 3 of them while neighbour sj-w2 was running.
- Worth watching: sj-w2: 2 cycle(s) ran to the 42 min hard cap at Thu 12-10 10:34 (sj-w1 also running), Fri 12-11 15:02 (sj-w1 also running).

### Laundry room usage
- Based on 4 monitored machines from Wed 12-09 04:13 to Sun 12-13 04:13 (4 days).
- The busiest hours were 12:00-13:00 (1.98 of 4 machines running on average), 11:00-12:00 (1.48 running), and 13:00-14:00 (1.45 running).
- The quietest daytime hours between 08:00 and 23:00 were 21:00-22:00 (0.02 running), 08:00-09:00 (0.24 running), and 16:00-17:00 (0.34 running).
- Wed 12-09 (27 cycles started, busiest hour 23:00-00:00) and Sun 12-13 (2 cycles started, busiest hour 01:00-02:00) were only partly covered. Among full days, Thu 12-10 was the busiest with 27 cycles started (busiest hour 09:00-10:00), Fri 12-11 had 20 cycles (busiest hour 12:00-13:00), and Sat 12-12 was the quietest with 12 cycles started (busiest hour 12:00-13:00).

### Board health
- Both boards had 1 planned restart and 0 unplanned restarts. Pair 1 had 5 website-unreachable resets, while Pair 2 had 0.
- All dryer and washer sensors reported ok.
- The lowest free memory was 81 KB on Pair 1 and 88 KB on Pair 2.

### Trend since last summary
- For Pair 1, delivered reports were better (86.8% vs 74.4%), 2+ min gaps were better (72 vs 162), and unplanned restarts stayed the same at 0. sj-d1 had fewer cycles (7 vs 9) and sj-w1 had fewer cycles (3 vs 9).
- For Pair 2, delivered reports were better (100% vs 99.1%), 2+ min gaps were better (0 vs 2), and unplanned restarts were better (0 vs 1). sj-d2 had more cycles (15 vs 12) and sj-w2 had fewer cycles (7 vs 10).

<details><summary>Numbers</summary>

| Pair | Reports arrived | Gaps 2+ min | Longest gap | Unplanned restarts | Website resets | Dryer cycles | Washer cycles | Washer 25:00 / 42:00 ends (4 days) |
|---|---|---|---|---|---|---|---|---|
| 1 | 86.8% | 72 | 20.6 min | 0 | 5 | 7 | 3 | 0 / 0 of 14 |
| 2 | 100% | 0 | 1 min | 0 | 0 | 15 | 7 | 0 / 2 of 19 |

</details>

<!-- health-stats {"1":{"deliveredPct":86.8,"gaps2min":72,"unplannedRestarts":0,"dryerCycles":7,"washerCycles":3},"2":{"deliveredPct":100,"gaps2min":0,"unplannedRestarts":0,"dryerCycles":15,"washerCycles":7}} -->
<!-- health-events [{"id":"sj-w2","kind":"cap","end":"2026-12-10T15:34:55.951Z","with":["sj-w1"]},{"id":"sj-w2","kind":"cap","end":"2026-12-11T20:02:15.416Z","with":["sj-w1"]}] -->

## Health summary 2026-12-17
Data: Mon 12-14 20:51 to Wed 12-16 20:51 (Waterloo time). Problems: 1 (alert sent as a GitHub issue).

### Verdict
1 problem needs action: sj-d2.

### Problems and what to do
- **sj-d2**: 8 cycles switched off and back on 3+ times, with the worst cycle in 42 pieces (cycle starts: Tue 12-15 20:25, Wed 12-16 09:15, Wed 12-16 09:50, Wed 12-16 12:56, Wed 12-16 15:42; 29 of 104 cycles flickered over the last 13 days). Likely cause: the readings while running dip just below the threshold. Do: lower dryerOnThreshold a little on /test/nodes (in small steps if the same dryer also has false starts, since a lower threshold causes more of them).

### Connection
- Delivered reports ranged from 99.5% to 100% across the pairs, with pair 1 being the worst at 99.5%.
- Pair 1 had 2 gaps of 2+ minutes, with the most at 21:00 (1) and 23:00 (1). Pair 2 had 0 gaps of 2+ minutes.
- No pairs are silent.

### Cycles and detection
- Dryer sj-d2 was the busiest machine with 16 cycles, while washer sj-w1 was the quietest with 2 cycles.
- Typical median cycle lengths were 50 minutes for dryer sj-d1, 45 minutes for dryer sj-d2, 37 minutes for washer sj-w1, and 38 minutes for washer sj-w2.
- While idle, dryer sj-d2's highest reading was 4.5, just below the 4.51 start threshold, with 344 reports within 15% of it; dryer sj-d1 reached 2.49 against its 2.5 start threshold, with 3 reports near it. Washers sj-w1 and sj-w2 never came close to their start thresholds while idle.
- Worth watching: sj-d2: 12 false start(s) in 2 days (brief running blips, none lasting 2 min, not counted as cycles) at Mon 12-14 21:27, Tue 12-15 01:56, Tue 12-15 04:54, Tue 12-15 08:17, Tue 12-15 09:52, Tue 12-15 10:23, Tue 12-15 14:05, Wed 12-16 08:44, Wed 12-16 11:29, Wed 12-16 15:19, Wed 12-16 17:37, Wed 12-16 20:46; 9 of them while neighbour sj-w2 was running.
- Worth watching: sj-w2: 2 cycle(s) ended exactly on the 25 min first-fill timer (no refill detected) at Mon 12-14 18:02 (sj-w1 also running), Mon 12-14 18:49.
- Worth watching: sj-w2: 3 cycle(s) ran to the 42 min hard cap at Sun 12-13 10:48, Sun 12-13 11:57, Sun 12-13 20:53.

### Laundry room usage
- Based on 4 monitored machines from Sat 12-12 20:51 to Wed 12-16 20:51 (4 days), there were 30 washer cycles and 38 dryer cycles.
- The busiest hours were 11:00-12:00 (1.07 machines running on average), 15:00-16:00 (0.91), and 17:00-18:00 (0.81).
- The quietest daytime hours were 19:00-20:00 (0 machines running), 20:00-21:00 (0.38), and 13:00-14:00 (0.44).
- Among fully covered days, Mon 12-14 was the busiest with 21 cycles started (busiest hour 21:00-22:00) and Sun 12-13 was the quietest with 13 cycles started (busiest hour 11:00-12:00). Sat 12-12 (1 cycle started, busiest hour 22:00-23:00) and Wed 12-16 (18 cycles started, busiest hour 09:00-10:00) were only partly covered.

### Board health
- Both boards had 2 planned restarts and 0 unplanned restarts.
- All dryer and washer sensors are working normally.
- Lowest free memory was 88 KB on both pair 1 and pair 2.

### Trend since last summary
- Pair 1: delivered reports improved from 86.8% to 99.5% (better), 2+ minute gaps decreased from 72 to 2 (better), and unplanned restarts stayed at 0 (the same). Dryer cycles remained the same at 7, while washer cycles were fewer, dropping from 3 to 2.
- Pair 2: delivered reports remained at 100% (the same), 2+ minute gaps remained at 0 (the same), and unplanned restarts stayed at 0 (the same). Dryer cycles were more, rising from 15 to 16, and washer cycles were more, rising from 7 to 12.

<details><summary>Numbers</summary>

| Pair | Reports arrived | Gaps 2+ min | Longest gap | Unplanned restarts | Website resets | Dryer cycles | Washer cycles | Washer 25:00 / 42:00 ends (4 days) |
|---|---|---|---|---|---|---|---|---|
| 1 | 99.5% | 2 | 2.1 min | 0 | 0 | 7 | 2 | 0 / 0 of 4 |
| 2 | 100% | 0 | 0.8 min | 0 | 0 | 16 | 12 | 2 / 3 of 26 |

</details>

<!-- health-stats {"1":{"deliveredPct":99.5,"gaps2min":2,"unplannedRestarts":0,"dryerCycles":7,"washerCycles":2},"2":{"deliveredPct":100,"gaps2min":0,"unplannedRestarts":0,"dryerCycles":16,"washerCycles":12}} -->
<!-- health-events [{"id":"sj-w2","kind":"full","end":"2026-12-14T23:02:33.615Z","with":["sj-w1"]},{"id":"sj-w2","kind":"full","end":"2026-12-14T23:49:51.786Z","with":[]},{"id":"sj-w2","kind":"cap","end":"2026-12-13T15:48:39.137Z","with":[]},{"id":"sj-w2","kind":"cap","end":"2026-12-13T16:57:03.390Z","with":[]},{"id":"sj-w2","kind":"cap","end":"2026-12-14T01:53:12.563Z","with":[]}] -->

## Health summary 2026-12-21
Data: Fri 12-18 19:34 to Sun 12-20 19:34 (Waterloo time). Problems: 1 (alert sent as a GitHub issue).

### Verdict
1 problem needs action: sj-d2.

### Problems and what to do
- **sj-d2**: 8 cycles switched off and back on 3+ times (worst cycle in 59 pieces); started Sat 12-19 16:08 (11 pieces), Sun 12-20 01:35 (59 pieces), Sun 12-20 10:25 (19 pieces), Sun 12-20 13:39 (27 pieces), Sun 12-20 14:35 (32 pieces), after starting suddenly at Sun 12-06 19:56 (98 of 98 cycles ran cleanly before, 40 of 114 flickered since). Likely cause: the sensor or the board was probably knocked, loosened or moved. Do: check it is firmly attached where it was, then watch one load on /test/live, and do not change the threshold until then.

### Connection
- Delivered report rates ranged from 99.8% to 99.9%, with pair 1 being the worst at 99.8%.
- Pair 1 had 1 gap of 2+ min (busiest gap hour 12:00 with 1), and pair 2 had 1 gap of 2+ min (busiest gap hour 14:00 with 1).
- No pairs are silent; both boards reported on schedule at Sun 12-20 19:34.

### Cycles and detection
- Dryer sj-d2 was the busiest machine with 22 cycles, while washer sj-w1 was the quietest with 13 cycles (dryer sj-d1 had 19 cycles, and washer sj-w2 had 18 cycles).
- Typical cycle lengths were a median of 47 min for dryer sj-d1, 45 min for dryer sj-d2, 34 min for washer sj-w1, and 38 min for washer sj-w2.
- While idle, dryer sj-d2 came closest to falsely starting: its highest idle reading was 4.5, just below the 4.51 start threshold, with 361 reports within 15% of it; dryer sj-d1 reached 2.49 against its 2.5 threshold with 33 reports nearby. Washers sj-w1 and sj-w2 rarely came close to their start thresholds while idle (1 report near 120000 for sj-w1, and 4 reports near 100000 for sj-w2).
- Worth watching: sj-d1: 3 false start(s) in 2 days (brief running blips, none lasting 2 min, not counted as cycles) at Fri 12-18 21:23, Sun 12-20 01:10, Sun 12-20 15:40; 2 of them while neighbour sj-w1 was running.
- Worth watching: sj-d2: 12 false start(s) in 2 days (brief running blips, none lasting 2 min, not counted as cycles) at Fri 12-18 19:48, Fri 12-18 20:31, Fri 12-18 23:25, Sat 12-19 12:38, Sat 12-19 13:38, Sat 12-19 13:47, Sat 12-19 14:01, Sat 12-19 14:11, Sat 12-19 22:16, Sun 12-20 08:53, Sun 12-20 10:50, Sun 12-20 17:47; 9 of them while neighbour sj-w2 was running.
- Worth watching: sj-w2: 2 cycle(s) ended exactly on the 25 min first-fill timer (no refill detected) at Thu 12-17 08:27, Sat 12-19 09:33.
- Worth watching: sj-w2: 4 cycle(s) ran to the 42 min hard cap at Thu 12-17 19:17 (sj-w1 also running), Fri 12-18 07:34, Fri 12-18 16:17 (sj-w1 also running), Fri 12-18 19:52 (sj-w1 also running).

### Laundry room usage
- Based on 4 monitored machines from Wed 12-16 19:34 to Sun 12-20 19:34 (4 days), 62 washer cycles and 70 dryer cycles were completed.
- Busiest hours were 12:00-13:00 (2.34 of 4 machines running on average), 15:00-16:00 (2.04 machines), and 14:00-15:00 (1.8 machines).
- Quietest daytime hours (08:00-23:00) were 08:00-09:00 (0.37 of 4 machines running on average), 17:00-18:00 (0.57 machines), and 19:00-20:00 (0.58 machines).
- Among fully covered days, Sat 12-19 was the busiest with 35 cycles started (busiest hour 12:00-13:00) and Fri 12-18 was the quietest with 28 cycles started (busiest hour 15:00-16:00), while Thu 12-17 had 29 cycles (busiest hour 16:00-17:00). Wed 12-16 (9 cycles) and Sun 12-20 (31 cycles) were only partly covered.

### Board health
- Each board had 2 planned restarts, 0 unplanned restarts, and 0 website-unreachable resets.
- All dryer vibration sensors and washer sound sensors are ok.
- Lowest free memory was 88 KB on pair 2 and 90 KB on pair 1.

### Trend since last summary
- Pair 1 delivered report rate was better (99.8% vs 99.5%), 2+ min gaps were better (1 vs 2), unplanned restarts were the same (0 vs 0), dryer cycles were more (19 vs 7), and washer cycles were more (13 vs 2).
- Pair 2 delivered report rate was worse (99.9% vs 100%), 2+ min gaps were worse (1 vs 0), unplanned restarts were the same (0 vs 0), dryer cycles were more (22 vs 16), and washer cycles were more (18 vs 12).

<details><summary>Numbers</summary>

| Pair | Reports arrived | Gaps 2+ min | Longest gap | Unplanned restarts | Website resets | Dryer cycles | Washer cycles | Washer 25:00 / 42:00 ends (4 days) |
|---|---|---|---|---|---|---|---|---|
| 1 | 99.8% | 1 | 2 min | 0 | 0 | 19 | 13 | 0 / 0 of 24 |
| 2 | 99.9% | 1 | 2 min | 0 | 0 | 22 | 18 | 2 / 4 of 38 |

</details>

<!-- health-stats {"1":{"deliveredPct":99.8,"gaps2min":1,"unplannedRestarts":0,"dryerCycles":19,"washerCycles":13},"2":{"deliveredPct":99.9,"gaps2min":1,"unplannedRestarts":0,"dryerCycles":22,"washerCycles":18}} -->
<!-- health-events [{"id":"sj-w2","kind":"full","end":"2026-12-17T13:27:31.735Z","with":[]},{"id":"sj-w2","kind":"full","end":"2026-12-19T14:33:02.660Z","with":[]},{"id":"sj-w2","kind":"cap","end":"2026-12-18T00:17:33.402Z","with":["sj-w1"]},{"id":"sj-w2","kind":"cap","end":"2026-12-18T12:34:20.287Z","with":[]},{"id":"sj-w2","kind":"cap","end":"2026-12-18T21:17:28.492Z","with":["sj-w1"]},{"id":"sj-w2","kind":"cap","end":"2026-12-19T00:52:51.053Z","with":["sj-w1"]}] -->

## Health summary 2026-12-25
Data: Tue 12-22 20:31 to Thu 12-24 20:31 (Waterloo time). Problems: 0 (no alert).

### Verdict
No problems found.

### Problems and what to do
None.

### Connection
- Delivered reports ranged from 99.9% to 100% across the pairs.
- The worst pair was pair 1, which delivered 99.9% of expected reports.
- Pair 1 had 1 gap of 2+ minutes (longest gap was 2 minutes starting Thu 12-24 01:57; the hour with the most was 01:00 with 1 gap), while pair 2 had no gaps of 2+ minutes.
- No pairs are silent.

### Cycles and detection
- The busiest machine was dryer sj-d2 with 3 cycles, and the quietest was washer sj-w2 with 1 cycle; dryer sj-d1 and washer sj-w1 each had 2 cycles.
- Typical washer cycle lengths had medians of 34 minutes for sj-w1 (shortest 34 minutes started Tue 12-22 20:50 and ended Tue 12-22 21:24) and 39 minutes for sj-w2 (started Wed 12-23 00:20 and ended Wed 12-23 00:59). Typical dryer cycle lengths had medians of 27 minutes for sj-d1 (shortest 4 minutes started Wed 12-23 01:44 and ended Wed 12-23 01:47) and 45 minutes for sj-d2 (longest 53 minutes started Tue 12-22 21:40 and ended Tue 12-22 22:33).
- While idle, dryer sj-d1's highest reading was 2.48, just under the 2.5 that starts a cycle; 3 reports came within 15% of it. While idle, dryer sj-d2's highest reading was 4.36, just under the 4.51 that starts a cycle; 5 reports came within 15% of it. While idle, washer sj-w2 reached 94518, below the 100000 that starts a cycle; 3 reports came within 15% of it. Washer sj-w1 never came close to its start threshold.
- Worth watching: sj-w2: 1 cycle(s) ended exactly on the 25 min first-fill timer (no refill detected) at Mon 12-21 20:10.
- Worth watching: sj-w2: 1 cycle(s) ran to the 42 min hard cap at Tue 12-22 12:40.

### Laundry room usage
- Based on 4 monitored machines from Sun 12-20 20:31 to Thu 12-24 20:31 (4 days).
- The busiest times of day were 15:00-16:00 (0.98 of 4 machines running on average), 20:00-21:00 (0.93 of 4 machines running on average), and 16:00-17:00 (0.89 of 4 machines running on average).
- The quietest daytime hours were 13:00-14:00 (0.17 of 4 machines running on average), 08:00-09:00 (0.18 of 4 machines running on average), and 14:00-15:00 (0.3 of 4 machines running on average).
- Mon 12-21 was the busiest full day with 28 cycles started (busiest hour 15:00-16:00), and Wed 12-23 was the quietest full day with 5 cycles started (busiest hour 01:00-02:00). Sun 12-20 had 5 cycles started (busiest hour 21:00-22:00) but was only partly covered.

### Board health
- There were 3 planned restarts (2 on pair 1, 1 on pair 2) and 0 unplanned restarts across all boards.
- All sensors reported ok.
- Lowest free memory was 90 KB across both pairs.

### Trend since last summary
- For pair 1, delivered reports were better (99.9% vs 99.8%), 2+ minute gaps were the same (1 vs 1), unplanned restarts were the same (0 vs 0), and machine usage was fewer cycles (dryer: 2 vs 19; washer: 2 vs 13).
- For pair 2, delivered reports were better (100% vs 99.9%), 2+ minute gaps were better (0 vs 1), unplanned restarts were the same (0 vs 0), and machine usage was fewer cycles (dryer: 3 vs 22; washer: 1 vs 18).

<details><summary>Numbers</summary>

| Pair | Reports arrived | Gaps 2+ min | Longest gap | Unplanned restarts | Website resets | Dryer cycles | Washer cycles | Washer 25:00 / 42:00 ends (4 days) |
|---|---|---|---|---|---|---|---|---|
| 1 | 99.9% | 1 | 2 min | 0 | 0 | 2 | 2 | 0 / 0 of 13 |
| 2 | 100% | 0 | 1 min | 0 | 0 | 3 | 1 | 1 / 1 of 14 |

</details>

<!-- health-stats {"1":{"deliveredPct":99.9,"gaps2min":1,"unplannedRestarts":0,"dryerCycles":2,"washerCycles":2},"2":{"deliveredPct":100,"gaps2min":0,"unplannedRestarts":0,"dryerCycles":3,"washerCycles":1}} -->
<!-- health-events [{"id":"sj-w2","kind":"full","end":"2026-12-22T01:10:41.847Z","with":[]},{"id":"sj-w2","kind":"cap","end":"2026-12-22T17:40:32.020Z","with":[]}] -->
