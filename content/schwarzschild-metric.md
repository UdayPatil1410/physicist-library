# Title
Schwarzschild metric

# Summary
Exact solution of Einstein's equations for the space outside a spherical mass

# Lead
The **Schwarzschild metric** is the solution of the [[Einstein field equations]] that describes the gravitational field in empty space outside a spherically symmetric mass. It applies to the exterior of stars and planets whose rotation can be neglected, and in its complete form it describes a [[Black hole|black hole]] without rotation or charge.

[[s:Karl Schwarzschild|Karl Schwarzschild]] found it shortly after the publication of [[General relativity|general relativity]]. His paper appeared in 1916. [@bh.schw] The solution contains a characteristic length, the Schwarzschild radius $r_s=2GM/c^2$, which marks the [[Event horizon|event horizon]] of a black hole.

The classical tests of general relativity in the Solar System, including the precession of the orbit of Mercury and the deflection of light, are calculated from this metric.

# History
Schwarzschild, director of the Astrophysical Observatory in Potsdam, was serving in the German army when he obtained the solution and communicated it to [[s:Albert Einstein|Einstein]] in a letter of December 1915. He died in May 1916. [[s:Johannes Droste|Johannes Droste]], a student of [[s:Hendrik Lorentz|Hendrik Lorentz]], derived it independently in the same year in the form now generally used.

The surface $r=r_s$ was regarded as a singularity until coordinates without irregularity were studied. [[s:Arthur Eddington|Arthur Eddington]] had used such coordinates in 1924 without commenting on their significance. Einstein and [[s:Nathan Rosen|Nathan Rosen]] examined the geometry in 1935 and found that it connects two separate regions, later called an Einstein–Rosen bridge. [@bridge] The interpretation as a one-way surface is due to [[s:David Finkelstein|David Finkelstein]] in 1958, [@bh.fink] and the complete extension was published by [[s:Martin David Kruskal|Martin Kruskal]] in 1960. [@bh.krus]

# The metric
In Schwarzschild coordinates $(t,r,\theta,\phi)$ the line element is
$$ds^2=-\left(1-\frac{r_s}{r}\right)c^2dt^2+\left(1-\frac{r_s}{r}\right)^{-1}dr^2+r^2\left(d\theta^2+\sin^2\theta\,d\phi^2\right),\qquad r_s=\frac{2GM}{c^2}$$

| Object | Mass | $r_s$ | Actual radius |
| Earth | $5.97\times10^{24}$ kg | 8.87 mm | 6,371 km |
| Sun | $1.99\times10^{30}$ kg | 2.95 km | 696,000 km |
| Neutron star, 1.4 $M_\odot$ | $2.8\times10^{30}$ kg | 4.1 km | about 12 km |

The coordinate $t$ is the time of a distant clock at rest. The coordinate $r$ is defined by the area $4\pi r^2$ of a sphere and is not the distance from the centre. The radial distance between two spheres is
$$\ell=\int_{r_1}^{r_2}\frac{dr}{\sqrt{1-r_s/r}}>r_2-r_1$$

# Derivation
The most general static metric with spherical symmetry can be written
$$ds^2=-e^{2\alpha(r)}c^2dt^2+e^{2\beta(r)}dr^2+r^2d\Omega^2$$
In empty space the field equations are $R_{\mu\nu}=0$. The combination of the $tt$ and $rr$ components gives $\alpha'+\beta'=0$, so that $\beta=-\alpha$ after a rescaling of time. The $\theta\theta$ component then requires
$$\frac{d}{dr}\left(r\,e^{2\alpha}\right)=1\qquad\Rightarrow\qquad e^{2\alpha}=1-\frac{C}{r}$$
Comparison with the Newtonian potential at large distance, $g_{00}\approx-(1-2GM/c^2r)$, fixes the constant as $C=2GM/c^2$. [@bh.carroll]

## Birkhoff's theorem
Every spherically symmetric solution of the vacuum equations is static outside the horizon and equal to the Schwarzschild metric. A star that pulsates or collapses while remaining spherical therefore does not change its external field and emits no gravitational waves. The theorem is named after [[s:George David Birkhoff|George Birkhoff]], who published it in 1923.

# Motion of particles and light
The symmetries of the metric provide two conserved quantities for a freely moving particle, the energy $E$ and the angular momentum $L$ per unit mass:
$$E=\left(1-\frac{r_s}{r}\right)c^2\frac{dt}{d\tau},\qquad L=r^2\frac{d\phi}{d\tau}$$
The radial motion corresponds to that in an effective potential:
$$\frac12\left(\frac{dr}{d\tau}\right)^2+V_{\text{eff}}(r)=\frac{E^2-c^4}{2c^2},\qquad V_{\text{eff}}=-\frac{GM}{r}+\frac{L^2}{2r^2}-\frac{GML^2}{c^2r^3}$$
The first two terms are those of Newtonian mechanics. The third is relativistic. It causes the precession of orbits and dominates at small $r$, where it makes capture possible.

- **Precession.** The closest point of a nearly Newtonian orbit advances by $6\pi GM/c^2a(1-e^2)$ per revolution.
- **Light deflection.** A ray with impact parameter $b\gg r_s$ is deflected by $4GM/c^2b$.
- **Stable circular orbits** exist only for $r\ge3r_s$.
- **The photon sphere** at $r=\frac32r_s$ contains unstable circular light paths.

{fig:rays}

# Spatial geometry
The geometry of an equatorial plane at constant time can be represented by a curved surface in ordinary three-dimensional space. Its height is
$$z(r)=2\sqrt{r_s(r-r_s)}$$
This surface is known as Flamm's paraboloid. It illustrates the curvature of space only. The motion of slow bodies is governed mainly by the curvature of time.

# Complete extension
In the coordinates of Kruskal and [[s:George Szekeres|Szekeres]] the metric is regular at the horizon:
$$ds^2=\frac{4r_s^3}{r}\,e^{-r/r_s}\left(-dT^2+dX^2\right)+r^2d\Omega^2,\qquad\left(\frac{r}{r_s}-1\right)e^{r/r_s}=X^2-T^2$$
Radial light rays are straight lines at 45 degrees.

{fig:kruskal}

The diagram contains four regions: the exterior, the black hole interior, a second exterior and a white hole, which is the time reverse of a black hole. The last two do not arise in the collapse of a star, where matter occupies the corresponding part of the diagram. The bridge between the two exteriors closes too quickly for anything to pass through it.

# Interior solution
Schwarzschild also solved the equations inside a sphere of constant density. The pressure at the centre becomes infinite when the radius $R$ falls to
$$R=\frac98r_s$$
Buchdahl's theorem extends this limit to every static star whose density does not increase outward. A body more compact than this must collapse.

# Limits of applicability
The metric neglects rotation, electric charge, surrounding matter and the cosmological constant. Rotating bodies produce the additional effect of frame dragging and, if they are black holes, are described by the [[Kerr metric]]. At $r=0$ the curvature diverges, and the theory itself ceases to be valid.

# Related
Kerr metric; Einstein field equations; General relativity; Black hole; Event horizon; Gravitational singularity; Gravitational lens; Raychaudhuri equation; Neutron star
