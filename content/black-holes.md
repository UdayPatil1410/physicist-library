# Summary
A black hole is a region of spacetime from which nothing can return, not even light. It is the simplest object in general relativity: once it has settled, its mass, spin and charge describe it completely.

# The idea
A planet holds you down because leaving it takes speed. From the Earth the escape speed is about 11 kilometres per second. Squeeze the same mass into a smaller ball and the escape speed at its surface rises. In 1783 [[s:John Michell|John Michell]] asked what happens when it reaches the speed of light, and concluded that such a star would be invisible from far away.

Setting the Newtonian escape speed equal to the speed of light $c$ gives a radius that depends only on the mass $M$:
$$r_s=\frac{2GM}{c^2}$$
General relativity gives exactly the same radius, now called the Schwarzschild radius, but with a very different meaning. In Newton's picture light would climb away from the star, slow down and fall back. In [[General relativity|Einstein's theory]] light never slows down. Instead, inside $r_s$ every possible path into the future, including the path of light, leads further inward. [1]

The radius is small. It is 3 kilometres for the mass of the Sun and 9 millimetres for the mass of the Earth. What makes a black hole is not the amount of matter but how tightly it is packed.

# The Schwarzschild solution
Einstein completed his field equations in November 1915. Within weeks [[s:Karl Schwarzschild|Karl Schwarzschild]] found the exact solution for the space outside a round mass that does not rotate. [2] Written with the radius above, it is
$$ds^2=-\left(1-\frac{r_s}{r}\right)c^2dt^2+\left(1-\frac{r_s}{r}\right)^{-1}dr^2+r^2\left(d\theta^2+\sin^2\theta\,d\phi^2\right)$$
This formula measures distances in spacetime, and almost everything about a quiet black hole can be read from it.

## Time runs slowly near the hole
A clock held still at radius $r$ ticks more slowly than a clock far away:
$$d\tau=\sqrt{1-\frac{r_s}{r}}\;dt$$
Light climbing out loses energy by the same factor, so it arrives redder. As $r$ approaches $r_s$ the factor goes to zero. Someone watching from a distance never sees a falling object cross $r_s$. They see it slow down, turn red and fade.

## Two places where the formula breaks
The formula fails at $r=r_s$ and at $r=0$, for entirely different reasons. The curvature of spacetime can be measured by a number that does not depend on the coordinates:
$$R_{\alpha\beta\gamma\delta}R^{\alpha\beta\gamma\delta}=\frac{12\,r_s^{2}}{r^{6}}$$
At $r=r_s$ this is finite. Nothing is wrong with spacetime there, only with the coordinates, in the same way that longitude fails at the North Pole. At $r=0$ it is infinite, and no change of coordinates removes that. This is the singularity. [1]

# The event horizon
The surface at $r_s$ is the [[Event horizon|event horizon]]. It is not made of anything. It is the boundary between the events that can send a signal to the outside world and those that cannot.

Someone falling through the horizon of a large black hole would notice nothing special at that moment. What pulls a body apart is the difference in gravity between head and feet, which at the horizon falls as $1/M^2$. For a black hole of ten solar masses this is deadly long before the horizon. For the one in the galaxy M87, with 6.5 billion solar masses, it is far too small to feel.

Inside, $r$ no longer behaves like a place. The signs of the $dt^2$ and $dr^2$ terms swap, and moving to smaller $r$ becomes as unavoidable as moving towards tomorrow. The singularity is then not a point at the centre that could be avoided by steering. It is a moment in the future. The longest time anyone can have between crossing the horizon and reaching it is
$$\tau_{\max}=\frac{\pi GM}{c^{3}}$$
which is 15 millionths of a second for one solar mass and about 28 hours for M87.

# Light and orbits around a black hole
Far away a black hole pulls like any other mass. If the Sun were replaced by a black hole of the same mass, the planets would keep their orbits. The differences appear only within a few $r_s$.

{fig:rays}

