# Title
Raychaudhuri equation

# Summary
Evolution equation for the expansion of a family of freely moving particles or light rays

# Lead
The **Raychaudhuri equation** describes how the volume of a small group of neighbouring particles changes as they move through curved spacetime. It was derived by the Indian physicist [[s:Amal Kumar Raychaudhuri|Amal Kumar Raychaudhuri]] and published in 1955. [@gr.ray] Lev Landau obtained a related result independently, and the equation is sometimes called the Landau–Raychaudhuri equation.

The equation shows that gravity focuses. Under general conditions on the energy of matter, an initially converging family of free particles without rotation must reach a point of infinite density, or at least a crossing of paths, within a finite time. No assumption of symmetry is needed.

This result is the central tool of the [[Gravitational singularity|singularity theorems]] of [[s:Roger Penrose|Roger Penrose]] and [[s:Stephen Hawking|Stephen Hawking]]. [@bh.pen65,bh.hp70] It is also used in cosmology, in the physics of black hole horizons and in studies of the relation between gravity and thermodynamics.

# History
In the early 1950s the known expanding solutions of [[General relativity|general relativity]] assumed a perfectly uniform universe, and all of them began in a singularity. It was widely suspected that the singularity was a consequence of this idealisation. Raychaudhuri, working in Calcutta (now Kolkata), investigated whether inhomogeneity and rotation could prevent it. His paper "Relativistic cosmology. I" treated matter without assuming homogeneity or isotropy and contained the equation that now bears his name. [@gr.ray]

[[s:Arthur Komar|Arthur Komar]] reached a similar conclusion about the necessity of singularities in 1956. [@komar] Jürgen Ehlers and his collaborators in Hamburg gave the equation a systematic formulation for general fluid motion. [@ehlers] For light rays the corresponding relation was developed by [[s:Rainer K. Sachs|Rainer Sachs]] in 1961. [@sachs61] Penrose applied it to gravitational collapse in 1965, and Hawking to the universe as a whole in 1966. [@haw66]

# Kinematics of a congruence
A congruence is a family of curves of which exactly one passes through each point of a region. Let $u^\mu$ be the tangent field of a congruence of timelike geodesics, normalised so that $u_\mu u^\mu=-1$, in units with $c=1$. The relative motion of neighbouring curves is described by
$$B_{\mu\nu}=\nabla_\nu u_\mu$$
This tensor is orthogonal to $u^\mu$. With the spatial projector $h_{\mu\nu}=g_{\mu\nu}+u_\mu u_\nu$ it separates into three parts:
$$B_{\mu\nu}=\frac13\theta\,h_{\mu\nu}+\sigma_{\mu\nu}+\omega_{\mu\nu}$$

| Quantity | Definition | Meaning |
| Expansion | $\theta=\nabla_\mu u^\mu$ | Relative rate of change of volume |
| Shear | $\sigma_{\mu\nu}$, symmetric and trace-free | Change of shape at constant volume |
| Vorticity | $\omega_{\mu\nu}$, antisymmetric | Rotation |

A small sphere of particles of volume $V$ satisfies $\theta=\dot V/V$. Shear deforms it into an ellipsoid and vorticity turns it.

# Derivation
Differentiating $B_{\mu\nu}$ along the congruence and exchanging the order of covariant derivatives gives
$$u^\lambda\nabla_\lambda B_{\mu\nu}=-B_{\mu\lambda}B^\lambda{}_\nu-R_{\mu\lambda\nu\rho}\,u^\lambda u^\rho$$
where the geodesic equation $u^\lambda\nabla_\lambda u^\mu=0$ has been used. The trace is the Raychaudhuri equation:
$$\frac{d\theta}{d\tau}=-\frac13\theta^2-\sigma_{\mu\nu}\sigma^{\mu\nu}+\omega_{\mu\nu}\omega^{\mu\nu}-R_{\mu\nu}u^\mu u^\nu$$
Up to this point the relation is purely geometrical. It holds in any spacetime, whether or not Einstein's equations are satisfied. [@kar] If forces act on the particles, the divergence of their acceleration, $\nabla_\mu a^\mu$, is added to the right-hand side.

