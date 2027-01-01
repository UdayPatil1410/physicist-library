# Title
Quantum field theory

# Summary
Theoretical framework combining quantum mechanics, special relativity and the concept of fields

# Lead
**Quantum field theory** is the framework in which the elementary particles and their interactions are described. It combines [[Quantum mechanics|quantum mechanics]] with [[Special relativity|special relativity]]. Its basic objects are fields that extend through space and time. Particles are the quanta of these fields.

The theory explains why all electrons are identical, why antiparticles exist and how particles are created and destroyed. Quantum electrodynamics, the field theory of light and matter, agrees with experiment to about one part in $10^{12}$. [@fan22]

The [[Standard Model]] of particle physics is a quantum field theory. The same methods are used for phase transitions, superconductivity and other systems with very many particles.

# History
## Beginnings
[[s:Paul Dirac|Paul Dirac]] quantised the electromagnetic field in 1927 and calculated the emission of light by atoms. [@dirac27] [[s:Werner Heisenberg|Werner Heisenberg]] and [[s:Wolfgang Pauli|Wolfgang Pauli]] formulated the general theory of quantised fields in 1929. [@heispauli] It soon became apparent that calculations beyond the first approximation gave infinite results.

## Renormalisation
In 1947 [[s:Willis Lamb|Willis Lamb]] and [[s:Robert Retherford|Robert Retherford]] measured a small difference between two energy levels of hydrogen that should have been equal according to the Dirac equation. [@lamb] The explanation required a consistent treatment of the infinities. [[s:Shin'ichirō Tomonaga|Shin'ichirō Tomonaga]], [@tomonaga] [[s:Julian Schwinger|Julian Schwinger]] [@schwinger48] and [[s:Richard Feynman|Richard Feynman]] [@feyn49] developed it independently. [[s:Freeman Dyson|Freeman Dyson]] showed in 1949 that their methods are equivalent. [@dyson49]

## Gauge theories
[[s:Yang Chen-Ning|Chen Ning Yang]] and [[s:Robert Mills (physicist)|Robert Mills]] generalised electrodynamics in 1954. [@sm.ym] The importance of their theory was recognised when [[s:Gerard 't Hooft|Gerard 't Hooft]] and [[s:Martinus J. G. Veltman|Martinus Veltman]] proved in 1971 and 1972 that it can be renormalised. [@sm.hv] Asymptotic freedom was discovered in 1973. [@sm.gw,sm.pol] [[s:Kenneth G. Wilson|Kenneth Wilson]] gave renormalisation its modern physical interpretation. [@wilson71]

# Why fields are necessary
In relativity energy can be converted into matter. A theory with a fixed number of particles is therefore inadequate. An attempt to confine a particle of mass $m$ to a region smaller than its Compton wavelength
$$\lambda_C=\frac{\hbar}{mc}$$
requires so much energy that new pairs of particles can be created.

A further reason is causality. Events that cannot be connected by a signal must not influence each other. For fields this is expressed by the condition that their operators commute, or for fermions anticommute, at such points. The condition can be satisfied only if an antiparticle with the same mass exists for every particle.

# Free fields
The simplest example is a field $\phi$ without spin. Its dynamics follows from the Lagrangian density (in units with $\hbar=c=1$)
$$\mathcal L=\frac12\partial_\mu\phi\,\partial^\mu\phi-\frac12m^2\phi^2$$
which gives the Klein–Gordon equation $(\partial_\mu\partial^\mu+m^2)\phi=0$. Each mode with wave vector $\mathbf k$ behaves as a harmonic oscillator. Quantisation leads to
$$\phi(x)=\int\frac{d^3k}{(2\pi)^3\,2\omega_k}\left(a_{\mathbf k}\,e^{-ikx}+a_{\mathbf k}^\dagger\,e^{ikx}\right),\qquad\omega_k=\sqrt{\mathbf k^2+m^2}$$
The operator $a_{\mathbf k}^\dagger$ creates a particle with momentum $\mathbf k$, and $a_{\mathbf k}$ destroys one.

