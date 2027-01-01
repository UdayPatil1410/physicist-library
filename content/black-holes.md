# Summary
Region of spacetime from which no signal can reach a distant observer

# Lead
A **black hole** is a region of spacetime whose gravitational field is so strong that no matter, radiation or signal can leave it. Its boundary, the [[Event horizon|event horizon]], separates events that can influence a distant observer from events that cannot. Black holes are predicted by the theory of [[General relativity|general relativity]], in which a sufficiently compact concentration of mass curves spacetime to the point that every future-directed path inside the horizon leads inward. In the absence of external matter a stationary black hole is characterised by only three parameters: mass, angular momentum and electric charge.

The first exact solution describing such an object was obtained by [[s:Karl Schwarzschild|Karl Schwarzschild]] in 1916, [@schw] but its interpretation remained unclear for more than four decades. The modern theory was established between the late 1950s and the early 1970s through the analysis of the global structure of the solutions, the discovery of the rotating solution by [[s:Roy Kerr|Roy Kerr]], [@kerr] and the singularity theorems of [[s:Roger Penrose|Roger Penrose]] and [[s:Stephen Hawking|Stephen Hawking]], [@pen65,hp70] which rest on the focusing equation derived by [[s:Amal Kumar Raychaudhuri|Amal Kumar Raychaudhuri]]. [@ray] In 1974 Hawking showed that quantum effects cause a black hole to emit thermal radiation, which links gravitation with quantum theory and thermodynamics. [@haw75]

Astronomical evidence for black holes is extensive. It includes the motion of stars around unseen compact masses, the emission of gas accreting in strong gravitational fields, the gravitational waves produced by merging pairs, [@gw15] and horizon-scale images of the compact objects in the galaxies M87 and the Milky Way. [@eht1,sgr] Observed masses range from a few to more than $10^{10}$ times the mass of the Sun ($M_\odot$).

# History
## Newtonian precursors
The possibility of a body whose escape velocity exceeds the speed of light was considered by [[s:John Michell|John Michell]] in a paper read to the Royal Society in 1783, and independently by [[s:Pierre-Simon Laplace|Pierre-Simon Laplace]] in 1796. Both assumed that light consists of particles subject to gravity. Equating the Newtonian escape velocity $\sqrt{2GM/r}$ to $c$ yields the critical radius $r=2GM/c^2$. The agreement with the relativistic value is a coincidence of the algebra, since the two theories describe the behaviour of light differently.

## The Schwarzschild solution and its interpretation
Schwarzschild derived the gravitational field of a point mass shortly after [[s:Albert Einstein|Albert Einstein]] completed the field equations in November 1915. In the standard coordinates the solution is singular at the radius $r_s=2GM/c^2$, and this was long regarded either as a physical singularity or as a sign that matter could not be compressed so far. Einstein himself argued in 1939 that such configurations do not occur in nature. [@ein39]

In the same year two calculations pointed in the opposite direction. [[s:J. Robert Oppenheimer|J. Robert Oppenheimer]] and [[s:George Volkoff|George Volkoff]] showed that a cold star composed of neutrons has a maximum mass, [@ov] extending to neutron matter the earlier result of [[s:Subrahmanyan Chandrasekhar|Subrahmanyan Chandrasekhar]] for white dwarfs. [@chandra] Oppenheimer and [[s:Hartland Snyder|Hartland Snyder]] then followed the collapse of a uniform sphere of pressureless matter and found that it contracts indefinitely and becomes causally isolated from its surroundings. [@os]

The nature of the surface $r=r_s$ was clarified by David Finkelstein in 1958, who described it as a perfect unidirectional membrane, [@fink] and by Martin Kruskal in 1960, who constructed coordinates covering the complete extension of the solution. [@krus]

## The modern theory
The decade that followed is often called the golden age of general relativity. Kerr found the solution for a rotating mass in 1963, [@kerr] and it was generalised to include electric charge in 1965. [@kn] In the same year Penrose proved that the formation of a singularity does not depend on exact symmetry. [@pen65] Uniqueness theorems by [[s:Werner Israel|Werner Israel]], [@israel] Brandon Carter [@carter] and others showed that the Kerr family exhausts the stationary vacuum black holes. The term "black hole" appeared in print in 1964 and came into general use after [[s:John Archibald Wheeler|John Archibald Wheeler]] adopted it in 1967.

