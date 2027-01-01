# Summary
Geometric theory of gravitation published by Albert Einstein in 1915

# Lead
**General relativity** is the theory of gravitation completed by [[s:Albert Einstein|Albert Einstein]] in November 1915. It describes gravity not as a force acting between bodies but as the curvature of four-dimensional spacetime. Matter and energy determine the curvature through the Einstein field equations, and freely moving bodies and light follow the straightest possible paths in the resulting geometry. [@ein16]

The theory reduces to Newton's law of gravitation when fields are weak and velocities are small compared with the speed of light. Outside that limit it predicts phenomena with no Newtonian counterpart, including gravitational time dilation, the deflection of light by mass, [[Gravitational wave|gravitational waves]], [[Black hole|black holes]] and the expansion of the universe. All tests carried out so far agree with it. [@will]

General relativity is the foundation of modern cosmology and of the physics of compact objects. It is a classical theory, and its reconciliation with [[Quantum mechanics|quantum mechanics]] is one of the principal unsolved problems of theoretical physics.

# History
Special relativity, published in 1905, was incompatible with Newtonian gravity, which acts instantaneously at any distance. In 1907 Einstein recognised that a person in free fall does not feel their own weight. This observation became the equivalence principle and the starting point of a relativistic theory of gravitation.

From 1912 Einstein worked with the mathematician [[s:Marcel Grossmann|Marcel Grossmann]], who introduced him to the differential geometry developed by [[s:Bernhard Riemann|Bernhard Riemann]], [[s:Gregorio Ricci-Curbastro|Gregorio Ricci-Curbastro]] and [[s:Tullio Levi-Civita|Tullio Levi-Civita]]. The final field equations were presented to the Prussian Academy of Sciences on 25 November 1915. [[s:David Hilbert|David Hilbert]] derived the equations from a variational principle at about the same time.

Exact solutions followed quickly. [[s:Karl Schwarzschild|Karl Schwarzschild]] described the field of a spherical mass in 1916, [@schw] and [[s:Alexander Friedmann|Alexander Friedmann]] showed in 1922 that the equations allow an expanding universe. [@fried] The eclipse expedition of 1919, led by [[s:Arthur Eddington|Arthur Eddington]] and [[s:Frank Watson Dyson|Frank Dyson]], confirmed the predicted deflection of starlight and made the theory widely known. [@dyson]

{img:eclipse}

The subject advanced slowly until the mid-1950s. Its revival began with new methods for studying the structure of spacetime. Among them was the equation for the focusing of matter found by [[s:Amal Kumar Raychaudhuri|Amal Kumar Raychaudhuri]] in 1955, [@ray] which became the basis of the singularity theorems of [[s:Roger Penrose|Roger Penrose]] and [[s:Stephen Hawking|Stephen Hawking]]. [@hp70]

# Principles
## Equivalence principle
Newtonian mechanics uses the concept of mass in two ways: inertial mass measures resistance to acceleration, and gravitational mass measures the response to gravity. Experiment shows the two to be equal. The satellite experiment MICROSCOPE compared titanium and platinum in free fall and found no difference in their accelerations at the level of a few parts in $10^{15}$. [@micro]

As a consequence, the effects of a uniform gravitational field cannot be distinguished locally from those of an accelerated frame of reference. In a sufficiently small, freely falling laboratory the laws of physics take the form they have in special relativity.

## General covariance
The laws of physics are required to take the same form in every coordinate system. They are therefore expressed as relations between tensors. Coordinates have no direct physical meaning, and only quantities independent of them can be measured.

