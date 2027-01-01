# Title
Kerr metric

# Summary
Exact solution of Einstein's equations for a rotating black hole

# Lead
The **Kerr metric** describes the spacetime around a rotating, electrically neutral [[Black hole|black hole]] in otherwise empty space. It was discovered by the New Zealand mathematician [[s:Roy Kerr|Roy Kerr]] in 1963. [@bh.kerr] The solution depends on only two quantities, the mass $M$ and the angular momentum $J$, and reduces to the [[Schwarzschild metric]] when $J=0$.

According to the uniqueness theorems of [[General relativity|general relativity]], every stationary black hole in vacuum is described exactly by this metric. [@bh.israel,bh.carter] Since stars rotate, astrophysical black holes are expected to be Kerr black holes, and the solution is the basis for the interpretation of X-ray, gravitational-wave and imaging observations.

Rotation produces effects that are absent in the Schwarzschild case: the dragging of space around the black hole, a region from which energy can be extracted, and orbits that depend on the direction of motion.

# History
After the discovery of the Schwarzschild solution in 1916 it took 47 years to find the corresponding solution for a rotating mass. Lense and Thirring calculated the effect of slow rotation in 1918. Kerr obtained the exact solution in 1963 while studying spacetimes with a special algebraic structure, and published it in a paper of one and a half pages. [@bh.kerr]

[[s:Ezra T. Newman|Ezra Newman]] and collaborators added electric charge in 1965. [@bh.kn] Robert Boyer and Richard Lindquist introduced in 1967 the coordinates now in general use and examined the complete extension. [@boyer] In 1968 [[s:Brandon Carter|Brandon Carter]] found an unexpected conserved quantity that makes the equations of motion solvable. [@carter68] [[s:Saul Teukolsky|Saul Teukolsky]] derived in 1973 the equations for waves in this spacetime, [@teuk73] which are needed to study stability and the emission of gravitational waves.

# The metric
In Boyer–Lindquist coordinates, with $r_s=2GM/c^2$ and $a=J/Mc$,
$$\begin{aligned}ds^2=&-\left(1-\frac{r_sr}{\Sigma}\right)c^2dt^2-\frac{2r_sra\sin^2\theta}{\Sigma}\,c\,dt\,d\phi+\frac{\Sigma}{\Delta}\,dr^2+\Sigma\,d\theta^2\\&+\left(r^2+a^2+\frac{r_sra^2\sin^2\theta}{\Sigma}\right)\sin^2\theta\,d\phi^2\end{aligned}$$
$$\Sigma=r^2+a^2\cos^2\theta,\qquad\Delta=r^2-r_sr+a^2$$
The components do not depend on $t$ or $\phi$: the spacetime is stationary and symmetric about the axis. It is not static, because the term $dt\,d\phi$ changes sign when time is reversed.

The rotation is commonly expressed by the dimensionless spin
$$\chi=\frac{cJ}{GM^2}=\frac{ac^2}{GM},\qquad0\le\chi\le1$$

# Structure
## Horizons
The function $\Delta$ vanishes at two radii,
$$r_\pm=\frac{GM}{c^2}\left(1\pm\sqrt{1-\chi^2}\right)$$
The outer one is the [[Event horizon|event horizon]]. The inner one, $r_-$, is a Cauchy horizon, beyond which the evolution is not determined by conditions outside. For $\chi=1$ the two coincide and the black hole is called extremal. For $\chi>1$ no horizon exists, and a naked singularity would result.

The area of the event horizon is
$$A=\frac{8\pi GM}{c^2}\,r_+$$

## Ergosphere
The coefficient of $dt^2$ vanishes at
$$r_E(\theta)=\frac{GM}{c^2}\left(1+\sqrt{1-\chi^2\cos^2\theta}\right)$$
Between this surface and the horizon no observer can remain at rest relative to distant stars. At the equator the surface lies at $2GM/c^2$ for every spin, and at the poles it touches the horizon.

{fig:ergo}

## Frame dragging
An observer with zero angular momentum nevertheless moves around the black hole with the angular velocity
$$\omega=-\frac{g_{t\phi}}{g_{\phi\phi}}$$
At large distance $\omega\approx2GJ/c^2r^3$. The same effect exists in weak form near the rotating Earth and was measured by the satellite Gravity Probe B. [@gr.gpb] At the horizon every object rotates with the common angular velocity
$$\Omega_H=\frac{ac}{r_+^2+a^2}$$

