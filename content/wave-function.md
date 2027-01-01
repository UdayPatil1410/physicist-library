# Title
Wave function

# Summary
Mathematical description of the state of a quantum system

# Lead
The **wave function** is the mathematical quantity that describes the state of a system in [[Quantum mechanics|quantum mechanics]]. It is usually denoted by $\psi$ and has complex values. From it the probabilities of all possible results of measurement can be calculated.

For a single particle the square of the absolute value, $|\psi(\mathbf r,t)|^2$, is the probability per unit volume of finding the particle at the point $\mathbf r$ at the time $t$. This rule was formulated by [[s:Max Born|Max Born]] in 1926. [@qm.born] The change of the wave function with time is governed by the [[Schrödinger equation]].

The practical use of the wave function is undisputed. Whether it describes a real object or only the knowledge that can be had of one has been discussed since the beginning of quantum mechanics.

# History
[[s:Louis de Broglie|Louis de Broglie]] associated a wave with every particle in 1924. [@debroglie] [[s:Erwin Schrödinger|Erwin Schrödinger]] gave the corresponding equation in 1926 and understood $\psi$ at first as a distribution of electric charge. [@qm.schr] This view met with difficulties, because the wave of a free particle spreads without limit and because for several particles it is not defined in ordinary space.

Born studied the scattering of particles and concluded that the wave determines only probabilities. He stated in a footnote added in proof that the probability is given by the square. [@qm.born] He received the Nobel Prize in Physics for this work in 1954. [[s:John von Neumann|John von Neumann]] gave the theory its rigorous form in terms of Hilbert spaces in 1932.

# Definition and interpretation
## Normalisation
The particle must be found somewhere, hence
$$\int|\psi(\mathbf r,t)|^2\,d^3r=1$$
The probability of finding it in a region $V$ is the integral over $V$. In one dimension $\psi$ has the unit m$^{-1/2}$.

## Phase
Multiplication by a constant factor $e^{i\alpha}$ does not change any prediction. Differences of phase between parts of the wave function are observable. For a superposition
$$\psi=\psi_1+\psi_2,\qquad|\psi|^2=|\psi_1|^2+|\psi_2|^2+2\operatorname{Re}(\psi_1^*\psi_2)$$
the last term describes interference. In experiments with single electrons the interference pattern builds up from individual points of impact. [@tonomura]

{img:double-slit}

A magnetic field can change the phase even if it is zero everywhere on the path of the particle. [[s:Yakir Aharonov|Yakir Aharonov]] and [[s:David Bohm|David Bohm]] predicted this effect in 1959, [@ahabohm] and it has been confirmed.

## Mean values
For an observable represented by the operator $\hat A$ the mean of many measurements is
$$\langle\hat A\rangle=\int\psi^*\hat A\,\psi\;d^3r$$
Examples are $\hat x=x$ for position and $\hat p=-i\hbar\,\partial/\partial x$ for momentum.

# Representations
The wave function in position space is one of several equivalent descriptions of an abstract state $|\psi\rangle$:
$$\psi(x)=\langle x|\psi\rangle,\qquad\varphi(p)=\langle p|\psi\rangle=\frac{1}{\sqrt{2\pi\hbar}}\int\psi(x)\,e^{-ipx/\hbar}\,dx$$
Here $|\varphi(p)|^2$ is the probability density for the momentum. The relation between the two functions leads to the [[Uncertainty principle|uncertainty principle]].

For a system with discrete states the wave function is a list of complex numbers. The spin state of an electron, for example, is
$$|\chi\rangle=\alpha|\uparrow\rangle+\beta|\downarrow\rangle,\qquad|\alpha|^2+|\beta|^2=1$$

# Example: spreading of a wave packet
A free particle with a Gaussian wave function of initial width $\sigma_0$ has at the time $t$ the width
$$\sigma(t)=\sigma_0\sqrt{1+\left(\frac{\hbar t}{2m\sigma_0^2}\right)^2}$$
An electron localised within $10^{-10}$ m spreads to about 600 km within one second if it is not disturbed. For a dust grain the effect is negligible.