# Mathematical formulation
## Metric and geodesics
The geometry of spacetime is specified by the metric tensor $g_{\mu\nu}$, which gives the interval between neighbouring events:
$$ds^2=g_{\mu\nu}\,dx^\mu dx^\nu$$
A body on which no force other than gravity acts follows a geodesic, described by
$$\frac{d^2x^\mu}{d\tau^2}+\Gamma^\mu_{\alpha\beta}\frac{dx^\alpha}{d\tau}\frac{dx^\beta}{d\tau}=0$$
where $\tau$ is proper time and the Christoffel symbols are
$$\Gamma^\mu_{\alpha\beta}=\frac12g^{\mu\nu}\left(\partial_\alpha g_{\nu\beta}+\partial_\beta g_{\nu\alpha}-\partial_\nu g_{\alpha\beta}\right)$$
Light follows geodesics for which $ds^2=0$.

## Curvature
Curvature is described by the Riemann tensor,
$$R^\rho{}_{\sigma\mu\nu}=\partial_\mu\Gamma^\rho_{\nu\sigma}-\partial_\nu\Gamma^\rho_{\mu\sigma}+\Gamma^\rho_{\mu\lambda}\Gamma^\lambda_{\nu\sigma}-\Gamma^\rho_{\nu\lambda}\Gamma^\lambda_{\mu\sigma}$$
It vanishes if and only if spacetime is flat. Its physical effect is the relative acceleration of neighbouring geodesics, which is the relativistic form of tidal gravity. With tangent vector $u^\mu$ and separation $\xi^\mu$,
$$\frac{D^2\xi^\mu}{d\tau^2}=-R^\mu{}_{\nu\alpha\beta}\,u^\nu\xi^\alpha u^\beta$$
Contraction gives the Ricci tensor $R_{\mu\nu}=R^\lambda{}_{\mu\lambda\nu}$ and the curvature scalar $R=g^{\mu\nu}R_{\mu\nu}$. [@carroll]

## Field equations
The [[Einstein field equations]] relate curvature to the energy–momentum tensor $T_{\mu\nu}$:
$$R_{\mu\nu}-\frac12Rg_{\mu\nu}+\Lambda g_{\mu\nu}=\frac{8\pi G}{c^4}\,T_{\mu\nu}$$
Here $\Lambda$ is the cosmological constant. Because both sides are symmetric there are ten component equations. The Bianchi identities $\nabla^\mu(R_{\mu\nu}-\frac12Rg_{\mu\nu})=0$ supply four relations among them and ensure the local conservation law $\nabla^\mu T_{\mu\nu}=0$.

The equations are nonlinear: gravitational fields act as sources of further gravity, and solutions cannot in general be added together.

## Variational principle
The field equations follow from the Einstein–Hilbert action,
$$S=\int\left[\frac{c^4}{16\pi G}\left(R-2\Lambda\right)+\mathcal L_{\text{matter}}\right]\sqrt{-g}\;d^4x$$
by requiring that $S$ be stationary under variations of the metric.

## Newtonian limit
For a weak static field and slow motion, the metric component $g_{00}$ is related to the Newtonian potential $\Phi$ by
$$g_{00}\approx-\left(1+\frac{2\Phi}{c^2}\right)$$
The geodesic equation then becomes $\ddot{\mathbf x}=-\nabla\Phi$, and the field equations reduce to Poisson's equation $\nabla^2\Phi=4\pi G\rho$. This correspondence fixes the constant $8\pi G/c^4$.

# Exact solutions
| Solution | Year | Describes |
| Schwarzschild | 1916 | Exterior of a spherical mass; non-rotating black hole |
| Reissner–Nordström | 1916–1918 | Charged spherical mass |
| de Sitter | 1917 | Empty universe with a positive cosmological constant |
| Friedmann–Lemaître–Robertson–Walker | 1922–1935 | Homogeneous and isotropic expanding universe |
| Kerr | 1963 | Rotating black hole |

For situations without symmetry, such as the merger of two black holes, the equations are solved numerically.

# Predictions and tests
## Perihelion precession
In the field of a mass $M$, an orbit with semi-major axis $a$ and eccentricity $e$ does not close. Its point of closest approach advances in each revolution by
$$\Delta\varphi=\frac{6\pi GM}{c^2a(1-e^2)}$$
For Mercury this amounts to 43 arcseconds per century, which accounts for a discrepancy known since the nineteenth century.