## Singularity
The curvature diverges where $\Sigma=0$, that is, at $r=0$ and $\theta=\pi/2$. This set is a ring of radius $a$. In the mathematical extension a path through the ring leads to another region in which closed timelike curves occur. This interior is believed to be unstable and is not expected to form in the collapse of a star.

# Motion of particles and light
## Conserved quantities
Besides energy $E$, axial angular momentum $L_z$ and rest mass $m$, a fourth quantity is conserved, the Carter constant:
$$\mathcal Q=p_\theta^2+\cos^2\theta\left[a^2\left(m^2c^2-\frac{E^2}{c^2}\right)+\frac{L_z^2}{\sin^2\theta}\right]$$
Orbits outside the equatorial plane are therefore regular, although they are complicated and do not remain in a plane. [@carter68]

## Characteristic orbits
| Spin $\chi$ | Horizon | Photon orbit | Last stable orbit | Energy released by accretion |
| 0 | 2.000 | 3.000 | 6.000 | 5.7 % |
| 0.5 | 1.866 | 2.347 | 4.233 | 8.2 % |
| 0.7 | 1.714 | 2.013 | 3.393 | 10.4 % |
| 0.9 | 1.436 | 1.558 | 2.321 | 15.6 % |
| 0.998 | 1.063 | 1.074 | 1.237 | 32.1 % |
| 1 | 1.000 | 1.000 | 1.000 | 42.3 % |

Radii are in units of $GM/c^2$ for equatorial orbits in the direction of rotation, calculated with the formulas of Bardeen, Press and Teukolsky. [@bh.bpt] Orbits against the rotation have larger radii, up to $9GM/c^2$ for the last stable orbit.

{fig:kerr-orbits}

For $\chi\to1$ several of these radii approach the same coordinate value, but the corresponding orbits remain separated by finite or infinite proper distances.

# Extraction of energy
## Penrose process
A particle entering the ergosphere can split into two. If one fragment acquires negative energy relative to infinity and falls into the black hole, the other escapes with more energy than the original particle had. The energy is taken from the rotation. [@bh.pen69]

## Irreducible mass
The mass can be written in terms of the horizon area and the angular momentum: [@bh.chris]
$$M^2=M_{\text{irr}}^2+\frac{c^2J^2}{4G^2M_{\text{irr}}^2},\qquad M_{\text{irr}}^2=\frac{c^4A}{16\pi G^2}$$
The irreducible mass cannot decrease in classical processes. At most $1-1/\sqrt2\approx29$ per cent of the mass of an extremal black hole can be extracted.

## Superradiance and jets
Waves with a frequency below $m\Omega_H$, where $m$ is their azimuthal number, are amplified on reflection. Magnetic fields can extract rotational energy on a large scale by the mechanism of [[s:Roger Blandford|Blandford]] and Znajek. [@bh.bz] This mechanism is the leading explanation of the jets of active galaxies.

# Astrophysical black holes
## Limit on spin
Accretion increases the spin. [[s:Kip Thorne|Kip Thorne]] showed in 1974 that radiation from the disc captured by the black hole limits this growth at $\chi\approx0.998$. [@thorne74]

## Measurement of spin
- The inner edge of an accretion disc is assumed to lie at the last stable orbit. Its position affects the temperature of the disc and the shape of an X-ray line of iron.
- The signal of merging black holes depends on their spins. In the event GW231123 both components were found to rotate rapidly, with estimated spins of about 0.9 and 0.8. [@bh.gw23]
- The shape of the shadow depends weakly on spin.

## Tests of the metric
After a merger the remnant emits damped oscillations whose frequencies and decay times are determined by $M$ and $J$ alone. Measurement of two or more of them tests whether the object is a Kerr black hole. The signal GW250114 was consistent with the prediction. [@bh.gw25]

# Open problems
- **Stability.** A mathematical proof that Kerr black holes are stable has been given for slow rotation. The case of arbitrary spin is under investigation.
- **Interior.** The structure of the region near the inner horizon in a realistic collapse is not completely understood. [@dafermos]
- **Interior of rotating stars.** No physically satisfactory exact solution for ordinary rotating matter that joins to the Kerr metric is known.

A modern review of the solution and its applications is given by Teukolsky. [@teukrev]

# Related
Schwarzschild metric; Black hole; Event horizon; Gravitational singularity; General relativity; Gravitational wave; Accretion disk; Quasar; Einstein field equations
