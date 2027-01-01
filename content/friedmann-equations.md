# Title
Friedmann equations

# Summary
Equations governing the expansion of a homogeneous and isotropic universe

# Lead
The **Friedmann equations** relate the rate of expansion of the universe to the matter and energy it contains. They follow from the field equations of [[General relativity|general relativity]] when the universe is assumed to be homogeneous and isotropic, that is, uniform in space and the same in all directions.

They were derived by the Russian mathematician [[s:Alexander Friedmann|Alexander Friedmann]] in 1922 and 1924. [@gr.fried,fried24] They showed for the first time that general relativity permits a universe whose size changes with time.

The equations are the basis of modern cosmology. With measured values of the densities of matter, radiation and [[Dark energy|dark energy]] they determine the age, the history and the probable future of the universe.

# History
[[s:Albert Einstein|Albert Einstein]] and [[s:Willem de Sitter|Willem de Sitter]] published the first relativistic models of the universe in 1917. Both regarded them as static. Friedmann considered the general case and found expanding and contracting solutions. Einstein first believed the result to be wrong and withdrew his objection in 1923. Friedmann died in 1925, before the expansion had been observed.

[[s:Georges Lemaître|Georges Lemaître]] derived the equations independently in 1927 and related them to the redshifts of galaxies. His paper became widely known through an English translation in 1931. [@lemaitre] [[s:Howard P. Robertson|Howard Robertson]] [@robertson] and [[s:Arthur Geoffrey Walker|Arthur Walker]] [@walker] proved in the 1930s that the form of the metric follows from symmetry alone. It is therefore called the Friedmann–Lemaître–Robertson–Walker metric.

# Assumptions
## Cosmological principle
The model presupposes that no position and no direction in space is distinguished. This holds for averages over distances of several hundred million light years. The uniformity of the [[Cosmic microwave background|cosmic microwave background]] supports it.

## Metric
The assumption determines the metric up to one function of time, the scale factor $a(t)$, and a constant $k$:
$$ds^2=-c^2dt^2+a(t)^2\left[\frac{dr^2}{1-kr^2}+r^2\left(d\theta^2+\sin^2\theta\,d\phi^2\right)\right]$$
The sign of $k$ gives the type of spatial geometry.

| $k$ | Geometry | Sum of angles in a triangle | Volume |
| $+1$ | Spherical (closed) | More than 180° | Finite |
| 0 | Flat | 180° | Infinite, for the simplest topology |
| $-1$ | Hyperbolic (open) | Less than 180° | Infinite, for the simplest topology |

# The equations
For a fluid of mass density $\rho$ and pressure $p$, with cosmological constant $\Lambda$, the field equations reduce to
$$H^2\equiv\left(\frac{\dot a}{a}\right)^2=\frac{8\pi G}{3}\rho-\frac{kc^2}{a^2}+\frac{\Lambda c^2}{3}$$
$$\frac{\ddot a}{a}=-\frac{4\pi G}{3}\left(\rho+\frac{3p}{c^2}\right)+\frac{\Lambda c^2}{3}$$
The first determines the Hubble parameter $H$. The second, also called the acceleration equation, is the [[Raychaudhuri equation]] for uniform expansion.

Together they imply the conservation of energy,
$$\dot\rho+3H\left(\rho+\frac{p}{c^2}\right)=0$$
so that only two of the three equations are independent.

## Newtonian analogy
For matter without pressure the first equation can be obtained from Newtonian mechanics. A galaxy of mass $m$ at the surface of a uniform sphere of radius $R=aR_0$ has the conserved energy
$$\frac12m\dot R^2-\frac{GmM}{R}=\text{const},\qquad M=\frac{4\pi}{3}R^3\rho$$
Division by $\frac12mR^2$ gives the equation with $\Lambda=0$, the constant corresponding to the curvature term. The argument does not justify the interpretation as curvature of space, nor the contribution of pressure to gravity.