## Deflection of light
Light passing a mass at impact parameter $b$ is deflected by
$$\alpha=\frac{4GM}{c^2b}$$
This is 1.75 arcseconds at the edge of the Sun, twice the value obtained by treating light as Newtonian particles. The effect was measured in 1919. [@dyson] On larger scales it produces [[Gravitational lens|gravitational lensing]], now a standard tool for determining the distribution of mass in the universe.

{img:einstein-cross}

## Gravitational redshift and time dilation
A clock deeper in a gravitational field runs more slowly. Over a small height $h$ near the Earth's surface the relative frequency shift is
$$\frac{\Delta\nu}{\nu}=\frac{gh}{c^2}$$
[[s:Robert Pound|Robert Pound]] and Glen Rebka measured it in 1960 with gamma rays in a tower at Harvard University. [@pound] Atomic clocks carried around the world by aircraft in 1971 showed the combined effects of height and speed. [@hk] The clocks of the Global Positioning System run faster than clocks on the ground by about 38 microseconds per day, and the system must correct for this. [@ashby]

## Time delay of light
Radio signals passing near the Sun take longer than they would in flat space. [[s:Irwin I. Shapiro|Irwin Shapiro]] proposed the measurement in 1964. [@shapiro] The most precise result, obtained with the Cassini spacecraft, agrees with the theory to about two parts in $10^5$. [@cassini]

## Frame dragging
A rotating mass drags spacetime around with it. The satellite Gravity Probe B measured the slow rotation of gyroscopes in orbit around the Earth. The drift due to frame dragging was $-37.2\pm7.2$ milliarcseconds per year, compared with a prediction of $-39.2$. [@gpb]

{img:gpb}

## Gravitational waves
Accelerated masses emit gravitational waves. The orbit of the binary pulsar PSR B1913+16 shrinks at a rate that agrees with the predicted energy loss, with a ratio of $0.9983\pm0.0016$. [@weis] Direct detection followed in 2015. [@gw15]

# Cosmology
For a homogeneous and isotropic universe with scale factor $a(t)$, the field equations reduce to the [[Friedmann equations]]:
$$\left(\frac{\dot a}{a}\right)^2=\frac{8\pi G}{3}\rho-\frac{kc^2}{a^2}+\frac{\Lambda c^2}{3}$$
$$\frac{\ddot a}{a}=-\frac{4\pi G}{3}\left(\rho+\frac{3p}{c^2}\right)+\frac{\Lambda c^2}{3}$$
where $\rho$ is the mass density, $p$ the pressure and $k$ the sign of the spatial curvature. These equations are the basis of the [[Big Bang]] model. Einstein introduced $\Lambda$ in 1917 in order to obtain a static universe. It returned to cosmology after the discovery of accelerated expansion in 1998.

# Singularities and limits of the theory
Under general conditions on the energy of matter, the theorems of Penrose and Hawking show that spacetimes containing collapsed matter or an expanding universe are geodesically incomplete. [@hp70] They imply that general relativity predicts the limits of its own validity.

Treated as a quantum field theory by standard methods, general relativity is not renormalisable. Calculations at two loops contain divergences that cannot be absorbed in the existing constants. [@gs] It can be used as an effective theory at low energies. At energies near the Planck scale,
$$E_P=\sqrt{\frac{\hbar c^5}{G}}\approx1.2\times10^{19}\ \text{GeV}$$
a more complete theory is required. [[String theory|String theory]] and [[Loop quantum gravity|loop quantum gravity]] are among the approaches under investigation, and none has been confirmed by experiment.