{fig:spreading}

# Wave functions of atoms
In the hydrogen atom the wave function of the ground state is
$$\psi_{100}(r)=\frac{1}{\sqrt{\pi a_0^3}}\,e^{-r/a_0},\qquad a_0=0.529\times10^{-10}\ \text{m}$$
The most probable distance of the electron from the nucleus is $a_0$, and the mean distance is $\frac32a_0$. States of higher energy have surfaces on which the wave function vanishes. In 2013 such a nodal structure was made visible by magnifying the emission of electrons from hydrogen atoms in an electric field. [@stodolna]

{img:orbitals}

# Several particles
The wave function of two particles depends on both positions, $\psi(\mathbf r_1,\mathbf r_2)$. If it cannot be written as a product of two functions, the particles are [[Quantum entanglement|entangled]].

## Identical particles
On exchange of two identical particles the wave function either remains the same or changes its sign:
$$\psi(\mathbf r_2,\mathbf r_1)=\pm\psi(\mathbf r_1,\mathbf r_2)$$
The positive sign applies to bosons and the negative sign to fermions. [[s:Wolfgang Pauli|Wolfgang Pauli]] showed in 1940 that particles with integer spin are bosons and those with half-integer spin fermions. [@pauli40] For fermions $\psi$ vanishes if both are in the same state, which is the Pauli principle. The wave function of $N$ independent electrons can be written as a determinant. [@slater]

## Collective states
Wave functions of very many particles describe superconductivity, superfluidity and the quantum Hall effect. [[s:Robert B. Laughlin|Robert Laughlin]] found in 1983 an explicit function that explains fractional charges in a two-dimensional electron system. [@laughlin]

# Measurement
If a measurement gives a certain result, further calculations use a wave function corresponding to this result. This change is called reduction or collapse. It is discontinuous and is not contained in the Schrödinger equation. The relation between the two kinds of change is known as the measurement problem.

Interaction with the surroundings removes the interference between macroscopically different states within a very short time. This decoherence explains why superpositions are not observed in everyday life. [@qm.zurek] It does not by itself explain why one definite result occurs.

# Meaning of the wave function
| Interpretation | Status of the wave function |
| Copenhagen | Instrument for calculating probabilities |
| Many worlds [@qm.everett] | Complete description of reality, never collapses |
| Pilot wave [@qm.bohm] | Real field that guides particles with definite positions |
| Spontaneous collapse [@grw] | Real, with random collapses as an additional physical process |
| Epistemic views | Expression of knowledge or expectation |

Matthew Pusey, Jonathan Barrett and Terry Rudolph proved in 2012 that, under certain assumptions, the wave function cannot be merely incomplete information about an underlying physical state. [@pbr] The assumptions, among them the independence of separately prepared systems, can be questioned.

# Experimental determination
A single measurement does not reveal the wave function of an unknown state, and an unknown state cannot be copied. [@noclone] From many identically prepared systems it can be reconstructed by measuring different quantities. In 2011 the wave function of single [[Photon|photons]] was determined by a method based on very weak measurements. [@lundeen]

Born's rule implies that interference occurs only between pairs of paths. An experiment with three slits confirmed this in 2010 with an accuracy of about one per cent. [@sinha]

# Open problems
- **Measurement problem.** No generally accepted explanation exists.
- **Limits of superposition.** Experiments with increasingly large molecules test whether quantum mechanics remains valid for heavy objects. [@qm.fein]
- **Cosmology.** It is unclear how a wave function of the whole universe, which has no external observer, should be interpreted.

# Related
Schrödinger equation; Quantum mechanics; Quantum superposition; Uncertainty principle; Quantum entanglement; Born rule; Hilbert space; Measurement problem; Double-slit experiment