Observation developed in parallel. The discovery of quasars in 1963 revealed compact sources of extreme luminosity, and [[s:Donald Lynden-Bell|Donald Lynden-Bell]] proposed in 1969 that accretion onto massive collapsed objects powers galactic nuclei. [@lb] In 1972 the X-ray source Cygnus X-1 was identified as a binary system containing an unseen massive companion, [@webster,bolton] and it became the first widely accepted black hole.

# Theoretical description
## The Schwarzschild metric
The unique spherically symmetric solution of the vacuum field equations $R_{\mu\nu}=0$ is the [[Schwarzschild metric]],
$$ds^2=-\left(1-\frac{r_s}{r}\right)c^2dt^2+\left(1-\frac{r_s}{r}\right)^{-1}dr^2+r^2\left(d\theta^2+\sin^2\theta\,d\phi^2\right),\qquad r_s=\frac{2GM}{c^2}$$
where $M$ is the mass measured by distant observers and $r$ is defined so that a sphere of constant $r$ has area $4\pi r^2$. The Schwarzschild radius $r_s$ equals 2.95 km for one solar mass and increases in proportion to the mass.

A static observer at radius $r$ measures proper time
$$d\tau=\sqrt{1-\frac{r_s}{r}}\;dt$$
and radiation emitted there reaches infinity with its frequency reduced by the same factor. The redshift diverges as $r\to r_s$, so an object approaching the horizon appears to a distant observer to slow down and fade without ever crossing.

The metric components are singular at $r=r_s$ and at $r=0$. The two cases are distinguished by the Kretschmann scalar, a measure of curvature independent of coordinates:
$$R_{\alpha\beta\gamma\delta}R^{\alpha\beta\gamma\delta}=\frac{12\,r_s^2}{r^6}$$
It is finite at $r=r_s$, which is therefore a coordinate singularity, and diverges at $r=0$, which is a singularity of the spacetime itself. [@carroll]

## Causal structure
Coordinates regular at the horizon are obtained by labelling events by ingoing light rays, with $v=ct+r+r_s\ln\left|r/r_s-1\right|$. In these Eddington–Finkelstein coordinates
$$ds^2=-\left(1-\frac{r_s}{r}\right)dv^2+2\,dv\,dr+r^2d\Omega^2$$
and radial light rays satisfy either $dv=0$, which are ingoing, or
$$\frac{dr}{dv}=\frac12\left(1-\frac{r_s}{r}\right)$$
For $r>r_s$ the second family moves outward. At $r=r_s$ it remains at constant radius, and for $r<r_s$ it moves inward. Since material bodies travel within the light cone, both matter and light inside the horizon must move towards smaller $r$. The coordinate $r$ is timelike in this region, and the singularity is a future moment rather than a position in space.

## The Kerr metric
A black hole with angular momentum $J$ is described by the [[Kerr metric]]. In Boyer–Lindquist coordinates, with $a=J/Mc$,
$$\begin{aligned}ds^2=&-\left(1-\frac{r_sr}{\Sigma}\right)c^2dt^2-\frac{2r_sra\sin^2\theta}{\Sigma}\,c\,dt\,d\phi+\frac{\Sigma}{\Delta}\,dr^2+\Sigma\,d\theta^2\\&+\left(r^2+a^2+\frac{r_sra^2\sin^2\theta}{\Sigma}\right)\sin^2\theta\,d\phi^2\end{aligned}$$
$$\Sigma=r^2+a^2\cos^2\theta,\qquad \Delta=r^2-r_sr+a^2$$
Horizons occur where $\Delta=0$. The outer root is the event horizon,
$$r_+=\frac{GM}{c^2}+\sqrt{\left(\frac{GM}{c^2}\right)^2-a^2}$$
A horizon exists only if $a\le GM/c^2$, that is, if $J\le GM^2/c$. A black hole at this limit is called extremal. A solution exceeding it would contain a singularity visible from infinity.

