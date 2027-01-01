# Title
Uncertainty principle

# Summary
Fundamental limit on the simultaneous definition of certain pairs of quantities in quantum mechanics

# Lead
The **uncertainty principle** states that certain pairs of physical quantities, such as the position and the momentum of a particle, cannot both have sharply defined values. The more narrowly one is determined, the wider is the spread of the other. It was formulated by [[s:Werner Heisenberg|Werner Heisenberg]] in 1927. [@qm.heis27]

For the standard deviations of position and momentum the principle takes the exact form
$$\sigma_x\,\sigma_p\ge\frac\hbar2$$
where $\hbar=1.0546\times10^{-34}$ J s is the reduced Planck constant.

The limit is a property of quantum states and follows from the mathematical structure of [[Quantum mechanics|quantum mechanics]]. It does not result from imperfect instruments. It explains, among other things, why atoms are stable and why a particle confined to a small region cannot be at rest.

# History
Heisenberg had formulated quantum mechanics in 1925 without reference to electron orbits. In 1927, working in Copenhagen, he asked which statements about the path of an electron are still permitted. He considered a microscope using light of short wavelength and argued that a more accurate determination of position necessarily transfers a larger uncontrolled momentum to the electron. He estimated the product of the two inaccuracies as about $h$. [@qm.heis27]

[[s:Earle Hesse Kennard|Earle Kennard]] proved the inequality for standard deviations in the same year. [@kennard] [[s:Howard P. Robertson|Howard Robertson]] extended it to arbitrary pairs of observables in 1929, [@qm.rob] and [[s:Erwin Schrödinger|Erwin Schrödinger]] strengthened it in 1930. [[s:Niels Bohr|Niels Bohr]] regarded the relation as an expression of complementarity: the arrangements needed to define position and momentum exclude each other.

{img:solvay}

# Mathematical formulation
## Position and momentum
The wave function in position space $\psi(x)$ and that in momentum space $\varphi(p)$ are Fourier transforms of each other:
$$\varphi(p)=\frac{1}{\sqrt{2\pi\hbar}}\int\psi(x)\,e^{-ipx/\hbar}\,dx$$
A narrow function has a broad Fourier transform. The same relation is known in acoustics: a very short sound has no definite pitch. Quantum mechanics adds the connection $p=\hbar k$ between momentum and wave number.

{fig:packets}

## General relation
For observables represented by operators $\hat A$ and $\hat B$, the standard deviation in a state is $\sigma_A=\sqrt{\langle\hat A^2\rangle-\langle\hat A\rangle^2}$. Then
$$\sigma_A\,\sigma_B\ge\frac12\left|\langle[\hat A,\hat B]\rangle\right|$$
With $[\hat x,\hat p]=i\hbar$ the relation for position and momentum follows.

## Proof
Define $|f\rangle=(\hat A-\langle\hat A\rangle)|\psi\rangle$ and $|g\rangle=(\hat B-\langle\hat B\rangle)|\psi\rangle$, so that $\sigma_A^2=\langle f|f\rangle$ and $\sigma_B^2=\langle g|g\rangle$. The Cauchy–Schwarz inequality gives
$$\sigma_A^2\sigma_B^2\ge|\langle f|g\rangle|^2\ge\left(\frac{\langle f|g\rangle-\langle g|f\rangle}{2i}\right)^2=\left(\frac{1}{2i}\langle[\hat A,\hat B]\rangle\right)^2$$
The second step uses the fact that the square of the modulus of a complex number is at least the square of its imaginary part.

## States of minimum uncertainty
Equality for position and momentum is reached only by Gaussian wave functions,
$$\psi(x)=\left(\frac{1}{2\pi\sigma^2}\right)^{1/4}e^{-x^2/4\sigma^2}\,e^{ip_0x/\hbar}$$
The ground state of the harmonic oscillator is of this type.

# Other pairs of quantities
| Quantities | Relation |
| Position and momentum along the same axis | $\sigma_x\sigma_p\ge\hbar/2$ |
| Position and momentum along different axes | No restriction |
| Two components of angular momentum | $\sigma_{L_x}\sigma_{L_y}\ge\frac\hbar2\lvert\langle L_z\rangle\rvert$ |
| Number and phase of light quanta | Approximately $\Delta N\,\Delta\varphi\ge\frac12$ |

