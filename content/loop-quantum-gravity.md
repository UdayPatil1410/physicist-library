# Title
Loop quantum gravity

# Summary
Approach to a quantum theory of gravitation in which space has a discrete structure

# Lead
**Loop quantum gravity** is an approach to the quantum theory of gravitation. It applies the principles of [[Quantum mechanics|quantum mechanics]] directly to the geometry of space as described by [[General relativity|general relativity]]. No fixed background space is assumed, and no additional dimensions or particles are required. [@ashbia]

The theory leads to the result that area and volume can take only certain discrete values. The smallest units are of the order of the Planck length, $1.6\times10^{-35}$ m.

Applications to the early universe suggest that the [[Big Bang]] was preceded by a contracting phase. So far no observation has confirmed or refuted the theory, and it has not been proved that it reproduces general relativity at large distances.

# History
Attempts to quantise general relativity by the canonical method date from the 1950s and 1960s. [[s:Bryce DeWitt|Bryce DeWitt]] published the fundamental equation in 1967, which is known as the Wheeler–DeWitt equation. [@dewitt] It proved too complicated to be solved and was not mathematically well defined.

In 1986 [[s:Abhay Ashtekar|Abhay Ashtekar]] found new variables in which general relativity resembles the gauge theories of particle physics. [@ash86] [[s:Carlo Rovelli|Carlo Rovelli]] and [[s:Lee Smolin|Lee Smolin]] used them from 1988 on to construct solutions based on closed loops, which gave the theory its name. [@rs88] In 1995 they showed that area and volume are quantised. [@rs95] Thomas Thiemann gave a well-defined form of the dynamical equation in 1996. [@thiemann]

# Basic ideas
## Independence of a background
In ordinary [[Quantum field theory|quantum field theory]] particles move in a given spacetime. In general relativity spacetime itself is a dynamical quantity. Loop quantum gravity takes this as its starting point, so the quantum states do not exist in space but constitute it.

## Variables
Space is described by a connection $A_a^i$ and a field $E^a_i$, which correspond to the vector potential and the electric field of a theory with the symmetry group SU(2):
$$A_a^i=\Gamma_a^i+\gamma K_a^i,\qquad\{A_a^i(x),E^b_j(y)\}=8\pi G\gamma\,\delta_a^b\,\delta_j^i\,\delta^3(x,y)$$
Here $\Gamma$ describes the curvature within space and $K$ its embedding in spacetime. The field $E$ determines lengths and angles. In the real form introduced by Fernando Barbero [@barbero] and Giorgio Immirzi [@immirzi] a number $\gamma$ appears, which has no influence on the classical theory but does influence the quantum theory.

The elementary quantities are the change of a vector on transport along a line, called the holonomy, and the flux of $E$ through a surface. Under natural assumptions their quantum representation is unique. [@lost]

## Spin networks
The states of space are represented by graphs. Each line carries a half-integer $j=\frac12,1,\frac32,\dots$ and each node a quantity that connects the lines meeting there. Nodes represent elements of volume, and lines represent the areas between them. [[s:Roger Penrose|Roger Penrose]] had introduced such networks in 1971 for other reasons.

{fig:spin-network}

# Quantum geometry
If a surface is crossed by lines with the values $j_i$, its area is [@rs95,ashlew]
$$A=8\pi\gamma\,\ell_P^2\sum_i\sqrt{j_i(j_i+1)},\qquad\ell_P=\sqrt{\frac{\hbar G}{c^3}}=1.616\times10^{-35}\ \text{m}$$
The smallest value different from zero is
$$A_\text{min}=4\sqrt3\,\pi\gamma\,\ell_P^2\approx5.2\,\ell_P^2\qquad(\gamma=0.2375)$$
This is about $10^{-69}$ m$^2$. Volume has a discrete spectrum as well. For ordinary surfaces the possible values lie so close together that the area appears continuous.

# Dynamics
## Canonical form
The states must satisfy three conditions. Two express independence of the choice of local axes and coordinates and can be solved. The third, the Hamiltonian constraint $\hat H|\Psi\rangle=0$, contains the dynamics. Several versions exist, and it is not known which is correct.

## Spin foams
In another formulation the development of a spin network is described by a two-dimensional structure, a spin foam. Probability amplitudes are obtained by a sum over such structures, in analogy with Feynman's path integral. The most widely studied version was proposed in 2007. [@eprl] In a suitable limit its amplitudes contain the action of general relativity in a discrete form.

# Applications
## Early universe
The methods can be applied to a homogeneous universe. In this simplified theory, called loop quantum cosmology, the [[Friedmann equations|Friedmann equation]] is modified to [@lqc]
$$H^2=\frac{8\pi G}{3}\,\rho\left(1-\frac{\rho}{\rho_c}\right),\qquad\rho_c\approx0.41\,\rho_P\approx2\times10^{96}\ \text{kg m}^{-3}$$
When the density reaches $\rho_c$, the expansion rate vanishes. A contracting universe does not end in a singularity but turns into an expanding one. This "big bounce" was derived in 2006. [@aps06]

{fig:bounce}

## Black holes
The [[Event horizon|horizon]] of a black hole is crossed by lines of the spin network. The number of arrangements that give the same area determines the entropy. It is proportional to the area, [@abck] and agrees with the formula of [[s:Jacob Bekenstein|Bekenstein]] and [[s:Stephen Hawking|Hawking]],
$$S=\frac{k_Bc^3A}{4G\hbar}$$
if $\gamma$ has the value of about 0.2375. [@meissner] The necessity of choosing $\gamma$ in this way is regarded by critics as a weakness. Models of the interior indicate that the singularity is avoided.

# Comparison with string theory
| Aspect | Loop quantum gravity | [[String theory]] |
| Starting point | General relativity | Extended objects as elementary constituents |
| Background | None | Usually given, at least initially |
| Dimensions | Four | Ten or eleven |
| Supersymmetry | Not required | Required in known consistent models with matter |
| Other interactions | Can be added, not unified | Unified with gravity |
| General relativity as a limit | Not proved | Follows from the theory |

# Possible tests
Effects at the Planck scale are extremely small. Two kinds of test are discussed.

- **Early universe.** A bounce could leave traces in the [[Cosmic microwave background|cosmic microwave background]] at large angles. The predictions depend on additional assumptions.
- **Propagation of light.** In some models the speed of [[Photon|photons]] depends slightly on their energy. Whether the theory implies this is uncertain. Observation of a very bright gamma-ray burst in 2022 showed that a linear effect, if it exists, belongs to an energy scale more than ten times the Planck energy. [@lhaasoliv]

# Criticism and open problems
- **Classical limit.** It has not been demonstrated that smooth spacetime obeying Einstein's equations results from the full theory.
- **Ambiguity.** The construction of the Hamiltonian constraint permits choices that influence the results. [@nicolai]
- **Symmetry-reduced models.** Loop quantum cosmology is not derived rigorously from the full theory.
- **Matter.** The theory does not explain which particles exist.

Supporters regard the result that geometry is discrete, obtained without additional hypotheses, as the principal achievement.

# Related
General relativity; Quantum gravity; String theory; Quantum mechanics; Planck units; Black hole thermodynamics; Big Bang; Gravitational singularity; Quantum field theory