The mixed term $dt\,d\phi$ represents the dragging of inertial frames by the rotating mass. The curvature singularity of the Kerr solution is a ring at $r=0$, $\theta=\pi/2$.

## Uniqueness
Israel proved that a static, asymptotically flat vacuum spacetime with a regular event horizon must be the Schwarzschild solution. [@israel] Carter obtained the corresponding result for axisymmetric rotating black holes. [@carter] Together with later work, these theorems imply that stationary black holes in general relativity are described by the Kerr–Newman family, with parameters $M$, $J$ and charge $Q$. The result is known informally as the [[No-hair theorem|no-hair theorem]]: all other properties of the collapsing matter are either radiated away or hidden behind the horizon. Astrophysical black holes are expected to have negligible charge, because a charged object attracts opposite charges from surrounding plasma.

# Structure
## Event horizon
Formally, the event horizon is the boundary of the region from which light rays can escape to infinity. It is a global concept: its position depends on the entire future of the spacetime and cannot be established by any local measurement. A freely falling observer crossing it detects no discontinuity.

The tidal acceleration across a body of length $\ell$ at the horizon is of order
$$\Delta g\sim\frac{2GM\ell}{r_s^3}\propto\frac{1}{M^2}$$
It is destructive outside the horizon of a stellar-mass black hole, but negligible at the horizon of a black hole of $10^9\,M_\odot$.

## Singularity
At the centre of the classical solutions the curvature is unbounded and general relativity ceases to give predictions. In the Schwarzschild case, the maximum proper time between crossing the horizon and reaching the singularity is
$$\tau_{\max}=\frac{\pi GM}{c^3}\approx 15\;\mu\text{s}\times\frac{M}{M_\odot}$$
It is generally expected that a quantum theory of gravity modifies the description near the singularity.

## Photon sphere and shadow
The motion of light with impact parameter $b$ in the Schwarzschild field obeys
$$\left(\frac{1}{r^2}\frac{dr}{d\phi}\right)^2=\frac{1}{b^2}-\frac{1}{r^2}\left(1-\frac{r_s}{r}\right)$$
The right-hand side admits an unstable circular orbit at $r=\tfrac32r_s$, the photon sphere. The associated critical impact parameter is
$$b_c=\frac{3\sqrt3}{2}\,r_s\approx2.6\,r_s$$
Rays with $b<b_c$ are captured. A black hole illuminated by its surroundings therefore presents a dark region of diameter $2b_c\approx5.2\,r_s$, called the shadow.

{fig:rays}

## Innermost stable circular orbit
The radial motion of a massive particle with specific energy $E$ and specific angular momentum $L$ is governed by
$$\left(\frac{dr}{d\tau}\right)^2=\frac{E^2}{c^2}-\left(1-\frac{r_s}{r}\right)\left(c^2+\frac{L^2}{r^2}\right)$$
Stable circular orbits exist only for $r\ge3r_s$. In the Kerr field the limit depends on the spin and on the sense of rotation: for an extremal black hole it lies at $GM/c^2$ for orbits in the direction of rotation and at $9GM/c^2$ for orbits against it. [@bpt] The binding energy at this orbit determines the energy released by accreting matter.

## Ergosphere
In the Kerr spacetime the surface on which a static observer would have to move at the speed of light lies outside the horizon, at
$$r_E(\theta)=\frac{GM}{c^2}+\sqrt{\left(\frac{GM}{c^2}\right)^2-a^2\cos^2\theta}$$
The region between this surface and the horizon is the ergosphere. Every observer within it is forced to rotate with the black hole, although escape remains possible.

{fig:ergo}

Particles in the ergosphere can have negative energy relative to infinity. Penrose noted that a body may split there so that one fragment with negative energy falls in and the other escapes with more energy than the original body possessed. [@pen69] [[s:Demetrios Christodoulou|Demetrios Christodoulou]] showed that the extraction is limited by the irreducible mass, which cannot decrease. [@chris] At most 29 per cent of the mass–energy of an extremal black hole is rotational and can be removed. The electromagnetic process described by [[s:Roger Blandford|Roger Blandford]] and Roman Znajek in 1977 [@bz] is widely regarded as the mechanism driving relativistic jets.

