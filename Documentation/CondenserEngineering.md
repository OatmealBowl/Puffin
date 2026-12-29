# Puffin · Exhaust and feedwater

The simulated mechanism and its historical precedents

For operating settings see the [engineering watch](Engineering.md). The measurement tables below describe the Alpha 0.3 design trials. Costs, voyage results and full-ship behaviour can differ in the current edition.

**Fit the surface condenser, then try 40% regulator and 58% draught.** At cruise look for roughly 0.75 bar of vacuum, a moving return and a little under a litre in the receiver. Continue feeding the boiler. The engine-driven feed pump remains a separate purchase. With a full reserve, work the hand pump if there is space in the boiler. A flooded receiver diverts exhaust to atmosphere.

## Historical choice

[Scientific American, 25 January 1862, p. 52, diagram 5](https://www.survivorlibrary.com/library/scientific-american-1862-01-25-v06-n04.pdf#page=4) records a tube condenser on the 180 hp *Hercules*. Steam and cooling water occupied separate passages. A contemporary alternative, an external coil, appears in the [US National Museum catalogue, Stevens surface condenser of 1862](https://repository.si.edu/bitstream/10088/10218/1/USNMB_1731939_unit.pdf#page=119). That exhibit is a patent model. Later [1880 US Navy comparisons at Bristol](https://www.research.herreshoff.info/Docs/P00063_Launch_for_US_Navy.htm) describe small wooden Herreshoff launches with surface condensation in both simple and compound engines. These are precedents for the technology. An 1865 installation on a launch of Puffin's exact type remains an interpretation.

| Consideration | Inboard surface | Keel |
|---|---|---|
| Heat sink | A circulating pump supplies the tubes even when working against the lines | Water passing over exposed external tubing. Cooling varies with hull speed and current |
| Extraction | A wet air pump draws down pressure and clears liquid | Still needs air and liquid extraction for vacuum operation |
| Weight and space | More structure, pipework and shaft load, relatively protected | Less machinery aboard, additional hull fittings and exposed surface near the keel |
| Operator | One selector engages the train. Gauge and discharge show performance | Equally simple to select, less machinery visible aboard |
| Decision | Selected for repeatable response at low boat speed, accessible instruments and visible mechanical work | Credible alternative for a smaller or more crowded launch |

The [Boiler & Engineering Skills Training Trust, pp. 11–12](https://www.bestt.org.uk/_files/ugd/2e4fbf_f5910b5ee9eb49dc976f2e34db8b13ac.pdf#page=11) compares these layouts. The [New Zealand Maritime Museum's preserved launch *Puke*, pp. 11 and 20](https://cdn.aucklandunlimited.com/maritime/assets/media/puke-engineers-manual.pdf#page=21) uses a keel pipe, gauge, air pump, hotwell and separate feed pump with bypass. Puffin borrows the separation of duties. The inboard cooler, combined wet pump and three-litre receiver feeding a much larger reserve are design choices.

The [yard weight estimate](EngineFitter.md) places 135 kg at ship coordinates (0.296, 0.400, −1.121) m, plus up to 3 kg of liquid at (0.280, 0.385, −1.150) m. The axes are starboard, up and forward. The horizontal casing occupies about 0.83 m by 0.33 m across the flanges. The nominal weight penalty is 0.74% of the 18.31 t bench displacement. Fit in the machinery well avoids surrendering a cargo bay. Cooling throughput goes overboard, so the vessel never accumulates that mass.

## What the simulation counts

The following constants describe gameplay. They have no intended use as real machinery specifications.

* Engine admission still follows inlet pressure, regulator and shaft speed. Indicated torque rises by the effective exhaust vacuum divided by available inlet pressure difference, with a floor on the denominator near stall. The original steam-energy work bound remains in force. Both pump loads are paid from shaft work. A lighter regulator can hold similar speed.
* When selected, circulating and wet pumps follow angular travel in either direction. The cooling side moves up to 0.77 kg per turn. The wet pump moves up to 0.062 kg per turn, declining with low well level. The independent boiler pump still displaces up to 0.060 L per turn. A stopped shaft moves neither liquid. The control bypass disengages the circulation and extraction load.
* The cold stream is isolated seawater at a nominal 20 °C. Its heat-capacity rate C determines effective heat conductance C × (1 − exp(−10.7/C)) kW/K. A substep balances exhaust enthalpy against cooling and sensible heat carried by the liquid. Capacity at 91 °C, actual prime, steam carried off with air and remaining receiver space all constrain condensation. Unhandled steam vents automatically. The nominal purge is 0.97 g per turn. The bench can alter inlet availability and temperature to measure sensitivity.
* Trapped air and estimated vapour pressure limit the vacuum. The gauge builds over several seconds and loses vacuum rapidly when cooling falls away. A small receiver feeds the reserve as the wet pump turns. Both stores shed heat gradually. Returned sensible heat mixes into the reserve once. A hand stroke and an eccentric delivery both debit that mixed water and carry its actual heat into the boiler.
* Lifetime engine outflow equals atmospheric exhaust plus condensed mass. Condensed mass equals returned water plus liquid in the well plus yard drains. The steam whistle and safety lift draw upstream and remain separate from recovery. Their combined vent total is preserved across older saves. Legacy vent history has no separate whistle attribution.
* Exhaust heat equals atmospheric heat, rejection to sea, returned sensible heat, well heat, cooling losses and drains combined. The boiler and reservoir have separate energy balances. Pump work is included once under shaft losses. The well remains charged when the engine stops. Removal drains to the reserve first, then spills any unavoidable excess.
* Native calendar processing belongs to the runtime. The bench checks the plant's passive-seconds entry point. It always isolates propulsion and applies the same bounded physics as ordinary operation. At 7% draught, banking consumes remaining fuel and eventually expires. Zero still damps the fire out. No coal enters the fire automatically.

## Alpha 0.3 machinery bench results

The production plant ran on a still-water drag approximation, one-second outer steps, 8 ms maximum plant step and standard settings. A helper on the bench adds measured supplies and tends the grate and hand pump every 90 s as needed. Every case begins with the same cold light and runs until 6.3 bar before measurement. The figures below exclude that warm-up. They describe simulation, with no wind, waves, purchase, freight or harbour delays.

| 900 s after warm-up | Open cruise | Surface cruise | Open economy | Surface economy |
|---|---:|---:|---:|---:|
| Regulator / draught % | 45 / 65 | 40 / 58 | 32 / 46 | 28 / 38 |
| Mean kn | 5.413 | 5.371 | 4.648 | 4.548 |
| Mean RPM | 199.35 | 198.14 | 168.59 | 165.09 |
| Mean boiler bar | 6.024 | 6.052 | 6.037 | 6.138 |
| Mean vacuum bar | 0 | 0.751 | 0 | 0.806 |
| Coal kg | 15.871 | 14.185 | 11.295 | 9.368 |
| Engine outflow kg | 97.076 | 86.231 | 60.354 | 51.711 |
| Safety vent kg | 0 | 0 | 3.754 | 0 |
| Returned / well kg | 0 / 0 | 82.003 / 0.899 | 0 / 0 | 48.365 / 0.621 |
| Irrecoverable water kg | 97.076 | 3.329 | 64.108 | 2.725 |

Cruise captured 96.14% of exhaust and returned 95.1% during the test. The well retained the difference. The sea carried off 202.25 MJ and the return carried 18.17 MJ including its cold reference. About 11.32 MJ of that return was above 20 °C. The tank reached 33.57 °C and the condenser train consumed 137.05 kJ. With an identical 40% regulator, 58% draught and imposed 2.4 m/s inflow the 100-second comparison gave 181.38 versus 186.79 RPM and 50.29 versus 56.53 kJ of indicated work per kg admitted.

**Cooling sweep.** At 28% and 31% inlet availability the model condensed 90.23% and 95.04% respectively in 900 s. At 10% availability it managed 31.93%, at zero none. A fully primed 30 s pulse at 75% regulator converted about 98.2% of each second's final steam flow, despite much weaker vacuum of 0.32 bar. The full-demand 900 s trial averaged 94.91% capture. A high capture fraction alone cannot guarantee good efficiency. Overfiring can also waste water through the safety valve.

**Long runs.** Four combinations of open or condensing and manual or mechanical feed completed 24 simulated hours each. The bench reloads every three hours. The four runs plus shorter sweeps took 12.02 seconds of wall time on the development machine. A repeat with the bunker boundary checks took 22.30 seconds under concurrent load and produced identical CSV files. Long-run condensing capture was 96.53% by hand and 96.55% with mechanical feed. Mean speeds were 5.525 and 5.493 kn against 5.511 and 5.480 kn open. Maximum observed residuals were 4.01 × 10⁻¹¹ kg water, 6.00 × 10⁻⁹ kg fuel, 0.000121 kJ boiler, 1.22 × 10⁻⁸ kJ condenser, 6.83 × 10⁻⁹ kJ reservoir and 5.48 × 10⁻¹¹ kJ shaft. These are finite precision checks over the measured interval.

**Transitions.** Idle, cruise, maximum demand, astern, manual override, no feed, no cooling, full reserve, empty reserve, removal, restart and malformed records were exercised. At 536.25 simulated seconds after isolation the closed damper had burned 0.125 kg and retained 4.151 bar. The bank had burned 1.124 kg and retained 5.687 bar. A further five hours exhausted the bank. Over 180 seconds at equal inflow the 8, 16 and 2,000 ms outer steps agreed with 1,000 ms to reported precision. Across all six alternate steps the largest absolute return difference was under 0.000192 kg and pressure differed by under 0.000014 bar.

The earlier trials also exercised both bunker sizes, partial loading, refusal to downsize with excessive stock and retention of a loaded shovel. The shipyard stores the fitted option separately from the saved machinery state. Use a fresh career with the 0.6.0 beta.