# Open problems
- **Quantum gravity.** No experimentally supported theory unites general relativity with quantum mechanics.
- **Singularities.** What replaces them in a complete theory is unknown.
- **Cosmological constant.** Its observed value is far smaller than simple estimates from quantum field theory suggest.
- **Dark components.** Cosmological observations require [[Dark matter|dark matter]] and [[Dark energy|dark energy]] if general relativity holds on all scales. Whether gravity itself must be modified remains under study.

# Sources
ein16 | A. Einstein, "Die Grundlage der allgemeinen Relativitätstheorie", Annalen der Physik 49, 769 (1916) | https://doi.org/10.1002/andp.19163540702
will | C. M. Will, "The confrontation between general relativity and experiment", Living Reviews in Relativity 17, 4 (2014) | https://arxiv.org/abs/1403.7377
schw | K. Schwarzschild, "On the gravitational field of a mass point according to Einstein's theory", 1916 (English translation) | https://arxiv.org/abs/physics/9905030
fried | A. Friedmann, "Über die Krümmung des Raumes", Zeitschrift für Physik 10, 377 (1922) | https://doi.org/10.1007/BF01332580
dyson | F. W. Dyson, A. S. Eddington, C. Davidson, "A determination of the deflection of light by the Sun's gravitational field", Philosophical Transactions of the Royal Society A 220, 291 (1920) | https://doi.org/10.1098/rsta.1920.0009
ray | A. Raychaudhuri, "Relativistic cosmology. I", Physical Review 98, 1123 (1955) | https://doi.org/10.1103/PhysRev.98.1123
hp70 | S. W. Hawking, R. Penrose, "The singularities of gravitational collapse and cosmology", Proceedings of the Royal Society A 314, 529 (1970) | https://doi.org/10.1098/rspa.1970.0021
micro | P. Touboul and others, "MICROSCOPE mission: final results of the test of the equivalence principle", Physical Review Letters 129, 121102 (2022) | https://arxiv.org/abs/2209.15487
carroll | S. M. Carroll, "Lecture notes on general relativity" (1997) | https://arxiv.org/abs/gr-qc/9712019
pound | R. V. Pound, G. A. Rebka, "Apparent weight of photons", Physical Review Letters 4, 337 (1960) | https://doi.org/10.1103/PhysRevLett.4.337
hk | J. C. Hafele, R. E. Keating, "Around-the-world atomic clocks: predicted relativistic time gains", Science 177, 166 (1972) | https://doi.org/10.1126/science.177.4044.166
ashby | N. Ashby, "Relativity in the Global Positioning System", Living Reviews in Relativity 6, 1 (2003) | https://doi.org/10.12942/lrr-2003-1
shapiro | I. I. Shapiro, "Fourth test of general relativity", Physical Review Letters 13, 789 (1964) | https://doi.org/10.1103/PhysRevLett.13.789
cassini | B. Bertotti, L. Iess, P. Tortora, "A test of general relativity using radio links with the Cassini spacecraft", Nature 425, 374 (2003) | https://doi.org/10.1038/nature01997
gpb | C. W. F. Everitt and others, "Gravity Probe B: final results", Physical Review Letters 106, 221101 (2011) | https://arxiv.org/abs/1105.3456
weis | J. M. Weisberg, Y. Huang, "Relativistic measurements from timing the binary pulsar PSR B1913+16", Astrophysical Journal 829, 55 (2016) | https://arxiv.org/abs/1606.02744
gw15 | LIGO Scientific and Virgo Collaborations, "Observation of gravitational waves from a binary black hole merger", Physical Review Letters 116, 061102 (2016) | https://arxiv.org/abs/1602.03837
gs | M. H. Goroff, A. Sagnotti, "The ultraviolet behavior of Einstein gravity", Nuclear Physics B 266, 709 (1986) | https://doi.org/10.1016/0550-3213(86)90193-8

# Related
Special relativity; Spacetime; Einstein field equations; Schwarzschild metric; Kerr metric; Gravitational lens; Gravitational wave; Black hole; Friedmann equations; Quantum gravity