# Gravitational collapse and singularity theorems
## The focusing equation
The singularity theorems are based on the evolution of families of freely moving particles or light rays. For a congruence of timelike geodesics with tangent vector $u^\mu$, the expansion $\theta=\nabla_\mu u^\mu$ satisfies the Raychaudhuri equation, [@ray]
$$\frac{d\theta}{d\tau}=-\frac13\theta^2-\sigma_{\mu\nu}\sigma^{\mu\nu}+\omega_{\mu\nu}\omega^{\mu\nu}-R_{\mu\nu}u^\mu u^\nu$$
where $\sigma_{\mu\nu}$ is the shear and $\omega_{\mu\nu}$ the vorticity. If the strong energy condition holds, $R_{\mu\nu}u^\mu u^\nu\ge0$. For a congruence without vorticity every term on the right is then non-positive, and an initially converging congruence with $\theta_0<0$ reaches $\theta\to-\infty$ within proper time $3/|\theta_0|$. The equation requires no assumption of symmetry.

For light rays with tangent $k^\mu$ and affine parameter $\lambda$ the corresponding equation, for vanishing vorticity, is
$$\frac{d\theta}{d\lambda}=-\frac12\theta^2-\sigma_{\mu\nu}\sigma^{\mu\nu}-R_{\mu\nu}k^\mu k^\nu$$

## Penrose's theorem
Penrose introduced the concept of a closed trapped surface: a compact two-dimensional surface for which both families of orthogonal light rays, including the outgoing one, converge. His theorem of 1965 states that a spacetime cannot be null geodesically complete if

- $R_{\mu\nu}k^\mu k^\nu\ge0$ for every null vector $k^\mu$,
- it contains a non-compact Cauchy surface,
- it contains a closed trapped surface. [@pen65]

Since trapped surfaces persist under small perturbations of the initial data, singularities are a generic outcome of gravitational collapse and not a consequence of exact spherical symmetry. Hawking applied related methods to cosmology, and a more general theorem was published jointly in 1970. [@hp70] Penrose received one half of the 2020 Nobel Prize in Physics for demonstrating that black hole formation is a robust prediction of general relativity. [@nobel]

## Cosmic censorship
The theorems do not establish that singularities are concealed by horizons. In 1969 Penrose formulated the hypothesis that singularities arising from generic collapse are not visible to distant observers. [@pen69] This cosmic censorship conjecture remains unproved in general.

# Thermodynamics
## The laws of black hole mechanics
Hawking proved in 1971 that in classical general relativity the total area of event horizons cannot decrease. [@area] [[s:James M. Bardeen|James Bardeen]], Carter and Hawking subsequently formulated four laws with the structure of the laws of thermodynamics. [@bch] For a neutral black hole the first law reads
$$d(Mc^2)=\frac{\kappa c^2}{8\pi G}\,dA+\Omega_H\,dJ$$
where $A$ is the horizon area, $\Omega_H$ the angular velocity of the horizon and $\kappa$ the surface gravity, equal to $c^4/4GM$ in the Schwarzschild case. The surface gravity is constant over the horizon of a stationary black hole, as temperature is constant in thermal equilibrium.

[[s:Jacob Bekenstein|Jacob Bekenstein]] argued that the correspondence is physical and not merely formal, and assigned to a black hole an entropy proportional to its horizon area. [@bek] Without such an entropy, the second law of thermodynamics could be violated by discarding matter into a black hole.

## Hawking radiation
Applying quantum field theory to the spacetime of a collapsing star, Hawking found that a black hole emits particles with a thermal spectrum at temperature [@haw75]
$$T_H=\frac{\hbar\kappa}{2\pi ck_B}=\frac{\hbar c^3}{8\pi GMk_B}\approx6.2\times10^{-8}\,\text{K}\times\frac{M_\odot}{M}$$
This fixes the coefficient in the entropy formula:
$$S_{BH}=\frac{k_Bc^3A}{4G\hbar}$$
The emission reduces the mass. If only photons are considered and the emission is treated as that of a black body of area $A$, the radiated power and the lifetime are
$$P=\frac{\hbar c^6}{15360\,\pi G^2M^2},\qquad t_{\text{ev}}=\frac{5120\,\pi G^2M^3}{\hbar c^4}\approx2\times10^{67}\,\text{yr}\times\left(\frac{M}{M_\odot}\right)^3$$
Black holes of stellar mass are colder than the [[Cosmic microwave background|cosmic microwave background]] at 2.7 K and at present absorb more energy than they emit. Hawking radiation from an astrophysical black hole has not been observed.

