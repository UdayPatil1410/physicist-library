# Title
Entropy

# Summary
Physical quantity that determines the direction of natural processes and measures the number of microscopic states

# Lead
**Entropy** is a quantity of thermodynamics and statistical physics. It increases in every irreversible process in an isolated system and so determines the direction in which natural processes take place. In microscopic terms it measures how many arrangements of the particles are compatible with the observed macroscopic state.

[[s:Rudolf Clausius|Rudolf Clausius]] introduced the concept and, in 1865, the name. [@clausius] [[s:Ludwig Boltzmann|Ludwig Boltzmann]] connected it with probability in 1877. [@boltz] The unit is joule per kelvin.

The concept has been extended far beyond the theory of heat. In information theory it measures uncertainty, and [[Black hole|black holes]] possess an entropy proportional to the area of their horizon.

# History
[[s:Nicolas Léonard Sadi Carnot|Sadi Carnot]] showed in 1824 that the efficiency of an ideal heat engine depends only on the temperatures between which it works. Clausius concluded from this that a quantity exists which remains constant in reversible processes and increases in all others. He formed its name from the Greek word for transformation and summarised the two laws of thermodynamics: the energy of the universe is constant, and its entropy tends to a maximum. [@clausius]

Boltzmann explained the increase by the motion of atoms. The formula on his grave in Vienna, $S=k\log W$, was written in this form by [[s:Max Planck|Max Planck]]. [[s:Josiah Willard Gibbs|Josiah Willard Gibbs]] gave statistical mechanics its general form in 1902. [[s:Claude Shannon|Claude Shannon]] found the same expression in 1948 in the theory of communication. [@shannon]

# Entropy in thermodynamics
## Definition
If a system at absolute temperature $T$ receives the heat $\delta Q$ in a reversible process, its entropy changes by
$$dS=\frac{\delta Q_\text{rev}}{T}$$
The difference between two states does not depend on the path chosen. For one mole of ice melting at 0 °C the entropy increases by 22 J/K.

## Second law
For an isolated system
$$\Delta S\ge0$$
Equality holds only for reversible processes. If the heat $Q$ flows from a body at temperature $T_1$ to one at the lower temperature $T_2$, the total change is
$$\Delta S=Q\left(\frac{1}{T_2}-\frac{1}{T_1}\right)>0$$
The entropy of a part may decrease if that of the surroundings increases by at least the same amount. A refrigerator and a living organism are examples.

The efficiency of any heat engine is limited to
$$\eta\le1-\frac{T_2}{T_1}$$

## Third law
As the temperature approaches absolute zero, the entropy of a perfect crystal approaches zero. Absolute values can therefore be given. Ice is an exception: its hydrogen atoms retain a disorder. [[s:Linus Pauling|Linus Pauling]] calculated the remaining entropy in 1935 as $R\ln\frac32=3.4$ J/(mol K), in agreement with measurement. [@pauling]

# Statistical meaning
## Boltzmann's formula
A macroscopic state can be realised by a number $W$ of microscopic states. If all are equally probable, the entropy is
$$S=k_B\ln W,\qquad k_B=1.380649\times10^{-23}\ \text{J/K}$$
The logarithm ensures that the entropies of independent systems add, while the numbers of states multiply.

## General form
If the microscopic states have different probabilities $p_i$,
$$S=-k_B\sum_ip_i\ln p_i$$
In [[Quantum mechanics|quantum mechanics]] the corresponding expression, due to [[s:John von Neumann|John von Neumann]], is $S=-k_B\operatorname{Tr}(\rho\ln\rho)$ with the density matrix $\rho$. Maximising $S$ for a given mean energy leads to the Boltzmann distribution. [[s:Edwin Thompson Jaynes|Edwin Jaynes]] regarded this procedure as a general principle of inference. [@jaynes]

{fig:binary-entropy}

## Example: expansion of a gas
If a gas of $N$ molecules expands freely into twice the volume, each molecule has twice as many possible positions. Hence $W$ increases by the factor $2^N$ and
$$\Delta S=Nk_B\ln2$$
For one mole this is 5.8 J/K. The reverse process is not forbidden by mechanics, but its probability is $2^{-N}$, which for macroscopic quantities is practically zero.

# Irreversibility and the direction of time
The laws of motion of the particles make no distinction between past and future. The increase of entropy therefore requires an explanation. Boltzmann's answer is that states of high entropy are vastly more numerous, so that a system in an unusual state will almost certainly move to a more common one. [@leb] This does not explain why the entropy was lower in the past. The usual explanation is that the universe began in a state of extremely low entropy. The reason for this initial condition is unknown.

In small systems the entropy can decrease for short times. Relations valid for arbitrary processes far from equilibrium have been found since the 1990s, among them the equation of [[s:Christopher Jarzynski|Christopher Jarzynski]], [@jarz]
$$\left\langle e^{-W/k_BT}\right\rangle=e^{-\Delta F/k_BT}$$
where $W$ here denotes the work done and $\Delta F$ the change of free energy.

# Entropy and information
Shannon defined the entropy of a source of messages with probabilities $p_i$ as [@shannon]
$$H=-\sum_ip_i\log_2p_i$$
It gives the mean number of bits needed per symbol and thus the limit of data compression.

The connection with physics is shown by Maxwell's demon, an imagined being that sorts fast and slow molecules and appears to reduce entropy without work. [[s:Rolf Landauer|Rolf Landauer]] found in 1961 that erasing one bit of information releases at least the heat [@landauer]
$$Q=k_BT\ln2$$
which at 300 K is $2.9\times10^{-21}$ J. The demon must erase its memory, and the second law remains valid. The limit was confirmed by experiment in 2012. [@berut]

# Entropy in gravitation and cosmology
For a black hole with horizon area $A$ the entropy is [@bh.bek,bh.haw75]
$$S=\frac{k_Bc^3A}{4G\hbar}$$
A black hole of one solar mass has $S\approx10^{77}\,k_B$. This is about $10^{19}$ times the entropy of the Sun.

| System | Entropy in units of $k_B$ |
| Sun | about $10^{58}$ |
| Black hole of one solar mass | $1.0\times10^{77}$ |
| Cosmic background radiation in the observable universe | about $10^{89}$ |
| Supermassive black holes in the observable universe | $3\times10^{104}$ [@egan] |
| Cosmic event horizon | $2.6\times10^{122}$ [@egan] |

In systems dominated by gravity clumping increases entropy, in contrast to an ordinary gas. The smooth distribution of matter in the early universe was therefore a state of low entropy.

# Common misconceptions
Entropy is often called a measure of disorder. This is only partly appropriate. Some liquids and hard spheres become more ordered to the eye when their entropy increases. The number of microscopic states is the more accurate description. A purely axiomatic foundation that refers neither to atoms nor to heat was given by [[s:Elliott H. Lieb|Elliott Lieb]] and [[s:Jakob Yngvason|Jakob Yngvason]]. [@liebyng]

# Open problems
- **Initial state.** The low entropy of the early universe is unexplained.
- **Black holes.** The microscopic states behind the entropy of ordinary black holes are not known in general.
- **Systems far from equilibrium.** A generally accepted definition of entropy for them does not exist.

# Related
Second law of thermodynamics; Thermodynamics; Statistical mechanics; Black hole thermodynamics; Information theory; Temperature; Heat engine; Maxwell's demon; Hawking radiation