- **The photon sphere, at $1.5\,r_s$.** Here gravity bends light into a circle. The orbit is unstable, so the slightest disturbance sends the light in or out.
- **The capture distance, at $2.6\,r_s$.** A ray aimed closer to the centre than this is swallowed. Seen from far away, the black hole therefore casts a shadow about $5.2\,r_s$ wide, larger than the horizon itself.
- **The last stable orbit, at $3\,r_s$.** Matter can circle steadily outside this radius. Inside it, matter spirals in.

These numbers are for a black hole that does not spin.

The last stable orbit explains why black holes power the brightest steady objects in the sky. Gas that settles into a disc must lose energy before it can fall in, and it loses it as heat and light. Down to $3\,r_s$ this releases 5.7 per cent of its rest energy $mc^2$. For the fastest possible spin the figure is 42 per cent. [3] Turning hydrogen into helium, the process that powers the Sun, releases only 0.7 per cent.

{img:bh-disk}

# Black holes that spin
Stars rotate, so real black holes should spin. The exact solution took until 1963, when [[s:Roy Kerr|Roy Kerr]] found it. [4] With $a=J/Mc$, where $J$ is the angular momentum, the horizon lies at
$$r_+=\frac{GM}{c^2}+\sqrt{\left(\frac{GM}{c^2}\right)^{2}-a^2}$$
A faster spin makes the horizon smaller, down to half the Schwarzschild radius at the limit $a=GM/c^2$.

{fig:ergo}

A spinning mass drags space around with it. Outside the horizon there is a region, the ergosphere, where the drag is so strong that nothing can stand still, although things can still leave. [[s:Roger Penrose|Penrose]] showed that energy can be taken out of the rotation from there. In 1977 [[s:Roger Blandford|Blandford]] and Znajek showed how magnetic fields can do this on a large scale, [5] and their mechanism is a leading explanation for the jets that some galaxies shoot out for thousands of light years.

{img:m87-jet}

## No other features
In 1967 [[s:Werner Israel|Werner Israel]] proved that a static black hole in empty space must be exactly the one Schwarzschild found. [6] Brandon Carter followed in 1971 with a similar result for spinning ones. [7] A collapsing star has a shape, a composition and a magnetic field. The black hole it leaves keeps only mass, spin and charge. This is known as the [[No-hair theorem|no-hair theorem]].

# Why collapse cannot be stopped
For decades many physicists thought that real stars would avoid this fate. [[s:J. Robert Oppenheimer|Oppenheimer]] and [[s:Hartland Snyder|Snyder]] had shown in 1939 that a pressureless, perfectly round ball of dust collapses completely, [8] but no real star is perfectly round. Perhaps in a lopsided collapse the matter would miss the centre and fly out again.

The tool that settled the question was an equation published in 1955 by [[s:Amal Kumar Raychaudhuri|Amal Kumar Raychaudhuri]] in India. [9] It follows a small cloud of particles that move freely and asks how its volume changes. If $\theta$ is the rate of expansion,
$$\frac{d\theta}{d\tau}=-\frac{1}{3}\theta^{2}-\sigma_{\mu\nu}\sigma^{\mu\nu}+\omega_{\mu\nu}\omega^{\mu\nu}-R_{\mu\nu}u^{\mu}u^{\nu}$$
Here $\sigma$ describes how the cloud is sheared and $\omega$ how it turns. For ordinary matter the last term also pulls inward. Without rotation, then, every term on the right is negative or zero. Once the cloud begins to shrink it must be crushed to zero volume in a finite time, and no symmetry was needed to show it.

In 1965 [[s:Roger Penrose|Roger Penrose]] applied this kind of focusing to light. He introduced the trapped surface, a closed surface so deep in the gravitational field that even light sent outward from it is converging. He proved that once one exists, and energy is never negative, spacetime must contain paths that simply end. [10] The collapse may be as irregular as you like. This theorem made black holes a firm prediction of general relativity, and it brought him half of the 2020 Nobel Prize in Physics. [11]