## Statistical origin of the entropy
In statistical mechanics entropy counts microscopic states. General relativity provides no such states for a black hole, so their identification is a test for theories of quantum gravity. In 1996 [[s:Andrew Strominger|Andrew Strominger]] and [[s:Cumrun Vafa|Cumrun Vafa]] reproduced the area formula by counting states in [[String theory|string theory]] for a class of five-dimensional extremal black holes. [@sv] A derivation for astrophysical black holes is not available.

## The information problem
Hawking radiation as originally calculated depends only on the mass, spin and charge. If a black hole formed from a pure quantum state evaporates completely into thermal radiation, the evolution is not unitary, in contradiction with [[Quantum mechanics|quantum mechanics]]. Hawking formulated this difficulty in 1976. [@haw76]

[[s:Don Page (physicist)|Don Page]] showed that, if the evolution is unitary, the entropy of the radiation must first rise and then fall as evaporation proceeds. [@page] Calculations published in 2019 recovered such behaviour from semiclassical gravity in simplified models, by including additional contributions known as quantum extremal surfaces or islands. [@aemm] These results support the conservation of information. The mechanism by which it is encoded in the radiation has not been established.

# Classification
Black holes are classified by mass. The following quantities are calculated for a non-rotating black hole with the formulas given above.

| Example | Mass ($M_\odot$) | Schwarzschild radius | Hawking temperature | $\tau_{\max}$ |
| Stellar mass | 10 | 29.5 km | $6.2\times10^{-9}$ K | 0.15 ms |
| Sagittarius A* | $4.3\times10^6$ | $1.3\times10^{7}$ km (0.085 au) | $1.4\times10^{-14}$ K | 67 s |
| M87* | $6.5\times10^9$ | $1.9\times10^{10}$ km (128 au) | $9.5\times10^{-18}$ K | 28 h |

- **Stellar-mass black holes** have masses from about 3 to roughly 100 $M_\odot$ and originate in the collapse of massive stars.
- **Intermediate-mass black holes**, between about $10^2$ and $10^5\,M_\odot$, are less well documented. The gravitational-wave event GW231123 produced a remnant in this range, with a total initial mass of 190–265 $M_\odot$. [@gw23]
- **Supermassive black holes**, from about $10^5$ to more than $10^{10}\,M_\odot$, occupy the centres of most large galaxies. Their masses correlate closely with the velocity dispersion of the surrounding stellar bulge, which indicates a connection between the growth of the black hole and of the galaxy. [@fm]
- **Primordial black holes** are hypothetical objects formed from density fluctuations in the early universe. Those lighter than about $10^{12}$ kg would have evaporated by the present. None has been identified, and their abundance is constrained over a wide range of masses. [@carr]

# Formation and growth
## Stellar collapse
A star is supported against gravity by thermal pressure maintained by nuclear fusion. When fusion ceases in a massive star, the core contracts. Electron degeneracy pressure can support at most about 1.4 $M_\odot$, the [[Chandrasekhar limit|Chandrasekhar limit]], and neutron matter is believed to support no more than about 2 to 3 $M_\odot$. A core exceeding this limit has no known equilibrium state and collapses to a black hole. Stars with very massive cores are expected to be disrupted by pair-instability explosions, which should leave few black holes between about 60 and 130 $M_\odot$. [@gw23]

## Accretion
{img:bh-disk}
Matter falling towards a black hole generally possesses angular momentum and forms an accretion disc, in which friction transports angular momentum outward and converts gravitational energy into radiation. The energy released per unit rest mass is set by the innermost stable circular orbit: 5.7 per cent for a non-rotating black hole and 42 per cent for an extremal one, compared with 0.7 per cent for the fusion of hydrogen into helium.

{img:m87-jet}