| Spin | Field | Examples |
| 0 | Scalar | [[Higgs boson]] |
| ½ | Spinor | Electron, quarks, neutrinos |
| 1 | Vector | Photon, gluons, W and Z bosons |
| 2 | Tensor | Graviton (hypothetical) |

Fields with integer spin must be quantised as bosons and those with half-integer spin as fermions. [@pauli40]

# Interactions
## Perturbation theory
Interactions are described by products of three or more fields in $\mathcal L$. Exact solutions are rarely possible. If the coupling is weak, the probability amplitude is expanded in powers of it.

## Feynman diagrams
Each term of the expansion can be represented by a diagram. [@feyn49] Lines denote propagating particles and vertices denote interactions. Internal lines are called virtual particles. They are elements of the calculation and cannot be observed individually.

{fig:feynman}

In quantum electrodynamics every vertex contributes a factor of the electric charge. Each additional pair of vertices therefore multiplies the amplitude by a quantity of the order of $\alpha\approx1/137$.

## Path integral
In an equivalent formulation all configurations of the field are summed:
$$Z=\int\mathcal D\phi\;e^{iS[\phi]},\qquad S=\int\mathcal L\;d^4x$$
This form is the basis of numerical calculations on a lattice of points in space and time. [@wilson74]

# Symmetries
According to the theorem proved by [[s:Emmy Noether|Emmy Noether]] in 1918, every continuous symmetry implies a conserved quantity. [@noether] Invariance under a change of phase of the electron field, for example, gives the conservation of electric charge.

If the phase may be chosen independently at each point, a further field is needed to compensate for the differences. This is the electromagnetic field. The Lagrangian of quantum electrodynamics is
$$\mathcal L=\bar\psi\left(i\gamma^\mu D_\mu-m\right)\psi-\frac14F_{\mu\nu}F^{\mu\nu},\qquad D_\mu=\partial_\mu+ieA_\mu$$
The weak and strong interactions follow in the same way from larger groups of symmetry. A symmetry can also be hidden because the state of lowest energy does not share it. The [[Higgs boson|Higgs mechanism]] is based on this.

# Renormalisation
Diagrams with closed loops contain integrals over all momenta, which often diverge. The divergences can be absorbed into the masses and charges of the theory. These are then replaced by their measured values, and other predictions become finite.

Measured couplings depend on the energy scale $\mu$:
$$\mu\frac{dg}{d\mu}=\beta(g)$$
In quantum electrodynamics $\beta$ is positive and the effective charge increases at short distances. In the theory of the strong interaction it is negative.

Wilson's view is that a field theory describes phenomena up to a certain energy. The effect of unknown processes at higher energies is contained in a few parameters. Theories that cannot be renormalised in the older sense are then also usable. They are called effective field theories. [@weinqft]

# Experimental tests
- **Magnetic moment of the electron.** Theory and measurement agree to about one part in $10^{12}$. [@fan22]
- **Casimir effect.** Two uncharged conducting plates attract each other because they modify the fluctuations of the field. The force per unit area at a distance $d$ is $\pi^2\hbar c/240d^4$. It was measured accurately in 1997. [@lamoreaux]
- **Particle collisions.** Predictions of the Standard Model have been confirmed for a large number of processes.
- **Lattice calculations.** They reproduce the masses of hadrons. [@bmw]

# Applications outside particle physics
Near a critical point the behaviour of very different materials is described by the same field theory. Theories of superconductivity, of the quantum Hall effect and of other states of matter also use its methods. In curved spacetime it leads to [[Hawking radiation]]. The correspondence discovered by [[s:Juan Maldacena|Juan Maldacena]] relates certain field theories to gravity in a space of higher dimension. [@st.mal]

# Open problems
- **Mathematical foundation.** A rigorous construction of realistic theories in four dimensions does not exist. The case of Yang–Mills theory is one of the Millennium Prize problems.
- **Gravity.** [[General relativity]] can be treated as an effective field theory at low energies, [@donoghue] but not at the Planck scale.
- **Vacuum energy.** Estimates exceed the observed value by many orders of magnitude. [@de.wein89]

# Related
Standard Model; Quantum electrodynamics; Quantum chromodynamics; Feynman diagram; Gauge theory; Renormalization; Special relativity; Quantum mechanics; String theory