# How black holes form
**From stars.** A star is held up by the heat of nuclear reactions. When the fuel of a massive star runs out, its core collapses. If what remains is heavier than roughly two to three solar masses, no known force can hold it up. The result is a black hole, usually of about five to several tens of solar masses.

**From mergers.** Two black holes can orbit, lose energy through [[Gravitational wave|gravitational waves]] and become one. In November 2023 the LIGO detectors recorded two of about 137 and 101 solar masses joining. They are too heavy to have formed easily from single stars, so they may themselves have come from earlier mergers. [12]

**In the centres of galaxies.** Most large galaxies hold a supermassive black hole of millions to billions of solar masses. How they grew so large so early in the history of the universe is not settled.

# Black holes have a temperature
In 1971 [[s:Stephen Hawking|Stephen Hawking]] proved that in general relativity the total area of horizons can never decrease. [13] That sounded like the second law of thermodynamics, in which [[Entropy|entropy]] never decreases. [[s:Jacob Bekenstein|Jacob Bekenstein]] took the similarity seriously and proposed in 1973 that a black hole has an entropy proportional to its area. [14] The objection was obvious: anything with entropy has a temperature, and anything with a temperature glows. A black hole cannot glow.

In 1974 Hawking studied quantum fields near a collapsing star and found that it does. [15] A black hole radiates like a hot body with temperature
$$T=\frac{\hbar c^{3}}{8\pi GMk_B}$$
and its entropy is a quarter of its horizon area in Planck units:
$$S=\frac{k_Bc^{3}A}{4G\hbar}$$
The temperature formula contains quantum mechanics ($\hbar$), relativity ($c$), gravity ($G$) and heat ($k_B$) together, which is why it is treated as a clue to a deeper theory.

The effect is tiny for real black holes. At one solar mass the temperature is 62 billionths of a degree above absolute zero, far colder than the 2.7 degrees of the [[Cosmic microwave background|cosmic microwave background]], so such a black hole takes in more than it gives out. Alone in empty space it would need around $10^{67}$ years to evaporate. Hawking radiation has never been observed from a real black hole.

# The information problem
Quantum mechanics says that information is never destroyed: from the final state you can, in principle, work back to the beginning. Hawking's radiation appears to carry no trace of what fell in. If the black hole evaporates completely, the information seems to be gone, and two well-tested theories disagree.

[[s:Don Page (physicist)|Don Page]] argued in 1993 that if information does survive, it must start to come out in the radiation in a definite way as the black hole ages. [16] In 2019 two groups derived such behaviour from gravity itself in simplified models. [17] Many physicists now expect that information survives. How it gets out of a real black hole is still unknown.

# How we know they exist
A black hole gives off no light of its own, so each piece of evidence comes from what it does to its surroundings.

**Stars with an invisible partner.** In 1972 Louise Webster and Paul Murdin reported that a blue supergiant star at the position of the X-ray source Cygnus X-1 is swinging around a heavy companion that cannot be seen. [18] It became the first widely accepted black hole.

**Stars at the centre of our galaxy.** The star S2 circles a dark object in the middle of the [[Milky Way]] every 16 years. At its closest it comes within 120 times the distance from the Earth to the Sun and moves at 7,650 kilometres per second. [19] The object it circles has about four million solar masses. [[s:Reinhard Genzel|Reinhard Genzel]] and [[s:Andrea M. Ghez|Andrea Ghez]], who led the teams that followed these stars for decades, shared the other half of the 2020 Nobel Prize. [11]

{img:s2}

**Gravitational waves.** On 14 September 2015 the two LIGO detectors measured the merger of black holes of 36 and 29 solar masses. The one left behind had 62. The missing three solar masses had been radiated away as gravitational waves. [20] A much clearer signal in January 2025 allowed a direct test of Hawking's 1971 area theorem, and the theorem passed. [21]

{img:gw150914}

**Pictures.** The Event Horizon Telescope joins radio dishes across the Earth into one instrument. In 2019 it showed a bright ring around a dark centre in M87, 42 millionths of an arcsecond across. [22] In 2022 it showed the same around the black hole of our own galaxy. [23] The dark centre is the shadow described above, at the size that general relativity predicts for the measured masses.

