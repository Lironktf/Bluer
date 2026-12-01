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
