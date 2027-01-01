# Title
Hawking radiation

# Summary
Thermal radiation emitted by black holes as a result of quantum effects

# Lead
**Hawking radiation** is the thermal radiation that [[Black hole|black holes]] are predicted to emit because of quantum effects near the [[Event horizon|event horizon]]. It was derived by [[s:Stephen Hawking|Stephen Hawking]] in 1974. [@haw74] In classical [[General relativity|general relativity]] nothing can leave a black hole. Hawking showed that when quantum fields are taken into account a black hole radiates like a hot body whose temperature is inversely proportional to its mass.

The emission carries away energy, so an isolated black hole loses mass and eventually evaporates. For black holes of stellar mass the temperature is far below that of the [[Cosmic microwave background|cosmic microwave background]], and the radiation is too weak to be observed.

The result unites gravitation, quantum theory and thermodynamics in a single formula. It gives physical meaning to the entropy of black holes, and it leads to the unresolved question of what happens to the information contained in matter that has fallen in.

# History
In 1971 Hawking proved that the total area of event horizons cannot decrease. [@bh.area] [[s:Jacob Bekenstein|Jacob Bekenstein]] proposed that the area is a measure of entropy. [@bh.bek] A body with entropy and energy should have a temperature, yet a classical black hole emits nothing. In 1973 the temperature of a black hole was therefore still regarded as a formal analogy. [@bh.bch]

During a visit to Moscow in 1973 Hawking discussed with [[s:Yakov Zeldovich|Yakov Zeldovich]] and [[s:Alexei Starobinsky|Alexei Starobinsky]] the amplification of waves by rotating black holes, which suggested that these should also emit particles spontaneously. Earlier work by [[s:Leonard Parker|Leonard Parker]] had shown that an expanding universe creates particles. [@parker] Hawking's own calculation led to the unexpected result that black holes without rotation radiate as well. He announced it in *Nature* in 1974 [@haw74] and published the full derivation in 1975. [@bh.haw75]

# Temperature
For a black hole with surface gravity $\kappa$ the temperature is
$$T_H=\frac{\hbar\kappa}{2\pi ck_B}$$
For a non-rotating, uncharged black hole $\kappa=c^4/4GM$, so that
$$T_H=\frac{\hbar c^3}{8\pi GMk_B}\approx6.17\times10^{-8}\ \text{K}\times\frac{M_\odot}{M}$$
A black hole becomes hotter as it loses energy. Its heat capacity is negative, as is typical of self-gravitating systems.

| Mass | Temperature | Lifetime |
| Sun, $2\times10^{30}$ kg | $6\times10^{-8}$ K | $2\times10^{67}$ years |
| Moon, $7.3\times10^{22}$ kg | 1.7 K | $10^{45}$ years |
| $5\times10^{11}$ kg | $2.5\times10^{11}$ K | about the age of the universe, if all light particles are included |
| $2\times10^{5}$ kg | $6\times10^{17}$ K | about 1 second |

The lifetimes follow from the simple formula given below and are approximate. For light black holes the emission of many kinds of particle makes them shorter.

# Derivation
## Particle creation
In curved spacetime the concept of a particle depends on the observer. A quantum field is expanded in modes of positive frequency, and the vacuum is the state without quanta in these modes. Before a star collapses, distant observers define one set of modes. Long after the collapse they define another. The two are related by a Bogoliubov transformation,
$$b_\omega=\int d\omega'\left(\alpha_{\omega\omega'}a_{\omega'}+\beta_{\omega\omega'}a^\dagger_{\omega'}\right)$$
If the coefficients $\beta$ do not vanish, the original vacuum contains particles for the later observer, in number
$$\langle N_\omega\rangle=\int d\omega'\left|\beta_{\omega\omega'}\right|^2$$
Waves that leave just before the horizon forms undergo an exponentially increasing redshift. For such waves the calculation gives
$$\langle N_\omega\rangle=\frac{\Gamma_\omega}{e^{2\pi c\omega/\kappa}\mp1}$$
with the minus sign for bosons and the plus sign for fermions. This is the spectrum of a thermal body at temperature $T_H$. The factor $\Gamma_\omega$, called the greybody factor, is the probability that a wave passes through the gravitational field surrounding the black hole. [@bh.haw75]

