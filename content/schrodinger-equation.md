# Title
Schrödinger equation

# Summary
Fundamental equation of non-relativistic quantum mechanics

# Lead
The **Schrödinger equation** determines how the state of a quantum system changes with time. It occupies the same position in [[Quantum mechanics|quantum mechanics]] as Newton's second law in classical mechanics. [[s:Erwin Schrödinger|Erwin Schrödinger]] published it in 1926. [@qm.schr]

In its general form it reads
$$i\hbar\frac{\partial}{\partial t}|\psi(t)\rangle=\hat H|\psi(t)\rangle$$
where $\hat H$ is the operator of the total energy, called the Hamiltonian, and $|\psi\rangle$ is the state of the system.

The equation explains the discrete energies of atoms, chemical bonds, the properties of solids and the passage of particles through barriers. It applies when velocities are small compared with that of light.

# History
[[s:Louis de Broglie|Louis de Broglie]] had proposed in 1924 that matter has wave properties with a wavelength $\lambda=h/p$. [@debroglie] At a seminar in Zurich [[s:Peter Debye|Peter Debye]] is said to have remarked that waves require a wave equation. Schrödinger first tried a relativistic equation, which gave incorrect details for the hydrogen spectrum. He then returned to the non-relativistic case and obtained the correct energy levels.

His four papers of 1926 contain the equation, its application to several systems and a proof that the theory is equivalent to the matrix mechanics of [[s:Werner Heisenberg|Werner Heisenberg]]. [@qm.schr,schr26] Schrödinger regarded the wave as a real distribution of charge. [[s:Max Born|Max Born]] gave in the same year the statistical interpretation that is now generally used. [@qm.born] Schrödinger shared the 1933 Nobel Prize in Physics with [[s:Paul Dirac|Paul Dirac]].

# The equation
## One particle
For a particle of mass $m$ with potential energy $V(\mathbf r,t)$ the equation is
$$i\hbar\frac{\partial\psi}{\partial t}=-\frac{\hbar^2}{2m}\nabla^2\psi+V\psi$$
The quantity $|\psi(\mathbf r,t)|^2$ is the probability density of finding the particle at $\mathbf r$.

## Motivation
The equation cannot be derived from classical physics, but it can be made plausible. A plane wave $\psi=e^{i(kx-\omega t)}$ with $E=\hbar\omega$ and $p=\hbar k$ satisfies
$$i\hbar\frac{\partial\psi}{\partial t}=E\psi,\qquad-i\hbar\frac{\partial\psi}{\partial x}=p\psi$$
Replacing energy and momentum by these operators in $E=p^2/2m+V$ gives the equation. It is of first order in time, so the state at one moment determines all later states.

## Stationary states
If $V$ does not depend on time, there are solutions of the form $\psi(\mathbf r,t)=\varphi(\mathbf r)\,e^{-iEt/\hbar}$ with
$$-\frac{\hbar^2}{2m}\nabla^2\varphi+V\varphi=E\varphi$$
All probabilities are then constant in time. The requirement that $\varphi$ can be normalised permits only certain values of $E$ for bound particles. The quantisation of energy thus follows from the equation.

# Properties
- **Linearity.** The sum of two solutions is a solution. Superposition and interference are consequences.
- **Conservation of probability.** With the current $\mathbf j=\frac{\hbar}{m}\operatorname{Im}(\psi^*\nabla\psi)$ one obtains $\partial|\psi|^2/\partial t+\nabla\cdot\mathbf j=0$.
- **Unitarity.** For constant $\hat H$ the solution is $|\psi(t)\rangle=e^{-i\hat Ht/\hbar}|\psi(0)\rangle$.
- **Classical limit.** Mean values obey $m\,\frac{d^2}{dt^2}\langle x\rangle=-\left\langle\frac{\partial V}{\partial x}\right\rangle$. [[s:Paul Ehrenfest|Paul Ehrenfest]] proved this in 1927. [@ehrenfest]

# Exactly solvable examples
## Particle in a box
Between impenetrable walls at a distance $L$ the solutions are
$$\varphi_n(x)=\sqrt{\frac2L}\sin\frac{n\pi x}{L},\qquad E_n=\frac{n^2h^2}{8mL^2},\quad n=1,2,3,\dots$$
For an electron and $L=1$ nm the lowest energy is 0.38 eV. The model describes semiconductor quantum wells approximately.

{fig:box-states}

## Harmonic oscillator
For $V=\frac12m\omega^2x^2$ the energies are equally spaced:
$$E_n=\hbar\omega\left(n+\frac12\right),\qquad n=0,1,2,\dots$$
The result applies to vibrations of molecules and crystals.

## Hydrogen atom
For the Coulomb potential $V=-e^2/4\pi\varepsilon_0r$ the energies are
$$E_n=-\frac{m_ee^4}{2(4\pi\varepsilon_0)^2\hbar^2n^2}=-\frac{13.6\ \text{eV}}{n^2}$$
The wave functions have the form $R_{n\ell}(r)\,Y_{\ell m}(\theta,\phi)$. To each energy belong $n^2$ different states, without counting spin.

{img:orbitals}

## Tunnelling
A particle with energy $E$ can penetrate a barrier of height $V_0>E$ and width $d$. For a wide barrier the probability is approximately
$$T\approx e^{-2\kappa d},\qquad\kappa=\frac{\sqrt{2m(V_0-E)}}{\hbar}$$
For an electron and an energy difference of 1 eV it falls by a factor of about 2.8 for each additional 0.1 nm. [[s:George Gamow|George Gamow]] explained radioactive alpha decay in this way in 1928. [@gamow] The scanning tunnelling microscope uses the effect to image single atoms. [@stm]

# Several particles
For $N$ particles the wave function depends on $3N$ coordinates. Exact solutions exist only in exceptional cases, and the numerical effort increases exponentially with $N$. Approximations are therefore essential.

- **Separation of nuclei and electrons.** Because nuclei are heavy, electrons can be treated as moving around fixed nuclei. [@bornopp]
- **Density functional theory.** The energy of the ground state is calculated from the electron density alone. [@kohnsham] The method is the most widely used in chemistry and materials science.
- **Perturbation and variational methods.** They start from a simpler solvable problem or from a trial function.

# Path integral
[[s:Richard Feynman|Richard Feynman]] showed in 1948 that the theory can be expressed without a differential equation. [@feyn48] The amplitude for motion from one point to another is the sum over all paths, each with the phase
$$e^{iS/\hbar}$$
where $S$ is the classical action. For macroscopic objects only paths near the classical one contribute.

# Limits of validity
The equation does not include spin, which is added in the Pauli equation. It is not compatible with [[Special relativity|special relativity]]. For fast electrons it is replaced by the Dirac equation, [@qm.dirac] and the creation and destruction of particles requires [[Quantum field theory|quantum field theory]]. The general form with a Hamiltonian remains valid there as well.

The equation describes a continuous and deterministic development. How definite results of measurement arise from it is the subject of the interpretation of quantum mechanics.

# Related
Wave function; Quantum mechanics; Hamiltonian (quantum mechanics); Quantum tunnelling; Hydrogen atom; Dirac equation; Path integral formulation; Uncertainty principle; Quantum harmonic oscillator
