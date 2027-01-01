# Title
Pulsar

# Summary
Rotating neutron star whose beams of radiation are received as regular pulses

# Lead
A **pulsar** is a rotating, magnetised [[Neutron star|neutron star]] that emits beams of electromagnetic radiation from the regions of its magnetic poles. An observer whose line of sight is crossed by a beam receives one or two short pulses during each rotation. Periods range from 1.4 milliseconds to more than a minute.

The first pulsar was discovered in 1967 at Cambridge by [[s:Jocelyn Bell Burnell|Jocelyn Bell]] and [[s:Antony Hewish|Antony Hewish]]. [@hewish] More than 3,500 are now catalogued, nearly all of them in the Milky Way. [@atnf]

The extreme regularity of the pulses makes pulsars precise natural clocks. They have been used to test [[General relativity|general relativity]], to find the first planets outside the Solar System, to study the interstellar gas and to search for [[Gravitational wave|gravitational waves]] of very long period.

# History
In 1967, before the discovery was announced, [[s:Franco Pacini|Franco Pacini]] pointed out that a rotating, magnetised neutron star would emit large amounts of energy. [@pacini] In the same year Bell noticed a source whose signal repeated every 1.337 seconds. Artificial origin was briefly considered and then excluded, since further sources of the same kind were found in other parts of the sky. [@hewish]

[[s:Thomas Gold|Thomas Gold]] identified the objects as rotating neutron stars in 1968 and predicted that their rotation should slow down. [@gold] The pulsar in the Crab Nebula, with a period of 33 milliseconds, confirmed this. White dwarfs could be excluded, because they would be torn apart at such a rate of rotation.

[[s:Russell Alan Hulse|Russell Hulse]] and [[s:Joseph Hooton Taylor Jr.|Joseph Taylor]] found the first pulsar in a binary system in 1974. [@gw.hulse] The first millisecond pulsar followed in 1982. [@backer] In 1992 planets were discovered around the pulsar PSR B1257+12, the first confirmed outside the Solar System. [@wolszczan]

{img:chandra-crab}

# Rotation as the source of energy
## Loss of energy
A star with moment of inertia $I$ and period $P$ has the rotational energy $E=2\pi^2I/P^2$. When the period increases at the rate $\dot P$, energy is released at the rate
$$\dot E=-\frac{4\pi^2I\dot P}{P^3}$$
For the Crab pulsar, with $I=10^{38}$ kg m$^2$, this gives $4.5\times10^{31}$ W, about 120,000 times the luminosity of the Sun. The value agrees with the energy needed to keep the Crab Nebula shining.

## Magnetic field
If the loss is attributed to a rotating magnetic dipole in vacuum, the field at the equator follows as
$$B\approx3.2\times10^{15}\ \text{T}\,\sqrt{\frac{P\dot P}{\text{s}}}$$
The field of the Crab pulsar is about $4\times10^8$ T.

## Age and braking index
If the initial period was much shorter than the present one, the age is approximately
$$\tau=\frac{P}{2\dot P}$$
This gives about 1,260 years for the Crab pulsar, whose supernova was observed in 1054. The slowing is described more generally by $\dot\nu\propto-\nu^n$, where $\nu=1/P$. A pure dipole has $n=3$. Measured values are usually smaller, about 2.5 for the Crab pulsar, which shows that particles also carry away energy.

# Magnetosphere and emission
## Magnetosphere
[[s:Peter Goldreich|Peter Goldreich]] and William Julian showed in 1969 that the star cannot be surrounded by a vacuum. Electric forces at the surface pull out charged particles, which fill the surroundings. [@gj69] The particles rotate with the star up to the light cylinder, where the speed of rotation would equal that of light:
$$R_L=\frac{cP}{2\pi}\approx47{,}700\ \text{km}\times\frac{P}{1\ \text{s}}$$
Magnetic field lines extending beyond this distance are open. Particles escape along them as a wind.

{fig:lighthouse}

## Radiation
Above the magnetic poles electric fields accelerate particles to nearly the speed of light. They emit gamma rays, which convert into electrons and positrons in the strong field. The resulting plasma produces the radio waves. The radio emission is coherent, meaning that many particles radiate in phase, but the mechanism is not understood in detail. [@philippov]

Gamma rays originate farther out, near the light cylinder. The Fermi satellite has detected about 300 pulsars in gamma rays. [@fermipsr]

# Types
| Type | Period | Characteristics |
| Ordinary pulsar | 0.03–10 s | Mostly younger than $10^8$ years |
| Millisecond pulsar | 1.4–30 ms | Old, weak field, usually with a companion |
| Magnetar | 2–12 s | Very strong field, powered by magnetic energy |
| X-ray pulsar | Milliseconds to minutes or longer | Powered by matter falling from a companion |

Millisecond pulsars have been accelerated by matter from a companion star. This transferred angular momentum and is believed to have weakened the field. A typical example with $P=5$ ms and $\dot P=10^{-20}$ has a field of about $2\times10^4$ T and a characteristic age of 8 billion years.

# Propagation of the signal
Free electrons between the stars delay low frequencies more than high ones. The delay relative to infinite frequency is
$$\Delta t\approx4.15\ \text{ms}\times\frac{\text{DM}}{\text{pc cm}^{-3}}\left(\frac{\nu}{1\ \text{GHz}}\right)^{-2},\qquad\text{DM}=\int_0^dn_e\,dl$$
The dispersion measure DM gives an estimate of the distance if the density of electrons is known. The rotation of the plane of polarisation reveals interstellar magnetic fields.

# Pulsar timing
Arrival times are compared with a model that includes rotation, position, motion and, where present, the orbit. The accuracy can be better than a microsecond.

## Tests of general relativity
The orbit of the Hulse–Taylor pulsar shrinks at the rate expected from the emission of gravitational waves. [@gw.weis] The system PSR J0737−3039, discovered in 2003, consists of two pulsars orbiting each other in 2.45 hours. [@lyne04] Sixteen years of observation have confirmed the predicted emission of gravitational waves within 0.013 per cent. [@kramer21]

## Gravitational-wave background
Waves with periods of years alter the arrival times of pulses from different pulsars in a correlated way. In 2023 several groups reported evidence for such a background, which is probably produced by pairs of supermassive black holes. [@gw.nano,gw.epta]

## Irregularities
Some pulsars show glitches, sudden small increases in the rate of rotation. They are attributed to superfluid neutrons in the interior. Slow irregular variations, called timing noise, are common in young pulsars.

# Open problems
- **Emission mechanism.** No complete theory explains the coherent radio waves.
- **Slow sources.** Radio sources with periods of many minutes to hours have been found. It is not clear in every case whether they are neutron stars or white dwarfs.
- **Pulsar near the galactic centre.** A pulsar in a close orbit around the black hole Sagittarius A* would permit very accurate tests of gravity. None has been confirmed.

# Related
Neutron star; Magnetar; Supernova; Crab Nebula; Gravitational wave; General relativity; White dwarf; Fast radio burst; Black hole