## Physical content
The field equations of general relativity connect the last term with matter. For a fluid of energy density $\rho$ and pressure $p$ at rest in the frame of $u^\mu$,
$$R_{\mu\nu}u^\mu u^\nu=4\pi G\,(\rho+3p)$$
The individual terms then have the following effects.

- The term $-\frac13\theta^2$ always reduces the expansion.
- Shear always contributes to focusing.
- Vorticity opposes focusing, as centrifugal force does in Newtonian mechanics.
- Matter with $\rho+3p\ge0$ focuses. A positive cosmological constant acts in the opposite sense.

# Focusing theorem
The strong energy condition states that $R_{\mu\nu}u^\mu u^\nu\ge0$ for every timelike $u^\mu$. If it holds and the vorticity vanishes, then
$$\frac{d\theta}{d\tau}\le-\frac13\theta^2\qquad\Rightarrow\qquad\frac{1}{\theta(\tau)}\ge\frac{1}{\theta_0}+\frac{\tau}{3}$$
If the congruence is converging at some moment, $\theta_0<0$, the expansion tends to $-\infty$ within proper time $\tau\le3/|\theta_0|$. Neighbouring geodesics then intersect at what is called a caustic or focal point.

{fig:focusing}

Focusing alone does not prove the existence of a singularity of spacetime. Free particles released from rest in flat space can be arranged to meet at a point without anything unusual happening there. The singularity theorems combine focusing with global arguments about the causal structure of spacetime.

# Light rays
For a congruence of light rays with tangent $k^\mu$ and affine parameter $\lambda$ the cross-section is two-dimensional, and the equation becomes
$$\frac{d\theta}{d\lambda}=-\frac12\theta^2-\sigma_{\mu\nu}\sigma^{\mu\nu}+\omega_{\mu\nu}\omega^{\mu\nu}-R_{\mu\nu}k^\mu k^\nu$$
Here the relevant assumption is the null energy condition, $R_{\mu\nu}k^\mu k^\nu\ge0$. It is weaker than the strong energy condition and is satisfied even in the presence of a cosmological constant.

# Applications
## Singularity theorems
Penrose considered a closed trapped surface, from which both outgoing and ingoing light rays converge. By the focusing theorem every such ray reaches a focal point after a finite distance. Under suitable conditions on causality this contradicts the assumption that all light rays can be extended indefinitely. [@bh.pen65] Hawking applied the timelike version to an expanding universe traced backwards in time. [@haw66]

## Cosmology
In a homogeneous and isotropic universe with scale factor $a(t)$ the expansion is $\theta=3\dot a/a$, and shear and vorticity vanish. The Raychaudhuri equation reduces to the second of the [[Friedmann equations]]:
$$\frac{\ddot a}{a}=-\frac{4\pi G}{3}(\rho+3p)+\frac{\Lambda}{3}$$
The observed acceleration of the expansion therefore implies that the strong energy condition is violated at present, by a cosmological constant or another form of [[Dark energy|dark energy]].

## Black hole horizons
Applied to the light rays that form an [[Event horizon|event horizon]], the null equation leads to Hawking's theorem that the area of the horizon cannot decrease in classical general relativity. [@bh.area]

## Gravity and thermodynamics
In 1995 Ted Jacobson showed that Einstein's field equations follow from the relation $\delta Q=T\,dS$ between heat, temperature and entropy, if entropy is proportional to the area of local horizons. [@jacobson] The null Raychaudhuri equation supplies the connection between the flow of energy and the change of area.

# Limits of validity
The equation itself is exact, but the conclusions drawn from it depend on energy conditions. Quantum fields can violate these locally, as they do in the evaporation of black holes by [[Hawking radiation|Hawking radiation]]. Theories of quantum gravity may contain additional repulsive terms that prevent focusing at extreme densities. Whether this removes singularities in nature is not known.

# Significance
Raychaudhuri's equation was among the first general results on gravitational collapse that did not depend on special symmetry. Penrose's theorem, which rests on it, was cited in the award of the 2020 Nobel Prize in Physics. [@bh.nobel] Reviews of the equation and its history are available in the literature. [@kar,dadhich]

# Related
General relativity; Gravitational singularity; Event horizon; Friedmann equations; Black hole; Big Bang; Schwarzschild metric; Spacetime