# Density parameters
The density for which space is flat when $\Lambda=0$ is the critical density
$$\rho_c=\frac{3H_0^2}{8\pi G}\approx8.5\times10^{-27}\ \text{kg m}^{-3}$$
for $H_0=67.4$ km s$^{-1}$ Mpc$^{-1}$. This corresponds to about five hydrogen atoms per cubic metre. With densities expressed as fractions $\Omega_i=\rho_i/\rho_c$ and $a=1$ at present, the first equation becomes
$$\frac{H^2}{H_0^2}=\Omega_ra^{-4}+\Omega_ma^{-3}+\Omega_ka^{-2}+\Omega_\Lambda,\qquad\Omega_r+\Omega_m+\Omega_k+\Omega_\Lambda=1$$

| Component | Present value |
| Matter $\Omega_m$ | $0.315\pm0.007$ [@bb.planck] |
| Dark energy $\Omega_\Lambda$ | about 0.685 |
| Radiation $\Omega_r$ | about $9\times10^{-5}$ |
| Curvature $\Omega_k$ | consistent with 0 |

# Solutions
## Single component
If one component with equation of state $p=w\rho c^2$ dominates and space is flat,
$$\rho\propto a^{-3(1+w)},\qquad a\propto t^{\,2/[3(1+w)]}\quad(w\ne-1)$$

| Epoch | $w$ | Density | Scale factor |
| Radiation | $1/3$ | $a^{-4}$ | $t^{1/2}$ |
| Matter | 0 | $a^{-3}$ | $t^{2/3}$ |
| Cosmological constant | $-1$ | constant | $e^{Ht}$ |

The flat universe with matter only is known as the Einstein–de Sitter model. [@eds] Its age is $2/(3H_0)$, about 9.7 billion years for the value of $H_0$ above. This is less than the age of the oldest stars and was one of the arguments for a cosmological constant.

## Matter and cosmological constant
For a flat universe with matter and $\Lambda$ the solution is
$$a(t)=\left(\frac{\Omega_m}{\Omega_\Lambda}\right)^{1/3}\sinh^{2/3}\left(\frac32\sqrt{\Omega_\Lambda}\,H_0t\right)$$
It describes the universe accurately from a few million years after the beginning to the distant future. The age follows from $a=1$:
$$t_0=\frac{2}{3H_0\sqrt{\Omega_\Lambda}}\,\operatorname{arsinh}\sqrt{\frac{\Omega_\Lambda}{\Omega_m}}\approx13.8\ \text{billion years}$$

{fig:scale-factor}

## Closed universe without a cosmological constant
For $k=+1$, $\Lambda=0$ and matter only, expansion ends and contraction follows. The solution is a cycloid, given in terms of a parameter $\eta$ by
$$a=\frac{A}{2}(1-\cos\eta),\qquad ct=\frac A2(\eta-\sin\eta)$$
Before 1998 the fate of the universe was thought to depend on its density alone. With a cosmological constant this connection between geometry and fate no longer holds.

# Observable quantities
Redshift is related to the scale factor by $1+z=1/a$. In a flat universe the comoving distance to an object with redshift $z$ is
$$D_C=c\int_0^z\frac{dz'}{H(z')}$$
The luminosity distance is $D_L=(1+z)D_C$ and the angular-diameter distance $D_A=D_C/(1+z)$. Measurements of supernovae, of the clustering of galaxies and of the microwave background test these relations.

The deceleration parameter
$$q=-\frac{\ddot a\,a}{\dot a^2}=\frac12\Omega_m-\Omega_\Lambda$$
has a present value of about $-0.53$. The negative sign denotes acceleration.

# Limits of validity
The equations describe the average expansion. Galaxies and clusters are bound systems that do not expand. Small irregularities are treated by perturbation theory and larger ones by numerical simulation. Near $a=0$ the density becomes infinite and general relativity ceases to apply.

# Open problems
- **Hubble constant.** Values derived from the early universe and from local measurements disagree. [@bb.planck,bb.riess]
- **Dark energy.** Recent data may indicate that it is not exactly constant, [@bb.desi] which would change the form of the last term.
- **Back-reaction.** The influence of irregularities on the average expansion is believed to be small, but it is still discussed.

# Related
Big Bang; General relativity; Hubble's law; Cosmological constant; Dark energy; Dark matter; Cosmic inflation; Redshift; Raychaudhuri equation; Cosmology