## Energy and time
The relation
$$\Delta E\,\Delta t\ge\frac\hbar2$$
has a different meaning, because time in quantum mechanics is a parameter and not an observable. According to [[s:Leonid Mandelstam|Leonid Mandelstam]] and [[s:Igor Tamm|Igor Tamm]], $\Delta t$ is the time in which the average of some observable changes by one standard deviation. A state that changes rapidly cannot have a sharply defined energy.

An unstable state with mean lifetime $\tau$ has an energy width
$$\Gamma=\frac\hbar\tau$$
This determines the natural width of spectral lines and is used to infer the lifetimes of short-lived particles.

# Consequences
## Stability of atoms
An electron confined to a distance $r$ from the nucleus has a momentum of at least about $\hbar/r$. Its energy in the hydrogen atom is therefore approximately
$$E(r)\approx\frac{\hbar^2}{2m_er^2}-\frac{e^2}{4\pi\varepsilon_0r}$$
The minimum lies at the Bohr radius $r=4\pi\varepsilon_0\hbar^2/m_ee^2\approx0.53\times10^{-10}$ m with $E=-13.6$ eV. The electron cannot fall into the nucleus, because confinement would increase its kinetic energy.

## Zero-point energy
A harmonic oscillator of frequency $\omega$ has a lowest energy of $\frac12\hbar\omega$. For this reason helium remains liquid at normal pressure even at the lowest temperatures.

## Orders of magnitude
| System | Uncertainty in position | Minimum uncertainty in velocity |
| Electron in an atom | $10^{-10}$ m | $6\times10^5$ m/s |
| Dust grain, $10^{-9}$ kg | $10^{-6}$ m | $5\times10^{-20}$ m/s |
| Ball, 0.1 kg | $10^{-6}$ m | $5\times10^{-28}$ m/s |

For everyday objects the limit is without practical importance.

# Measurement and disturbance
Heisenberg's argument with the microscope concerns the error of a measurement and the disturbance it causes. This is different from the inequality for standard deviations, which refers to separate measurements on many identically prepared systems.

In 2003 Masanao Ozawa showed that, with a particular definition of error $\varepsilon$ and disturbance $\eta$, the simple product can be smaller than $\hbar/2$. [@ozawa] The generally valid relation is
$$\varepsilon_x\eta_p+\varepsilon_x\sigma_p+\sigma_x\eta_p\ge\frac\hbar2$$
Experiments with neutrons confirmed it in 2012. [@erhart] With other definitions, based on the overall performance of an instrument, a relation of Heisenberg's original form can be proved. [@busch] The two results do not contradict each other, because they refer to different quantities. The preparation relation $\sigma_x\sigma_p\ge\hbar/2$ is not affected.

# Entropic relations
Standard deviations are not always a suitable measure of spread. Relations in terms of entropy avoid this difficulty. For two observables with discrete results and eigenvectors $|a_i\rangle$ and $|b_j\rangle$, [@entropic]
$$H(A)+H(B)\ge-2\log_2\max_{i,j}|\langle a_i|b_j\rangle|$$
where $H$ is the Shannon entropy of the results. The bound does not depend on the state. Relations of this kind are used in proofs of the security of [[Quantum cryptography|quantum cryptography]].

# Technical significance
The uncertainty principle limits the sensitivity of precise measurements. In the LIGO detectors quantum fluctuations of the number of photons and of their phase cause noise. By means of squeezed light the uncertainty is reduced in the relevant quantity and increased in the other. In LIGO this has lowered the noise by a factor of up to 1.9 and raised the expected number of detections by up to 65 per cent. [@squeeze] The principle is respected in this process.

# Common misunderstandings
- The principle does not state that everything is uncertain. Single quantities can be determined with arbitrary accuracy.
- It is not merely an effect of disturbance by observation. It applies to the state itself, even without measurement.
- It does not imply that energy conservation can be violated for short times. In exact calculations energy is conserved.

# Related
Quantum mechanics; Wave function; Wave–particle duality; Quantum superposition; Quantum entanglement; Quantum harmonic oscillator; Zero-point energy; Fourier transform; Planck constant
