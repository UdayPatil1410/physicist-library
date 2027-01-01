# Summary
Theoretical framework in which elementary particles are vibrations of one-dimensional strings

# Lead
**String theory** is a theoretical framework in which the elementary constituents of nature are not points but extended one-dimensional objects called strings. Different modes of vibration of a string appear as different particles. One of these modes has the properties of the graviton, the hypothetical quantum of gravitation, so that string theory necessarily contains gravity. It is among the principal candidates for a quantum theory of all interactions.

The theory originated in the late 1960s as a description of the strong interaction and was reinterpreted as a theory of gravity in 1974. [@ss] Mathematical consistency requires [[Supersymmetry|supersymmetry]] and ten spacetime dimensions. Since only four are observed, the remaining six are assumed to be compact and too small to have been detected.

String theory has contributed to mathematics and to the study of quantum gravity and strongly interacting systems. It has not been confirmed by experiment. The energies at which its characteristic effects are expected are in most models far beyond the reach of present accelerators, and its status as a description of nature is debated.

# History
## Origin in the strong interaction
In 1968 [[s:Gabriele Veneziano|Gabriele Veneziano]] found that a formula based on the Euler beta function reproduces properties of the scattering of strongly interacting particles: [@ven]
$$A(s,t)=\frac{\Gamma(-\alpha(s))\,\Gamma(-\alpha(t))}{\Gamma(-\alpha(s)-\alpha(t))},\qquad\alpha(s)=\alpha(0)+\alpha's$$
[[s:Yoichiro Nambu|Yoichiro Nambu]], [[s:Holger Bech Nielsen|Holger Bech Nielsen]] and [[s:Leonard Susskind|Leonard Susskind]] independently recognised that it describes vibrating strings. The model contained a massless particle of spin 2 not found among the strongly interacting particles, and it was superseded by quantum chromodynamics.

## Theory of gravity
In 1974 [[s:Joël Scherk|Joël Scherk]] and [[s:John Henry Schwarz|John Schwarz]] proposed that the spin-2 particle is the graviton. [@ss] Supersymmetric versions without unstable states were constructed in 1977. [@gso]

## First superstring revolution
In 1984 [[s:Michael Green (physicist)|Michael Green]] and Schwarz showed that the quantum inconsistencies called anomalies cancel in ten dimensions for particular symmetry groups. [@gs] The heterotic string was constructed shortly afterwards. [@het] In 1985 it was found that compactification on Calabi–Yau manifolds can yield four-dimensional theories resembling the [[Standard Model]]. [@chsw] Five consistent superstring theories were known.

## Second superstring revolution
Work on relations called dualities indicated in the mid-1990s that the five theories are connected. [@ht] In 1995 [[s:Edward Witten|Edward Witten]] proposed that they are limits of a single theory in eleven dimensions, later called M-theory. [@witten] In the same year [[s:Joseph Polchinski|Joseph Polchinski]] showed that the theory contains further extended objects, D-branes, which carry charge. [@pol] In 1997 [[s:Juan Maldacena|Juan Maldacena]] conjectured an exact equivalence between certain theories of gravity and quantum field theories without gravity. [@mal]