## Periodicity in imaginary time
A shorter derivation uses the metric with the time coordinate replaced by an imaginary one. The resulting geometry is regular at the horizon only if imaginary time is periodic with period
$$\beta=\frac{2\pi c}{\kappa}$$
In quantum statistical mechanics such periodicity characterises thermal equilibrium at temperature $T=\hbar/k_B\beta$. [@harthaw]

## Interpretation
A common picture describes pairs of virtual particles near the horizon, one of which falls in with negative energy while the other escapes. Hawking presented it as an illustration only. The radiation does not originate at a precise location, and its typical wavelength is comparable to the size of the black hole. In another approach particles cross the horizon by quantum tunnelling. [@parikh]

# Evaporation
If only photons are emitted and the black hole is treated as a black body with the area $A=16\pi G^2M^2/c^4$, the Stefan–Boltzmann law gives the power
$$P=\frac{\hbar c^6}{15360\,\pi G^2M^2}$$
Since $P=-c^2\,dM/dt$, the mass decreases as
$$M(t)=M_0\left(1-\frac{t}{t_{\text{ev}}}\right)^{1/3},\qquad t_{\text{ev}}=\frac{5120\,\pi G^2M_0^3}{\hbar c^4}$$

{fig:evaporation}

[[s:Don Page (physicist)|Don Page]] calculated the emission rates in detail for massless particles. [@page76] As the temperature rises, electrons, and later heavier particles, are also emitted. The final stage, when the mass approaches the Planck mass of about $2\times10^{-8}$ kg, cannot be described without a quantum theory of gravity.

# Thermodynamics
With the temperature established, the first law of thermodynamics $d(Mc^2)=T\,dS$ determines the entropy:
$$S=\frac{k_Bc^3A}{4G\hbar}$$
The area of the horizon decreases during evaporation, which violates the classical area theorem. The sum of the black hole entropy and the entropy of matter and radiation outside nevertheless does not decrease. This is the generalised second law. [@bh.haw75]

# Related effects
## Unruh effect
In 1976 [[s:W. G. Unruh|William Unruh]] showed that an observer with constant acceleration $a$ perceives the vacuum as thermal radiation with temperature [@unruh76]
$$T=\frac{\hbar a}{2\pi ck_B}$$
By the equivalence principle this is the local counterpart of the Hawking effect. An acceleration of about $2.5\times10^{20}$ m s$^{-2}$ is required for a temperature of 1 K.

## Cosmological horizons
A universe with exponential expansion at rate $H$ has a horizon with temperature $T=\hbar H/2\pi k_B$. [@gibhaw] During [[Cosmic inflation|inflation]] the corresponding fluctuations are thought to have produced the seeds of galaxies.

# Information problem
The calculated radiation depends only on the mass, angular momentum and charge of the black hole. If the black hole disappears completely, different initial states lead to the same final state. This conflicts with the principle of quantum mechanics that the evolution of an isolated system can be reversed. [@bh.haw76]

If information is preserved, the entropy of the radiation must begin to decrease after about half of the entropy of the black hole has been emitted. [@bh.page] Calculations since 2019 have reproduced this behaviour in simplified models. [@bh.aemm] How the information is encoded in the radiation has not been established.

# Search for the effect
## Primordial black holes
Black holes with an initial mass near $10^{12}$ kg, formed in the early universe, would be ending their evaporation now in bursts of gamma rays. None has been identified. The observed gamma-ray background limits their number. [@bh.carr]

## Analogue systems
In 1981 Unruh pointed out that sound waves in a fluid flowing faster than sound obey equations similar to those of fields near a horizon. [@unruh81] Experiments with ultracold atoms reported spontaneous radiation of sound quanta in 2016 [@stein16] and a spectrum with the expected temperature in 2019. [@munoz] These experiments support the theoretical mechanism. They do not test gravity itself.

# Open problems
- **Observation.** Radiation from an actual black hole has not been detected.
- **Extreme frequencies.** In the derivation the radiation is traced back to waves of arbitrarily high frequency near the horizon, where known physics may not apply.
- **Final stage.** Whether evaporation is complete or leaves a stable remnant is unknown.
- **Information.** The mechanism of information recovery remains to be found.

# Related
Black hole; Event horizon; Unruh effect; Entropy; Black hole thermodynamics; Schwarzschild metric; Quantum field theory; Primordial black hole; Quantum gravity
