# Title
Quantum entanglement

# Summary
Property of composite quantum systems whose parts have no independent states

# Lead
**Quantum entanglement** is a property of quantum systems consisting of two or more parts. The system as a whole is in a definite state, but the parts taken separately are not. Measurements on the parts show correlations that remain however far apart they are and that cannot be explained by properties fixed in advance.

[[s:Erwin Schrödinger|Erwin Schrödinger]] introduced the term in 1935 and called entanglement the characteristic trait of [[Quantum mechanics|quantum mechanics]]. [@schr35] In the same year [[s:Albert Einstein|Albert Einstein]], [[s:Boris Podolsky|Boris Podolsky]] and [[s:Nathan Rosen|Nathan Rosen]] used such states to argue that the theory is incomplete. [@qm.epr] [[s:John Stewart Bell|John Bell]] showed in 1964 that the question can be decided by experiment, [@qm.bell] and experiments have confirmed quantum mechanics.

Entanglement does not permit communication faster than light. It is a resource for [[Quantum computing|quantum computing]], [[Quantum cryptography|quantum cryptography]] and precise measurement.

# Definition
## Pure states
Let two systems $A$ and $B$ have the state spaces $\mathcal H_A$ and $\mathcal H_B$. The states of the combined system belong to $\mathcal H_A\otimes\mathcal H_B$. A state is separable if it can be written as a product,
$$|\psi\rangle=|a\rangle\otimes|b\rangle$$
Every other pure state is entangled. For two systems with two states each, the Bell states are maximally entangled:
$$|\Phi^\pm\rangle=\frac{1}{\sqrt2}\left(|00\rangle\pm|11\rangle\right),\qquad|\Psi^\pm\rangle=\frac{1}{\sqrt2}\left(|01\rangle\pm|10\rangle\right)$$

## Mixed states
A system about which only statistical knowledge is available is described by a density matrix $\rho$. It is separable if it is a mixture of product states,
$$\rho=\sum_ip_i\,\rho_i^A\otimes\rho_i^B$$
and entangled otherwise. Deciding whether a given $\rho$ is separable is in general a difficult mathematical problem. [@horodecki]

## Measure of entanglement
The state of one part is obtained by averaging over the other, $\rho_A=\operatorname{Tr}_B\rho$. For a pure state of the whole the entanglement is measured by the von Neumann entropy
$$S_A=-\operatorname{Tr}\left(\rho_A\log_2\rho_A\right)$$
It is zero for a product state and equal to 1 for a Bell state. In the latter case each part is completely random although the whole is completely determined.

# Correlations
In the state $|\Psi^-\rangle$ of two particles with spin ½, measurements of both spins along the same direction always give opposite results, whichever direction is chosen. For directions enclosing an angle $\vartheta$ the average product of the results, each counted as $\pm1$, is
$$E(\vartheta)=-\cos\vartheta$$
The results at each place are random. The correlation appears only when the two lists of results are compared.

{fig:bell}

# The argument of Einstein, Podolsky and Rosen
If the result of a measurement on a distant particle can be predicted with certainty and without disturbing it, the three authors argued, the corresponding property must be real. By choosing what to measure on the first particle, one can predict either the position or the momentum of the second. Both should therefore be real, whereas quantum mechanics does not assign definite values to both. They concluded that the theory is incomplete. [@qm.epr]

[[s:Niels Bohr|Niels Bohr]] replied that the possible predictions depend on the entire experimental arrangement and that the properties may not be combined. For three decades the discussion was considered philosophical.

# Bell's theorem
## Inequality
Bell considered theories in which the results are determined by hidden properties carried by each particle and are not influenced by distant events. Such theories restrict the strength of correlations. In the form given by Clauser, Horne, Shimony and Holt, [@chsh] with two settings $a,a'$ on one side and $b,b'$ on the other,
$$S=E(a,b)-E(a,b')+E(a',b)+E(a',b')$$
$$|S|\le2\quad\text{(local hidden variables)},\qquad|S|\le2\sqrt2\approx2.83\quad\text{(quantum mechanics)}$$
The maximum is reached for a Bell state with settings that differ by 45 degrees in the appropriate order.

