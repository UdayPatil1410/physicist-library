# Title
Special relativity

# Summary
Theory of space and time in the absence of gravity, published by Albert Einstein in 1905

# Lead
**Special relativity** is the theory of space and time published by [[s:Albert Einstein|Albert Einstein]] in 1905. [@ein05sr] It rests on two postulates: the laws of physics are the same for all observers in uniform motion, and the speed of light in vacuum is the same for all of them, independent of the motion of the source.

It follows that measurements of time and length depend on the motion of the observer. Moving clocks run slowly, moving bodies are shortened in the direction of motion, and events that are simultaneous for one observer need not be simultaneous for another. No signal can travel faster than light. Mass and energy are related by the equation $E=mc^2$.

The theory applies where gravitation can be neglected. It is contained in [[General relativity|general relativity]] as the limiting case of flat spacetime and is an essential part of modern particle physics. Newtonian mechanics is recovered at speeds small compared with that of light.

# History
The equations of electromagnetism formulated by [[s:James Clerk Maxwell|James Clerk Maxwell]] predict waves with a fixed speed $c$. It was assumed that this speed refers to a medium, the ether. In 1887 [[s:Albert A. Michelson|Albert Michelson]] and [[s:Edward W. Morley|Edward Morley]] searched for an effect of the motion of the Earth through it and found none of the expected size. [@mm]

[[s:George Francis FitzGerald|George FitzGerald]] and [[s:Hendrik Lorentz|Hendrik Lorentz]] suggested that bodies contract when they move through the ether. Lorentz and [[s:Henri Poincaré|Henri Poincaré]] found the transformations that leave Maxwell's equations unchanged. Einstein derived the same transformations in 1905 from general principles about the measurement of space and time, without reference to an ether. [[s:Hermann Minkowski|Hermann Minkowski]] showed in 1908 that the theory describes a four-dimensional geometry.

# Postulates
1. **Principle of relativity.** The laws of physics have the same form in all inertial frames of reference.
2. **Constancy of the speed of light.** Light propagates in vacuum with the speed $c$ in every inertial frame, whatever the motion of its source.

Since 1983 the value $c=299{,}792{,}458$ m/s has been exact by the definition of the metre.

# Lorentz transformation
Let a frame $S'$ move with velocity $v$ along the $x$ axis of a frame $S$. The coordinates of an event are related by
$$t'=\gamma\left(t-\frac{vx}{c^2}\right),\qquad x'=\gamma(x-vt),\qquad y'=y,\qquad z'=z$$
with the Lorentz factor
$$\gamma=\frac{1}{\sqrt{1-v^2/c^2}}$$
For $v\ll c$ this becomes the Galilean transformation of classical mechanics.

| $v/c$ | 0.1 | 0.5 | 0.9 | 0.99 | 0.9999 |
| $\gamma$ | 1.005 | 1.155 | 2.294 | 7.089 | 70.71 |

# Consequences
## Relativity of simultaneity
Two events that occur at the same time in $S$ at a separation $\Delta x$ are separated in $S'$ by
$$\Delta t'=-\gamma\frac{v\,\Delta x}{c^2}$$
There is no universal present moment.

## Time dilation
If a clock at rest in its own frame measures the interval $\Delta\tau$, an observer relative to whom it moves measures
$$\Delta t=\gamma\,\Delta\tau$$
The effect is mutual: each of two observers in relative motion finds that the clock of the other runs slowly. In the twin paradox one twin travels to a distant star and returns younger. The situation is not symmetrical, because only the traveller changes from one inertial frame to another.

## Length contraction
A body of length $L_0$ in its rest frame has the length
$$L=\frac{L_0}{\gamma}$$
in the direction of motion when measured by an observer relative to whom it moves.

## Addition of velocities
If a body moves with velocity $u'$ in $S'$, its velocity in $S$ along the same direction is
$$u=\frac{u'+v}{1+u'v/c^2}$$
The result never exceeds $c$ if $u'$ and $v$ do not.

## Doppler effect
Light from a source receding with velocity $v$ is received with the frequency
$$\nu=\nu_0\sqrt{\frac{1-v/c}{1+v/c}}$$
Even for motion at right angles to the line of sight the frequency is reduced, by the factor $1/\gamma$.

# Spacetime
The quantity
$$\Delta s^2=-c^2\Delta t^2+\Delta x^2+\Delta y^2+\Delta z^2$$
has the same value in all inertial frames. It classifies pairs of events. If $\Delta s^2<0$ the separation is timelike, and one event can influence the other. If $\Delta s^2>0$ it is spacelike, no influence is possible, and the order in time depends on the observer. The case $\Delta s^2=0$ corresponds to a light signal.

{fig:lightcone}

The events that can be influenced by a given event form its future light cone. Because every observer agrees on the light cones, cause precedes effect in all frames. A signal faster than light would violate this order.

# Energy and momentum
For a particle of mass $m$ and velocity $\mathbf v$ the conserved quantities are
$$E=\gamma mc^2,\qquad\mathbf p=\gamma m\mathbf v$$
They are connected by the relation
$$E^2=(pc)^2+(mc^2)^2$$
A particle at rest has the energy
$$E_0=mc^2$$
Einstein derived this equivalence in a second paper of 1905. [@ein05e] One kilogram corresponds to $9\times10^{16}$ J. In nuclear reactions the products have slightly less mass than the initial nuclei, and the difference appears as energy.

Massless particles such as the photon satisfy $E=pc$ and always move with the speed $c$. To accelerate a body with mass to this speed would require unlimited energy.

In four-dimensional notation energy and momentum form a vector $p^\mu=(E/c,\mathbf p)$ with $p_\mu p^\mu=-m^2c^2$.

# Electromagnetism
Electric and magnetic fields are components of a single quantity, the field tensor $F_{\mu\nu}$. A field that is purely electric for one observer is partly magnetic for another. Maxwell's equations take the compact form
$$\partial_\mu F^{\mu\nu}=\mu_0J^\nu,\qquad\partial_{[\lambda}F_{\mu\nu]}=0$$
Magnetism can thus be understood as a relativistic effect of moving charges.

# Experimental tests
- **Isotropy of light speed.** Modern versions of the experiment of Michelson and Morley with optical resonators find no dependence on direction at a level of about $10^{-17}$. [@eisele]
- **Doppler effect.** Herbert Ives and G. R. Stilwell confirmed the relativistic formula in 1938 with fast hydrogen atoms. [@ives]
- **Decay of muons.** Bruno Rossi and David Hall found in 1941 that fast muons from cosmic rays live longer than slow ones. [@rossi] In a storage ring at CERN muons with $\gamma\approx29.3$ had a lifetime extended by this factor, in agreement with theory to about 0.1 per cent. [@bailey]
- **Moving clocks.** Atomic clocks flown around the world in 1971 showed the predicted differences, with contributions from both special and general relativity. [@gr.hk]
- **Accelerators.** The design and operation of particle accelerators depend on relativistic dynamics.

# Scope
Special relativity can treat accelerated motion, provided that it is described from an inertial frame. Gravitation cannot be included consistently, which led Einstein to general relativity. In small freely falling regions the special theory remains valid.

The combination with [[Quantum mechanics|quantum mechanics]] leads to [[Quantum field theory|quantum field theory]], in which the existence of antiparticles and the connection between spin and statistics follow from relativistic principles. Some approaches to quantum gravity allow small violations of relativity at extremely high energy. No violation has been observed.

# Related
General relativity; Spacetime; Speed of light; Time dilation; Length contraction; Mass–energy equivalence; Lorentz transformation; Electromagnetism; Minkowski space; Michelson–Morley experiment