# Mathematical formulation
## Action
The motion of a point particle minimises the length of its path in spacetime. A string sweeps out a surface, the worldsheet, and its motion is determined by the area:
$$S_{NG}=-T\int d\tau\,d\sigma\sqrt{\left(\dot X\cdot X'\right)^2-\dot X^2X'^2},\qquad T=\frac{1}{2\pi\alpha'}$$
This is the Nambu–Goto action, in units with $\hbar=c=1$. The functions $X^\mu(\tau,\sigma)$ give the position of each point of the string and $T$ is the tension. An equivalent form more suitable for quantisation is the Polyakov action, [@poly]
$$S_P=-\frac{1}{4\pi\alpha'}\int d\tau\,d\sigma\,\sqrt{-h}\,h^{ab}\,\partial_aX^\mu\partial_bX_\mu$$
where $h_{ab}$ is a metric on the worldsheet. The only fundamental parameter is $\alpha'$, which defines the string length $\ell_s=\sqrt{\alpha'}$.

## Spectrum
Strings may be open, with two ends, or closed. In a suitable coordinate system the action reduces to the wave equation, and each vibrational mode behaves as a harmonic oscillator. Quantisation gives discrete masses. For the closed bosonic string with equal excitation number $N$ of left- and right-moving waves, [@tong]
$$M^2=\frac{4}{\alpha'}\left(N-1\right)$$
The state $N=1$ is massless and contains the graviton. The state $N=0$ has negative mass squared and signals an instability, which is absent in the supersymmetric theories.

## Critical dimension
The symmetries of the classical theory are preserved after quantisation only for a specific number of spacetime dimensions: 26 for the bosonic string and 10 for superstrings.

## Interactions and gravity
{img:worldsheet}
Strings interact by joining and splitting. The strength is given by the string coupling $g_s$, which is the value of a field and not an independent constant. Because interactions are spread over an area, the divergences that affect point-particle theories of gravity at short distances do not occur at the orders that have been calculated. The requirement that quantum theory on the worldsheet be consistent in a curved background yields, to lowest order, Einstein's equations:
$$R_{\mu\nu}=0+\mathcal O(\alpha')$$

# The superstring theories
| Theory | Strings | Supersymmetry in ten dimensions | Gauge group |
| Type I | Open and closed | $\mathcal N=1$ | $SO(32)$ |
| Type IIA | Closed | $\mathcal N=2$, non-chiral | $U(1)$ |
| Type IIB | Closed | $\mathcal N=2$, chiral | None |
| Heterotic $SO(32)$ | Closed | $\mathcal N=1$ | $SO(32)$ |
| Heterotic $E_8\times E_8$ | Closed | $\mathcal N=1$ | $E_8\times E_8$ |

## Dualities
T-duality relates a theory with one dimension curled into a circle of radius $R$ to another with radius $\alpha'/R$. S-duality relates strong coupling in one theory to weak coupling in another. Together they connect all five theories.

## M-theory
At strong coupling the type IIA theory develops an eleventh dimension of radius $R_{11}=g_s\ell_s$. The resulting theory has eleven-dimensional supergravity as its low-energy limit. A complete formulation of M-theory is not known.

## Branes
A Dp-brane is an object with $p$ spatial dimensions on which open strings can end. The vibrations of open strings attached to $N$ coincident branes describe a gauge theory with group $U(N)$. In some models the observable universe is located on such a brane.

# Extra dimensions
Six dimensions can be hidden if they form a compact space of very small size. Conditions for preserving supersymmetry lead to [[Calabi–Yau manifold|Calabi–Yau manifolds]]. Their shape determines the types and interactions of particles in four dimensions. In the simplest models the number of particle generations is half the absolute value of a topological number, the Euler characteristic: [@chsw]
$$N_{\text{gen}}=\frac12\left|\chi\right|$$

{img:calabi-yau}

# Principal results
## Black hole entropy
For certain supersymmetric black holes in five dimensions [[s:Andrew Strominger|Andrew Strominger]] and [[s:Cumrun Vafa|Cumrun Vafa]] counted the microscopic states of a system of branes and obtained the value predicted by the formula of Bekenstein and Hawking: [@sv]
$$S=\frac{k_Bc^3A}{4G\hbar}$$

## Gauge/gravity correspondence
Maldacena's conjecture states that type IIB string theory on the space $AdS_5\times S^5$ is equivalent to a supersymmetric gauge theory in four dimensions. [@mal] Precise rules relating the two sides were given in 1998. [@gkp,wit98] When one description is strongly coupled the other is weakly coupled, so that difficult problems in one can be solved in the other. The correspondence has been applied to the [[Hawking radiation|information problem]] of black holes, the quark–gluon plasma and condensed matter. It has passed many tests but has not been proved.

## Mathematics
String theory led to the discovery of mirror symmetry, a relation between pairs of Calabi–Yau manifolds, and to new results in algebraic geometry, topology and number theory.

# The landscape of solutions
The size and shape of the extra dimensions must be fixed by physical mechanisms. Fields analogous to magnetic fields can achieve this in a very large number of ways. [@bp,kklt] An often quoted estimate is $10^{500}$ possible four-dimensional worlds with different particles and constants, called the landscape. [@suss]

Some physicists combine the landscape with anthropic arguments to explain the small value of the cosmological constant. Others regard the loss of unique predictions as a serious defect. The swampland programme, begun in 2005, seeks criteria that distinguish theories compatible with quantum gravity from those that are not. [@swamp]

# Experimental status
No observation at present requires string theory. Possible indirect signs include:

- supersymmetric particles, which have not been found at the [[Large Hadron Collider]] and whose discovery would not by itself confirm the theory,
- deviations from Newton's law of gravitation at short distances due to large extra dimensions,
- cosmic strings or characteristic patterns in the radiation from the early universe.

# Criticism
Critics point to the absence of testable predictions, the number of possible solutions and the lack of a complete non-perturbative definition. Supporters emphasise that the theory incorporates gravity and quantum mechanics consistently and that it has produced results of independent value. [[Loop quantum gravity|Loop quantum gravity]] and other approaches pursue the quantisation of gravity by different means.

# Open problems
- **Formulation.** The fundamental principles and equations of the complete theory are unknown.
- **Connection with observation.** No solution reproducing the Standard Model in every detail has been established.
- **Positive cosmological constant.** Whether the theory admits stable or long-lived solutions with accelerated expansion is disputed.
- **Cosmology.** The treatment of the initial singularity is unresolved.

# References
ss | J. Scherk, J. H. Schwarz, "Dual models for non-hadrons", Nuclear Physics B 81, 118 (1974) | https://doi.org/10.1016/0550-3213(74)90010-8
ven | G. Veneziano, "Construction of a crossing-symmetric, Regge-behaved amplitude for linearly rising trajectories", Il Nuovo Cimento A 57, 190 (1968) | https://doi.org/10.1007/BF02824451
gso | F. Gliozzi, J. Scherk, D. Olive, "Supersymmetry, supergravity theories and the dual spinor model", Nuclear Physics B 122, 253 (1977) | https://doi.org/10.1016/0550-3213(77)90206-1
gs | M. B. Green, J. H. Schwarz, "Anomaly cancellations in supersymmetric D = 10 gauge theory and superstring theory", Physics Letters B 149, 117 (1984) | https://doi.org/10.1016/0370-2693(84)91565-X
het | D. J. Gross, J. A. Harvey, E. Martinec, R. Rohm, "Heterotic string", Physical Review Letters 54, 502 (1985) | https://doi.org/10.1103/PhysRevLett.54.502
chsw | P. Candelas, G. T. Horowitz, A. Strominger, E. Witten, "Vacuum configurations for superstrings", Nuclear Physics B 258, 46 (1985) | https://doi.org/10.1016/0550-3213(85)90602-9
ht | C. M. Hull, P. K. Townsend, "Unity of superstring dualities" (1994) | https://arxiv.org/abs/hep-th/9410167
witten | E. Witten, "String theory dynamics in various dimensions" (1995) | https://arxiv.org/abs/hep-th/9503124
pol | J. Polchinski, "Dirichlet branes and Ramond-Ramond charges", Physical Review Letters 75, 4724 (1995) | https://arxiv.org/abs/hep-th/9510017
mal | J. Maldacena, "The large N limit of superconformal field theories and supergravity", International Journal of Theoretical Physics 38, 1113 (1999) | https://arxiv.org/abs/hep-th/9711200
poly | A. M. Polyakov, "Quantum geometry of bosonic strings", Physics Letters B 103, 207 (1981) | https://doi.org/10.1016/0370-2693(81)90743-7
tong | D. Tong, "String theory", lecture notes, University of Cambridge (2009) | https://arxiv.org/abs/0908.0333
sv | A. Strominger, C. Vafa, "Microscopic origin of the Bekenstein-Hawking entropy", Physics Letters B 379, 99 (1996) | https://arxiv.org/abs/hep-th/9601029
gkp | S. S. Gubser, I. R. Klebanov, A. M. Polyakov, "Gauge theory correlators from non-critical string theory", Physics Letters B 428, 105 (1998) | https://arxiv.org/abs/hep-th/9802109
wit98 | E. Witten, "Anti de Sitter space and holography", Advances in Theoretical and Mathematical Physics 2, 253 (1998) | https://arxiv.org/abs/hep-th/9802150
bp | R. Bousso, J. Polchinski, "Quantization of four-form fluxes and dynamical neutralization of the cosmological constant", Journal of High Energy Physics 06, 006 (2000) | https://arxiv.org/abs/hep-th/0004134
kklt | S. Kachru, R. Kallosh, A. Linde, S. P. Trivedi, "de Sitter vacua in string theory", Physical Review D 68, 046005 (2003) | https://arxiv.org/abs/hep-th/0301240
suss | L. Susskind, "The anthropic landscape of string theory" (2003) | https://arxiv.org/abs/hep-th/0302219
swamp | C. Vafa, "The string landscape and the swampland" (2005) | https://arxiv.org/abs/hep-th/0509212

# Related
Superstring theory; M-theory; Supersymmetry; Calabi–Yau manifold; Quantum gravity; Loop quantum gravity; Holographic principle; Black hole; Standard Model; General relativity