For a spherically symmetric flow of ionised hydrogen, radiation pressure balances gravity at the Eddington luminosity,
$$L_{\text{Edd}}=\frac{4\pi GMm_pc}{\sigma_T}\approx1.3\times10^{31}\,\text{W}\times\frac{M}{M_\odot}$$
which limits the rate of steady growth. Accreting supermassive black holes constitute active galactic nuclei, of which [[Quasar|quasars]] are the most luminous class. Some produce collimated jets extending far beyond the host galaxy.

## Mergers
Two black holes in a binary system lose orbital energy by emitting [[Gravitational wave|gravitational waves]] and eventually coalesce. Repeated mergers can build objects heavier than those formed directly from stars.

## Origin of supermassive black holes
Quasars show that many supermassive black holes existed less than 700 million years after the Big Bang. Proposed seeds are remnants of the first stars, with 10 to 100 $M_\odot$, and heavier objects formed by the direct collapse of gas clouds. An X-ray luminous black hole observed at redshift 10.3 favours the heavy-seed hypothesis in that case. [@uhz] The general question remains open.

# Observational evidence
## X-ray binaries
In a binary system containing a black hole and a normal star, gas drawn from the star is heated in an accretion disc and emits X-rays. The mass of the compact object follows from the orbital motion of its companion. If it exceeds the maximum mass of a neutron star, the object is identified as a black hole. Cygnus X-1 was the first established case, [@webster,bolton] and its mass has been determined as $21.2\pm2.2\,M_\odot$. [@cyg]

## The Galactic Centre
{img:s2}
Infrared monitoring of stars near the radio source Sagittarius A* since the early 1990s has demonstrated the presence of a compact mass of about four million solar masses. The star S2 completes an orbit in 16 years and passes within 120 astronomical units of the centre at a speed of about 7,650 km/s. Its gravitational redshift was measured in 2018, [@s2red] and the relativistic precession of its orbit in 2020. [@s2pre] [[s:Reinhard Genzel|Reinhard Genzel]] and [[s:Andrea M. Ghez|Andrea Ghez]] shared one half of the 2020 Nobel Prize in Physics for this work. [@nobel]

## Gravitational waves
{img:gw150914}
The first direct detection of gravitational waves, on 14 September 2015, recorded the merger of black holes of $36$ and $29\,M_\odot$ into a remnant of $62\,M_\odot$, with $3.0\,M_\odot c^2$ radiated as gravitational waves. [@gw15] The waveform agreed with the prediction of general relativity for the inspiral, merger and relaxation of the remnant.

The fourth catalogue of the LIGO, Virgo and KAGRA collaborations added 128 candidate mergers observed up to January 2024. [@gwtc] The signal GW250114, recorded with a signal-to-noise ratio of 80, permitted a test of Hawking's area theorem and of the Kerr nature of the remnant. Both were consistent with the theory. [@gw25]

## Horizon-scale imaging
The Event Horizon Telescope is a global network of radio telescopes operating at a wavelength of 1.3 mm. In 2019 it reported an asymmetric ring of diameter $42\pm3$ microarcseconds surrounding a central depression in brightness at the core of M87. [@eht1] The corresponding result for Sagittarius A*, published in 2022, gave a ring diameter of $51.8\pm2.3$ microarcseconds. [@sgr] Both are consistent with the shadow of a Kerr black hole of the independently determined mass.

{img:m87-ring,sgra-ring}

# Open problems
- **Singularities.** The physical state that replaces the classical singularity is unknown in the absence of an established theory of quantum gravity.
- **Cosmic censorship.** The conjecture that singularities are hidden by horizons lacks a general proof.
- **Information.** The process by which information is recovered from evaporating black holes, if it is, has not been identified.
- **Microscopic states.** The degrees of freedom responsible for the entropy of astrophysical black holes are unknown.
- **Early growth.** The origin of supermassive black holes in the first billion years is not settled.
- **Tests of the Kerr solution.** Observations so far agree with the Kerr metric. More precise gravitational-wave and imaging data are required to exclude alternatives.