{img:m87-ring,sgra-ring}

# What is still unknown
- **What happens at the singularity.** Infinite curvature means that general relativity has reached its limit. A quantum theory of gravity is needed, and none has been confirmed.
- **Whether singularities are always hidden.** Penrose proposed in 1969 that nature always covers them with a horizon. This cosmic censorship conjecture has been neither proved nor disproved in general.
- **How information gets out,** if it does.
- **How the first supermassive black holes grew so quickly.**
- **Whether small black holes formed in the early universe.** Hawking's formula says that any lighter than about $10^{12}$ kilograms would have evaporated by now. [15] None has been found.

# Sources
S. M. Carroll, Lecture Notes on General Relativity, 1997 | https://arxiv.org/abs/gr-qc/9712019
K. Schwarzschild, On the gravitational field of a mass point according to Einstein's theory, 1916 (English translation) | https://arxiv.org/abs/physics/9905030
J. M. Bardeen, W. H. Press, S. A. Teukolsky, Rotating black holes, 1972 | https://doi.org/10.1086/151796
R. P. Kerr, Gravitational field of a spinning mass, 1963 | https://doi.org/10.1103/PhysRevLett.11.237
R. D. Blandford, R. L. Znajek, Electromagnetic extraction of energy from Kerr black holes, 1977 | https://doi.org/10.1093/mnras/179.3.433
W. Israel, Event horizons in static vacuum space-times, 1967 | https://doi.org/10.1103/PhysRev.164.1776
B. Carter, Axisymmetric black hole has only two degrees of freedom, 1971 | https://doi.org/10.1103/PhysRevLett.26.331
J. R. Oppenheimer, H. Snyder, On continued gravitational contraction, 1939 | https://doi.org/10.1103/PhysRev.56.455
A. Raychaudhuri, Relativistic cosmology. I, 1955 | https://doi.org/10.1103/PhysRev.98.1123
R. Penrose, Gravitational collapse and space-time singularities, 1965 | https://doi.org/10.1103/PhysRevLett.14.57
The Nobel Prize in Physics 2020, press release | https://www.nobelprize.org/prizes/physics/2020/press-release/
LIGO, Virgo and KAGRA, GW231123, 2025 | https://arxiv.org/abs/2507.08219
S. W. Hawking, Gravitational radiation from colliding black holes, 1971 | https://doi.org/10.1103/PhysRevLett.26.1344
J. D. Bekenstein, Black holes and entropy, 1973 | https://doi.org/10.1103/PhysRevD.7.2333
S. W. Hawking, Particle creation by black holes, 1975 (first announced in Nature, 1974) | https://doi.org/10.1007/BF02345020
D. N. Page, Information in black hole radiation, 1993 | https://arxiv.org/abs/hep-th/9306083
A. Almheiri, N. Engelhardt, D. Marolf, H. Maxfield, The entropy of bulk quantum fields, 2019 | https://arxiv.org/abs/1905.08762
B. L. Webster, P. Murdin, Cygnus X-1, 1972 | https://doi.org/10.1038/235037a0
GRAVITY Collaboration, Gravitational redshift in the orbit of the star S2, 2018 | https://arxiv.org/abs/1807.09409
LIGO and Virgo, Observation of gravitational waves from a binary black hole merger, 2016 | https://arxiv.org/abs/1602.03837
LIGO, Virgo and KAGRA, GW250114, 2025 | https://arxiv.org/abs/2509.08054
Event Horizon Telescope Collaboration, M87 results I, 2019 | https://arxiv.org/abs/1906.11238
Event Horizon Telescope Collaboration, Sagittarius A* results I, 2022 | https://arxiv.org/abs/2311.08680

# Related
Event horizon; Gravitational singularity; Hawking radiation; Schwarzschild metric; Kerr metric; Accretion disk; Supermassive black hole; Neutron star; Gravitational wave; General relativity; Entropy; Cosmic microwave background
