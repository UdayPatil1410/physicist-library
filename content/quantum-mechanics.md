# Summary
Fundamental theory of matter and radiation at atomic and subatomic scales

# Lead
**Quantum mechanics** is the theory that describes the behaviour of matter and radiation at the scale of atoms and below. It replaces the definite trajectories of classical mechanics by a state from which the probabilities of measurement results are calculated. Energy and other quantities can be restricted to discrete values, particles show interference like waves, and certain pairs of quantities cannot both be sharply defined.

The theory was developed between 1900 and 1927 to explain the spectrum of thermal radiation, the photoelectric effect and the structure of atoms. It is the basis of chemistry, solid-state physics, nuclear physics and particle physics, and of technologies such as the transistor, the [[Laser|laser]] and magnetic resonance imaging.

No experiment has been found to contradict quantum mechanics. Its interpretation, in particular the meaning of measurement, remains a subject of debate.

# History
## Old quantum theory
In 1900 [[s:Max Planck|Max Planck]] derived the correct spectrum of thermal radiation by assuming that energy is exchanged in amounts proportional to the frequency $\nu$, [@planck]
$$E=h\nu,\qquad h=6.62607015\times10^{-34}\ \text{J s}$$
[[s:Albert Einstein|Albert Einstein]] concluded in 1905 that light itself consists of such quanta and used this to explain the photoelectric effect. [@ein05] [[s:Niels Bohr|Niels Bohr]] applied the quantum to the atom in 1913 and obtained the energy levels of hydrogen. [@bohr] In 1924 [[s:Satyendra Nath Bose|Satyendra Nath Bose]] derived Planck's law by treating light quanta as indistinguishable particles, [@bose] which founded quantum statistics. In the same year [[s:Louis de Broglie|Louis de Broglie]] proposed that every particle with momentum $p$ has a wavelength
$$\lambda=\frac{h}{p}$$
This was confirmed in 1927 by the diffraction of electrons in crystals. [@dg]

## Modern theory
[[s:Werner Heisenberg|Werner Heisenberg]] formulated the first complete version of the theory in 1925, [@heis25] and [[s:Max Born|Max Born]] and [[s:Pascual Jordan|Pascual Jordan]] expressed it in terms of matrices. [@bj] In 1926 [[s:Erwin Schrödinger|Erwin Schrödinger]] published his wave equation [@schr] and showed that the two formulations are equivalent. Born introduced the interpretation of the wave function in terms of probability, [@born] and Heisenberg stated the uncertainty principle in 1927. [@heis27] [[s:Paul Dirac|Paul Dirac]] combined quantum mechanics with special relativity for the electron in 1928, [@dirac] a step that led to the prediction of antimatter. [[s:John von Neumann|John von Neumann]] gave the theory a rigorous mathematical form in 1932.

{img:solvay}

# Mathematical formulation
## Postulates
1. The state of an isolated system is represented by a unit vector $|\psi\rangle$ in a complex Hilbert space.
2. Each observable quantity corresponds to a self-adjoint operator $\hat A$. The possible results of a measurement are its eigenvalues.
3. If the system is in the state $|\psi\rangle$, the result $a_n$ with normalised eigenvector $|a_n\rangle$ is found with probability
$$P(a_n)=\left|\langle a_n|\psi\rangle\right|^2$$
4. Immediately after an ideal measurement with result $a_n$ the state is $|a_n\rangle$.
5. Between measurements the state evolves according to the Schrödinger equation.

The states of a composite system belong to the tensor product of the spaces of its parts.

## Schrödinger equation
The evolution of the state is determined by the Hamiltonian operator $\hat H$, which represents the energy:
$$i\hbar\frac{\partial}{\partial t}|\psi(t)\rangle=\hat H|\psi(t)\rangle$$
with $\hbar=h/2\pi$. For one particle of mass $m$ in a potential $V$, the wave function $\psi(\mathbf r,t)$ obeys
$$i\hbar\frac{\partial\psi}{\partial t}=-\frac{\hbar^2}{2m}\nabla^2\psi+V(\mathbf r,t)\,\psi$$
and $|\psi(\mathbf r,t)|^2$ is the probability density for finding the particle at $\mathbf r$. States of definite energy $E$ satisfy the time-independent equation $\hat H\psi=E\psi$.

The equation is linear. If two states are possible, every combination of them is also possible. This is the superposition principle, and it is the origin of interference.

## Uncertainty relations
Position and momentum operators satisfy the commutation relation
$$[\hat x,\hat p]=i\hbar$$
For any two observables the standard deviations in a given state are limited by [@rob]
$$\sigma_A\sigma_B\ge\frac12\left|\langle[\hat A,\hat B]\rangle\right|,\qquad\text{in particular}\qquad\sigma_x\sigma_p\ge\frac{\hbar}{2}$$
The relation expresses a property of quantum states. It is not caused by imperfections of measuring instruments.