## Experiments
| Year | Experiment | Result |
| 1972 | Freedman and Clauser, photons from calcium atoms [@freedman] | Inequality violated |
| 1982 | Aspect, Dalibard and Roger, settings changed during flight [@qm.aspect] | Violated |
| 2015 | Hensen and others, electron spins 1.3 km apart, no additional assumptions [@qm.hensen] | Violated |
| 2017 | Satellite Micius, photons received 1,203 km apart [@micius] | $S=2.37\pm0.09$ |
| 2024 | ATLAS, pairs of top quarks [@atlastop] | Entanglement observed at the highest energy so far |

[[s:Alain Aspect|Alain Aspect]], [[s:John Clauser|John Clauser]] and [[s:Anton Zeilinger|Anton Zeilinger]] received the 2022 Nobel Prize in Physics for experiments with entangled photons.

## Interpretation
At least one assumption of Bell's argument must be abandoned. In most interpretations of quantum mechanics results are not fixed before the measurement. The pilot-wave theory of [[s:David Bohm|David Bohm]] retains definite properties but allows influences at a distance. The remaining possibility, that the choice of settings is correlated in advance with the particles, is regarded as implausible by most physicists.

# No communication
Whatever is measured on system $A$, the statistics of results on $B$ are determined by $\rho_B$ alone and do not change. Entanglement therefore cannot transmit a message. This agrees with [[Special relativity|special relativity]].

A related result is the no-cloning theorem: an unknown quantum state cannot be copied. [@noclone] If it could, entanglement would allow signals faster than light.

# Production
Entangled photons are usually generated in crystals in which one photon is converted into two of lower energy. Entanglement is also produced by controlled interaction of trapped ions, superconducting circuits and cold atoms. Two particles that have never met can become entangled if their partners are measured jointly, a process known as entanglement swapping.

# Applications
## Teleportation
With a shared entangled pair and two classical bits an unknown state can be transferred from one place to another. [@teleport] The original is destroyed, and the process cannot be faster than light because the classical message is required. It was demonstrated with photons in 1997. [@bouw]

## Cryptography
[[s:Artur Ekert|Artur Ekert]] showed in 1991 that two parties can generate a secret key from entangled pairs. A violation of Bell's inequality guarantees that no third party knows the key. [@ekert]

## Computing and measurement
Quantum algorithms with an advantage over classical ones generally require entanglement of many particles. Quantum error correction distributes information over entangled systems in order to protect it. Entangled atoms can improve clocks beyond the limit for independent particles.

# Decoherence
Interaction with the environment entangles a system with many uncontrolled particles. The correlations within the system are then no longer accessible. This explains why entanglement is not noticed in everyday objects and is the main obstacle to building large quantum computers. [@qm.zurek]

# Entanglement in fundamental physics
The vacuum of a quantum field is entangled across any boundary. In many cases the entropy of a region is proportional to its surface area, like the entropy of [[Black hole|black holes]]. In the correspondence between gravity and quantum field theory the entanglement entropy of a region is given by the area of a minimal surface $\gamma$ in a higher-dimensional space: [@rt]
$$S=\frac{\text{Area}(\gamma)}{4G\hbar}\qquad(c=k_B=1)$$
This relation suggests that the geometry of spacetime may be connected with entanglement. Entanglement between [[Hawking radiation]] and the black hole is central to the information problem.

# Open problems
- **Classification.** For more than two systems there are different, inequivalent kinds of entanglement, and no complete theory is available.
- **Large systems.** The limits for producing and preserving entanglement in macroscopic objects are being explored.
- **Gravity.** Experiments have been proposed to test whether the gravitational interaction of two masses can entangle them, which would indicate that gravity has quantum properties.

# Related
Quantum mechanics; Bell's theorem; Quantum superposition; Quantum computing; Quantum cryptography; Quantum teleportation; Uncertainty principle; Quantum decoherence; Hawking radiation