# Sources
schw | K. Schwarzschild, "On the gravitational field of a mass point according to Einstein's theory", 1916 (English translation) | https://arxiv.org/abs/physics/9905030
kerr | R. P. Kerr, "Gravitational field of a spinning mass as an example of algebraically special metrics", Physical Review Letters 11, 237 (1963) | https://doi.org/10.1103/PhysRevLett.11.237
pen65 | R. Penrose, "Gravitational collapse and space-time singularities", Physical Review Letters 14, 57 (1965) | https://doi.org/10.1103/PhysRevLett.14.57
hp70 | S. W. Hawking, R. Penrose, "The singularities of gravitational collapse and cosmology", Proceedings of the Royal Society A 314, 529 (1970) | https://doi.org/10.1098/rspa.1970.0021
ray | A. Raychaudhuri, "Relativistic cosmology. I", Physical Review 98, 1123 (1955) | https://doi.org/10.1103/PhysRev.98.1123
haw75 | S. W. Hawking, "Particle creation by black holes", Communications in Mathematical Physics 43, 199 (1975) | https://doi.org/10.1007/BF02345020
gw15 | LIGO Scientific and Virgo Collaborations, "Observation of gravitational waves from a binary black hole merger", Physical Review Letters 116, 061102 (2016) | https://arxiv.org/abs/1602.03837
eht1 | Event Horizon Telescope Collaboration, "First M87 Event Horizon Telescope results. I", Astrophysical Journal Letters 875, L1 (2019) | https://arxiv.org/abs/1906.11238
sgr | Event Horizon Telescope Collaboration, "First Sagittarius A* Event Horizon Telescope results. I", Astrophysical Journal Letters 930, L12 (2022) | https://arxiv.org/abs/2311.08680
ein39 | A. Einstein, "On a stationary system with spherical symmetry consisting of many gravitating masses", Annals of Mathematics 40, 922 (1939) | https://doi.org/10.2307/1968902
ov | J. R. Oppenheimer, G. M. Volkoff, "On massive neutron cores", Physical Review 55, 374 (1939) | https://doi.org/10.1103/PhysRev.55.374
chandra | S. Chandrasekhar, "The maximum mass of ideal white dwarfs", Astrophysical Journal 74, 81 (1931) | https://doi.org/10.1086/143324
os | J. R. Oppenheimer, H. Snyder, "On continued gravitational contraction", Physical Review 56, 455 (1939) | https://doi.org/10.1103/PhysRev.56.455
fink | D. Finkelstein, "Past-future asymmetry of the gravitational field of a point particle", Physical Review 110, 965 (1958) | https://doi.org/10.1103/PhysRev.110.965
krus | M. D. Kruskal, "Maximal extension of Schwarzschild metric", Physical Review 119, 1743 (1960) | https://doi.org/10.1103/PhysRev.119.1743
kn | E. T. Newman and others, "Metric of a rotating, charged mass", Journal of Mathematical Physics 6, 918 (1965) | https://doi.org/10.1063/1.1704351
israel | W. Israel, "Event horizons in static vacuum space-times", Physical Review 164, 1776 (1967) | https://doi.org/10.1103/PhysRev.164.1776
carter | B. Carter, "Axisymmetric black hole has only two degrees of freedom", Physical Review Letters 26, 331 (1971) | https://doi.org/10.1103/PhysRevLett.26.331
lb | D. Lynden-Bell, "Galactic nuclei as collapsed old quasars", Nature 223, 690 (1969) | https://doi.org/10.1038/223690a0
webster | B. L. Webster, P. Murdin, "Cygnus X-1: a spectroscopic binary with a heavy companion?", Nature 235, 37 (1972) | https://doi.org/10.1038/235037a0
bolton | C. T. Bolton, "Identification of Cygnus X-1 with HDE 226868", Nature 235, 271 (1972) | https://doi.org/10.1038/235271b0
carroll | S. M. Carroll, "Lecture notes on general relativity" (1997) | https://arxiv.org/abs/gr-qc/9712019
bpt | J. M. Bardeen, W. H. Press, S. A. Teukolsky, "Rotating black holes: locally nonrotating frames, energy extraction, and scalar synchrotron radiation", Astrophysical Journal 178, 347 (1972) | https://doi.org/10.1086/151796
pen69 | R. Penrose, "Gravitational collapse: the role of general relativity", Rivista del Nuovo Cimento 1, 252 (1969), reprinted 2002 | https://doi.org/10.1023/A:1016578408204
chris | D. Christodoulou, "Reversible and irreversible transformations in black-hole physics", Physical Review Letters 25, 1596 (1970) | https://doi.org/10.1103/PhysRevLett.25.1596
bz | R. D. Blandford, R. L. Znajek, "Electromagnetic extraction of energy from Kerr black holes", Monthly Notices of the Royal Astronomical Society 179, 433 (1977) | https://doi.org/10.1093/mnras/179.3.433
nobel | "The Nobel Prize in Physics 2020", press release, Royal Swedish Academy of Sciences | https://www.nobelprize.org/prizes/physics/2020/press-release/
area | S. W. Hawking, "Gravitational radiation from colliding black holes", Physical Review Letters 26, 1344 (1971) | https://doi.org/10.1103/PhysRevLett.26.1344
bch | J. M. Bardeen, B. Carter, S. W. Hawking, "The four laws of black hole mechanics", Communications in Mathematical Physics 31, 161 (1973) | https://doi.org/10.1007/BF01645742
bek | J. D. Bekenstein, "Black holes and entropy", Physical Review D 7, 2333 (1973) | https://doi.org/10.1103/PhysRevD.7.2333
sv | A. Strominger, C. Vafa, "Microscopic origin of the Bekenstein-Hawking entropy", Physics Letters B 379, 99 (1996) | https://arxiv.org/abs/hep-th/9601029
haw76 | S. W. Hawking, "Breakdown of predictability in gravitational collapse", Physical Review D 14, 2460 (1976) | https://doi.org/10.1103/PhysRevD.14.2460
page | D. N. Page, "Information in black hole radiation", Physical Review Letters 71, 3743 (1993) | https://arxiv.org/abs/hep-th/9306083
aemm | A. Almheiri, N. Engelhardt, D. Marolf, H. Maxfield, "The entropy of bulk quantum fields and the entanglement wedge of an evaporating black hole", Journal of High Energy Physics 12, 063 (2019) | https://arxiv.org/abs/1905.08762
gw23 | LIGO, Virgo and KAGRA Collaborations, "GW231123: a binary black hole merger with total mass 190–265 solar masses", Astrophysical Journal Letters (2025) | https://arxiv.org/abs/2507.08219
fm | L. Ferrarese, D. Merritt, "A fundamental relation between supermassive black holes and their host galaxies", Astrophysical Journal 539, L9 (2000) | https://doi.org/10.1086/312838
carr | B. Carr, K. Kohri, Y. Sendouda, J. Yokoyama, "Constraints on primordial black holes", Reports on Progress in Physics 84, 116902 (2021) | https://arxiv.org/abs/2002.12778
uhz | Á. Bogdán and others, "Evidence for heavy-seed origin of early supermassive black holes from a z ≈ 10 X-ray quasar", Nature Astronomy 8, 126 (2024) | https://arxiv.org/abs/2305.15458
cyg | J. C. A. Miller-Jones and others, "Cygnus X-1 contains a 21–solar mass black hole", Science 371, 1046 (2021) | https://arxiv.org/abs/2102.09091
s2red | GRAVITY Collaboration, "Detection of the gravitational redshift in the orbit of the star S2", Astronomy & Astrophysics 615, L15 (2018) | https://arxiv.org/abs/1807.09409
s2pre | GRAVITY Collaboration, "Detection of the Schwarzschild precession in the orbit of the star S2", Astronomy & Astrophysics 636, L5 (2020) | https://arxiv.org/abs/2004.07187
gwtc | LIGO, Virgo and KAGRA Collaborations, "GWTC-4.0: updating the Gravitational-Wave Transient Catalog" (2025) | https://arxiv.org/abs/2508.18082
gw25 | LIGO, Virgo and KAGRA Collaborations, "GW250114: testing Hawking's area law and the Kerr nature of black holes", Physical Review Letters (2025) | https://arxiv.org/abs/2509.08054

# Related
Event horizon; Gravitational singularity; Hawking radiation; Schwarzschild metric; Kerr metric; Accretion disk; Supermassive black hole; Neutron star; Gravitational wave; General relativity; Entropy; Cosmic microwave background