# Elementary systems
## Particle in a box
A particle confined to an interval of length $L$ has the energies
$$E_n=\frac{n^2\pi^2\hbar^2}{2mL^2},\qquad n=1,2,3,\dots$$
The lowest energy is not zero. Confinement necessarily implies motion.

## Harmonic oscillator
For the potential $V=\frac12m\omega^2x^2$ the levels are equally spaced:
$$E_n=\hbar\omega\left(n+\tfrac12\right),\qquad n=0,1,2,\dots$$
The result describes vibrations of molecules and crystals, and it is the starting point of [[Quantum field theory|quantum field theory]].

## Hydrogen atom
For an electron in the electric field of a proton the bound states have energies
$$E_n=-\frac{m_ee^4}{2(4\pi\varepsilon_0)^2\hbar^2}\,\frac{1}{n^2}\approx-\frac{13.6\ \text{eV}}{n^2}$$
Transitions between these levels produce the observed spectral lines. The corresponding wave functions, or orbitals, explain the structure of the periodic table when combined with spin and the exclusion principle.

{img:orbitals}

## Tunnelling
A particle with energy $E$ can pass through a barrier of height $V_0>E$ and width $d$. For a thick barrier the probability is approximately
$$T\sim e^{-2\kappa d},\qquad\kappa=\frac{\sqrt{2m(V_0-E)}}{\hbar}$$
Tunnelling explains alpha decay and makes fusion in the Sun possible. It is used in the scanning tunnelling microscope.

# Characteristic phenomena
## Wave–particle duality
In a double-slit experiment particles are detected one at a time at definite points, yet the accumulated pattern shows interference. The pattern disappears if the path of each particle is determined. Interference has been observed for molecules of up to 2,000 atoms with masses above 25,000 atomic units. [@fein]

{img:double-slit}

## Spin and identical particles
Particles possess an intrinsic angular momentum, or spin, without a classical equivalent. Particles of the same kind are fundamentally indistinguishable. The state of identical particles with integer spin (bosons) is unchanged when two are exchanged, and that of particles with half-integer spin (fermions) changes sign. Two fermions therefore cannot occupy the same state, which is the [[Pauli exclusion principle]].

## Entanglement
The state of two systems cannot always be written as a product of individual states. An example for two spins is
$$|\Psi\rangle=\frac{1}{\sqrt2}\left(|{\uparrow\downarrow}\rangle-|{\downarrow\uparrow}\rangle\right)$$
Neither spin has a definite value of its own, but measurements along the same direction always give opposite results. Einstein, [[s:Boris Podolsky|Boris Podolsky]] and [[s:Nathan Rosen|Nathan Rosen]] argued in 1935 that this shows the theory to be incomplete. [@epr]

In 1964 [[s:John Stewart Bell|John Bell]] proved that every theory in which results are determined by local properties must satisfy an inequality that quantum mechanics violates. [@bell] In the form used in most experiments,
$$|S|\le2\quad\text{for local theories},\qquad|S|\le2\sqrt2\quad\text{in quantum mechanics}$$
Experiments by [[s:Alain Aspect|Alain Aspect]] and others confirmed the quantum prediction, [@aspect] and in 2015 the main remaining experimental loopholes were closed. [@hensen] The correlations cannot be used to transmit messages. Aspect, [[s:John Clauser|John Clauser]] and [[s:Anton Zeilinger|Anton Zeilinger]] received the 2022 Nobel Prize in Physics.

# Relation to classical physics
Classical mechanics is recovered approximately when the quantities of action involved are large compared with $\hbar$. Ehrenfest's theorem shows that average values obey equations of classical form:
$$m\frac{d^2\langle\hat{\mathbf r}\rangle}{dt^2}=-\langle\nabla V\rangle$$
Superpositions of macroscopically different states are not observed because interaction with the environment destroys interference between them extremely quickly. This process is called decoherence. [@zurek]

# Interpretations
The mathematical formalism is not disputed, but its relation to physical reality is. The postulates contain two kinds of change, continuous evolution and sudden change on measurement, without defining what constitutes a measurement. This is the measurement problem. [@sep]

- **Copenhagen interpretation.** Associated with Bohr and Heisenberg. The state serves to predict the results of experiments described in classical terms.
- **Many-worlds interpretation.** Proposed by [[s:Hugh Everett III|Hugh Everett]] in 1957. [@everett] The state never collapses, and all results occur in different branches.
- **Pilot-wave theory.** Developed by [[s:David Bohm|David Bohm]] in 1952 from an idea of de Broglie. [@bohm] Particles have definite positions guided by the wave function.
- **Objective collapse theories.** The Schrödinger equation is modified so that superpositions of large objects end spontaneously. These theories make different predictions and can be tested.

# Extensions and applications
Quantum mechanics combined with special relativity leads to quantum field theory and to the [[Standard Model]]. In condensed matter it explains the difference between metals, semiconductors and insulators, as well as [[Superconductivity|superconductivity]]. [[Quantum computing|Quantum computing]] and [[Quantum cryptography|quantum cryptography]] use superposition and entanglement directly.

# Open problems
- **Measurement.** There is no agreement on how definite results arise.
- **Gravitation.** A consistent quantum theory of gravity confirmed by experiment does not exist.
- **Limits of superposition.** It is not known whether quantum mechanics remains exactly valid for arbitrarily large systems.

# References
planck | M. Planck, "Ueber das Gesetz der Energieverteilung im Normalspectrum", Annalen der Physik 309, 553 (1901) | https://doi.org/10.1002/andp.19013090310
ein05 | A. Einstein, "Über einen die Erzeugung und Verwandlung des Lichtes betreffenden heuristischen Gesichtspunkt", Annalen der Physik 322, 132 (1905) | https://doi.org/10.1002/andp.19053220607
bohr | N. Bohr, "On the constitution of atoms and molecules", Philosophical Magazine 26, 1 (1913) | https://doi.org/10.1080/14786441308634955
bose | S. N. Bose, "Plancks Gesetz und Lichtquantenhypothese", Zeitschrift für Physik 26, 178 (1924) | https://doi.org/10.1007/BF01327326
dg | C. Davisson, L. H. Germer, "Diffraction of electrons by a crystal of nickel", Physical Review 30, 705 (1927) | https://doi.org/10.1103/PhysRev.30.705
heis25 | W. Heisenberg, "Über quantentheoretische Umdeutung kinematischer und mechanischer Beziehungen", Zeitschrift für Physik 33, 879 (1925) | https://doi.org/10.1007/BF01328377
bj | M. Born, P. Jordan, "Zur Quantenmechanik", Zeitschrift für Physik 34, 858 (1925) | https://doi.org/10.1007/BF01328531
schr | E. Schrödinger, "Quantisierung als Eigenwertproblem", Annalen der Physik 384, 361 (1926) | https://doi.org/10.1002/andp.19263840404
born | M. Born, "Zur Quantenmechanik der Stoßvorgänge", Zeitschrift für Physik 37, 863 (1926) | https://doi.org/10.1007/BF01397477
heis27 | W. Heisenberg, "Über den anschaulichen Inhalt der quantentheoretischen Kinematik und Mechanik", Zeitschrift für Physik 43, 172 (1927) | https://doi.org/10.1007/BF01397280
dirac | P. A. M. Dirac, "The quantum theory of the electron", Proceedings of the Royal Society A 117, 610 (1928) | https://doi.org/10.1098/rspa.1928.0023
rob | H. P. Robertson, "The uncertainty principle", Physical Review 34, 163 (1929) | https://doi.org/10.1103/PhysRev.34.163
fein | Y. Y. Fein and others, "Quantum superposition of molecules beyond 25 kDa", Nature Physics 15, 1242 (2019) | https://doi.org/10.1038/s41567-019-0663-9
epr | A. Einstein, B. Podolsky, N. Rosen, "Can quantum-mechanical description of physical reality be considered complete?", Physical Review 47, 777 (1935) | https://doi.org/10.1103/PhysRev.47.777
bell | J. S. Bell, "On the Einstein Podolsky Rosen paradox", Physics Physique Fizika 1, 195 (1964) | https://doi.org/10.1103/PhysicsPhysiqueFizika.1.195
aspect | A. Aspect, J. Dalibard, G. Roger, "Experimental test of Bell's inequalities using time-varying analyzers", Physical Review Letters 49, 1804 (1982) | https://doi.org/10.1103/PhysRevLett.49.1804
hensen | B. Hensen and others, "Loophole-free Bell inequality violation using electron spins separated by 1.3 kilometres", Nature 526, 682 (2015) | https://arxiv.org/abs/1508.05949
zurek | W. H. Zurek, "Decoherence, einselection, and the quantum origins of the classical", Reviews of Modern Physics 75, 715 (2003) | https://arxiv.org/abs/quant-ph/0105127
sep | J. Ismael, "Quantum mechanics", Stanford Encyclopedia of Philosophy | https://plato.stanford.edu/entries/qm/
everett | H. Everett, "'Relative state' formulation of quantum mechanics", Reviews of Modern Physics 29, 454 (1957) | https://doi.org/10.1103/RevModPhys.29.454
bohm | D. Bohm, "A suggested interpretation of the quantum theory in terms of 'hidden' variables. I", Physical Review 85, 166 (1952) | https://doi.org/10.1103/PhysRev.85.166

# Related
Schrödinger equation; Wave function; Uncertainty principle; Quantum entanglement; Quantum superposition; Quantum tunnelling; Pauli exclusion principle; Quantum field theory; Quantum computing; Atomic orbital; Photon
