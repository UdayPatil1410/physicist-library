# Summary
Quantum field theory of the known elementary particles and three of the four interactions

# Lead
The **Standard Model** of particle physics is the theory of the known elementary particles and of the electromagnetic, weak and strong interactions. It is a [[Quantum field theory|quantum field theory]] based on the local symmetry group $SU(3)\times SU(2)\times U(1)$. It reached its present form in the 1970s, and its last undetected component, the [[Higgs boson]], was observed at CERN in 2012. [@atlas,cms]

The theory contains twelve particles of matter, called fermions, together with their antiparticles. It also contains the gauge bosons that mediate the interactions, and the Higgs boson, associated with the field from which elementary particles acquire mass. Its predictions have been confirmed by a large number of experiments, in some cases with a precision better than one part in a billion.

The Standard Model is nevertheless known to be incomplete. It does not include gravitation and provides no candidate for [[Dark matter|dark matter]]. In its original form it does not account for the masses of neutrinos, and it does not explain the predominance of matter over antimatter.

# History
In 1954 [[s:Yang Chen-Ning|Chen Ning Yang]] and [[s:Robert Mills (physicist)|Robert Mills]] generalised the gauge symmetry of electromagnetism to non-commuting groups. [@ym] The experiment of [[s:Chien-Shiung Wu|Chien-Shiung Wu]] in 1957 showed that the weak interaction distinguishes left from right. [@wu] [[s:Sheldon Glashow|Sheldon Glashow]] proposed in 1961 a combined description of the weak and electromagnetic interactions. [@glas]

Gauge symmetry appeared to require massless carriers, in contradiction with the short range of the weak force. In 1964 a solution was found by [[s:François Englert|François Englert]] and [[s:Robert Brout|Robert Brout]], [@eb] by [[s:Peter Higgs|Peter Higgs]], [@higgs] and by Guralnik, Hagen and Kibble. [@ghk] [[s:Steven Weinberg|Steven Weinberg]] in 1967 [@wein] and [[s:Abdus Salam|Abdus Salam]] in 1968 incorporated it into the electroweak theory. [[s:Gerard 't Hooft|Gerard 't Hooft]] and [[s:Martinus J. G. Veltman|Martinus Veltman]] showed that such theories give finite, consistent predictions. [@hv]

[[s:Murray Gell-Mann|Murray Gell-Mann]] [@gm] and [[s:George Zweig|George Zweig]] introduced quarks in 1964 to classify the strongly interacting particles. Scattering of electrons from protons at Stanford from 1968 revealed pointlike constituents. [@dis] In 1973 [[s:David Gross|David Gross]], [[s:Frank Wilczek|Frank Wilczek]] [@gw] and [[s:Hugh David Politzer|David Politzer]] [@pol] discovered asymptotic freedom, which established quantum chromodynamics as the theory of the strong interaction.

The predicted particles were found over the following decades: the W and Z bosons in 1983, [@ua1] the top quark in 1995, [@top] the tau neutrino in 2000 [@nutau] and the Higgs boson in 2012.

# Particle content
## Fermions
Fermions have spin ½ and obey the exclusion principle of [[s:Wolfgang Pauli|Wolfgang Pauli]]. They form three generations that differ in mass but have identical interactions.

| | First generation | Second generation | Third generation | Charge |
| Up-type quarks | up, 2.2 MeV | charm, 1.27 GeV | top, 172.6 GeV | $+\frac23$ |
| Down-type quarks | down, 4.7 MeV | strange, 93.5 MeV | bottom, 4.18 GeV | $-\frac13$ |
| Charged leptons | electron, 0.511 MeV | muon, 105.7 MeV | tau, 1,777 MeV | $-1$ |
| Neutrinos | electron neutrino | muon neutrino | tau neutrino | 0 |

Masses are given in units of $1/c^2$ and follow the Particle Data Group. [@pdg] Those of the light quarks depend on the definition used. Stable matter consists of the first generation only: a proton contains two up quarks and one down quark, and a neutron one up and two down quarks.

The number of generations with light neutrinos was determined from the decay of the Z boson as $2.9840\pm0.0082$. [@lep]

{img:sm-table}

## Gauge bosons
| Boson | Interaction | Mass | Number |
| Photon | Electromagnetic | 0 | 1 |
| W$^+$, W$^-$ | Weak | 80.4 GeV | 2 |
| Z | Weak | 91.19 GeV | 1 |
| Gluon | Strong | 0 | 8 |

## Higgs boson
The Higgs boson has spin 0 and a mass of $125.20\pm0.11$ GeV. [@pdg] It is the only elementary particle known without spin.

# Theoretical structure
## Gauge symmetry
The equations of the theory are required to remain unchanged under symmetry transformations chosen independently at each point of spacetime. This is possible only if gauge fields are present. Derivatives are replaced by covariant derivatives,
$$D_\mu=\partial_\mu-ig_sT^aG^a_\mu-ig\,\tau^iW^i_\mu-ig'Y\,B_\mu$$
where $G^a_\mu$, $W^i_\mu$ and $B_\mu$ are the fields of the groups $SU(3)$, $SU(2)$ and $U(1)$, and $g_s$, $g$ and $g'$ are the coupling constants. In compact form the Lagrangian density is
$$\mathcal L=-\frac14F_{\mu\nu}F^{\mu\nu}+i\bar\psi\gamma^\mu D_\mu\psi+\left(\bar\psi_iy_{ij}\psi_j\phi+\text{h.c.}\right)+|D_\mu\phi|^2-V(\phi)$$
The terms describe, in order, the gauge fields, the fermions and their interactions, the origin of fermion masses, and the Higgs field.

## Electroweak theory
The $SU(2)$ symmetry acts only on left-handed fermions, which accounts for the violation of parity. The physical photon and Z boson are combinations of two gauge fields:
$$A_\mu=B_\mu\cos\theta_W+W^3_\mu\sin\theta_W,\qquad Z_\mu=W^3_\mu\cos\theta_W-B_\mu\sin\theta_W$$
with $\sin^2\theta_W\approx0.231$.

## Higgs mechanism
The potential of the Higgs field is
$$V(\phi)=-\mu^2\phi^\dagger\phi+\lambda\left(\phi^\dagger\phi\right)^2$$
Its minimum lies at a non-zero field value, characterised by $v=\mu/\sqrt\lambda\approx246$ GeV. The state of lowest energy therefore does not share the full symmetry of the equations. As a result the W and Z bosons acquire the masses
$$m_W=\frac{gv}{2},\qquad m_Z=\frac{m_W}{\cos\theta_W}$$
while the photon remains massless. Fermions acquire masses $m_f=y_fv/\sqrt2$, where the constants $y_f$ are not predicted.

{img:higgs-event}

## Quantum chromodynamics
Quarks carry a charge called colour, with three possible values. The carriers of the strong force, the gluons, are themselves coloured and interact with one another. The effective coupling decreases with increasing energy $Q$:
$$\alpha_s(Q^2)\approx\frac{12\pi}{(33-2n_f)\ln(Q^2/\Lambda_{\text{QCD}}^2)}$$
where $n_f$ is the number of quark types lighter than $Q$. At high energy quarks behave as nearly free particles. At low energy the coupling becomes strong, and quarks are confined in composite particles. Most of the mass of the proton arises from the energy of the confined fields and not from the masses of its quarks.

## Mixing of generations
The weak interaction can change a quark of one generation into that of another. The probabilities are given by the Cabibbo–Kobayashi–Maskawa matrix. [[s:Makoto Kobayashi|Makoto Kobayashi]] and [[s:Toshihide Maskawa|Toshihide Maskawa]] showed in 1973 that three generations are required if the theory is to contain a difference between matter and antimatter. [@km]

# Experimental tests
The precision measurements at the LEP and SLC accelerators agree with the theory at the level of quantum corrections. [@lep] The magnetic moment of the electron agrees with calculation to about one part in $10^{12}$.

The anomalous magnetic moment of the muon was long regarded as a possible sign of new particles. The final result of the Fermilab experiment, combined with earlier data, is [@g2]
$$a_\mu=\frac{g-2}{2}=1\,165\,920\,715(145)\times10^{-12}$$
The theoretical value based on recent lattice calculations agrees with this measurement within its uncertainty. [@g2th] An earlier theoretical evaluation based on data from electron–positron collisions did not, and the difference between the two methods is still being studied.

# Limitations
## Phenomena not described
- **Gravitation.** General relativity has not been combined with the Standard Model in a theory valid at all energies.
- **Neutrino masses.** The Super-Kamiokande experiment reported in 1998 that neutrinos change from one type into another, [@sk] which requires them to have mass. Several extensions are possible, and it is not known which is correct.
- **Dark matter and dark energy.** No particle of the theory has the properties required.
- **Excess of matter.** The known violation of matter–antimatter symmetry is too small to explain the composition of the universe.

## Theoretical questions
The theory has 19 parameters whose values must be taken from experiment, and more if neutrino masses are included. It does not explain the number of generations or the pattern of masses. The mass of the Higgs boson is sensitive to physics at much higher energies, and its small value is regarded by many physicists as requiring an explanation. This is called the hierarchy problem. It is also unexplained why the strong interaction shows no violation of matter–antimatter symmetry.

# Proposed extensions
Grand unified theories combine the three interactions in a single group and predict the decay of the proton, which has not been observed. [[Supersymmetry|Supersymmetry]] associates a partner with each known particle. Searches at the [[Large Hadron Collider]] have found none so far. [[String theory|String theory]] aims to include gravitation. None of these extensions has experimental support at present.

# References
atlas | ATLAS Collaboration, "Observation of a new particle in the search for the Standard Model Higgs boson", Physics Letters B 716, 1 (2012) | https://arxiv.org/abs/1207.7214
cms | CMS Collaboration, "Observation of a new boson at a mass of 125 GeV", Physics Letters B 716, 30 (2012) | https://arxiv.org/abs/1207.7235
ym | C. N. Yang, R. L. Mills, "Conservation of isotopic spin and isotopic gauge invariance", Physical Review 96, 191 (1954) | https://doi.org/10.1103/PhysRev.96.191
wu | C. S. Wu and others, "Experimental test of parity conservation in beta decay", Physical Review 105, 1413 (1957) | https://doi.org/10.1103/PhysRev.105.1413
glas | S. L. Glashow, "Partial-symmetries of weak interactions", Nuclear Physics 22, 579 (1961) | https://doi.org/10.1016/0029-5582(61)90469-2
eb | F. Englert, R. Brout, "Broken symmetry and the mass of gauge vector mesons", Physical Review Letters 13, 321 (1964) | https://doi.org/10.1103/PhysRevLett.13.321
higgs | P. W. Higgs, "Broken symmetries and the masses of gauge bosons", Physical Review Letters 13, 508 (1964) | https://doi.org/10.1103/PhysRevLett.13.508
ghk | G. S. Guralnik, C. R. Hagen, T. W. B. Kibble, "Global conservation laws and massless particles", Physical Review Letters 13, 585 (1964) | https://doi.org/10.1103/PhysRevLett.13.585
wein | S. Weinberg, "A model of leptons", Physical Review Letters 19, 1264 (1967) | https://doi.org/10.1103/PhysRevLett.19.1264
hv | G. 't Hooft, M. Veltman, "Regularization and renormalization of gauge fields", Nuclear Physics B 44, 189 (1972) | https://doi.org/10.1016/0550-3213(72)90279-9
gm | M. Gell-Mann, "A schematic model of baryons and mesons", Physics Letters 8, 214 (1964) | https://doi.org/10.1016/S0031-9163(64)92001-3
dis | M. Breidenbach and others, "Observed behavior of highly inelastic electron-proton scattering", Physical Review Letters 23, 935 (1969) | https://doi.org/10.1103/PhysRevLett.23.935
gw | D. J. Gross, F. Wilczek, "Ultraviolet behavior of non-abelian gauge theories", Physical Review Letters 30, 1343 (1973) | https://doi.org/10.1103/PhysRevLett.30.1343
pol | H. D. Politzer, "Reliable perturbative results for strong interactions?", Physical Review Letters 30, 1346 (1973) | https://doi.org/10.1103/PhysRevLett.30.1346
ua1 | UA1 Collaboration, "Experimental observation of isolated large transverse energy electrons with associated missing energy", Physics Letters B 122, 103 (1983) | https://doi.org/10.1016/0370-2693(83)91177-2
top | CDF Collaboration, "Observation of top quark production in proton–antiproton collisions", Physical Review Letters 74, 2626 (1995) | https://arxiv.org/abs/hep-ex/9503002
nutau | DONUT Collaboration, "Observation of tau neutrino interactions", Physics Letters B 504, 218 (2001) | https://arxiv.org/abs/hep-ex/0012035
pdg | S. Navas and others (Particle Data Group), "Review of particle physics", Physical Review D 110, 030001 (2024) | https://doi.org/10.1103/PhysRevD.110.030001
lep | ALEPH, DELPHI, L3, OPAL and SLD Collaborations, "Precision electroweak measurements on the Z resonance", Physics Reports 427, 257 (2006) | https://arxiv.org/abs/hep-ex/0509008
km | M. Kobayashi, T. Maskawa, "CP-violation in the renormalizable theory of weak interaction", Progress of Theoretical Physics 49, 652 (1973) | https://doi.org/10.1143/PTP.49.652
g2 | Muon g−2 Collaboration, "Measurement of the positive muon anomalous magnetic moment to 127 ppb", Physical Review Letters 135, 101802 (2025) | https://arxiv.org/abs/2506.03069
g2th | R. Aliberti and others, "The anomalous magnetic moment of the muon in the Standard Model: an update" (2025) | https://arxiv.org/abs/2505.21476
sk | Super-Kamiokande Collaboration, "Evidence for oscillation of atmospheric neutrinos", Physical Review Letters 81, 1562 (1998) | https://arxiv.org/abs/hep-ex/9807003

# Related
Elementary particle; Quark; Lepton; Neutrino; Higgs boson; Quantum chromodynamics; Electroweak interaction; Gauge theory; Quantum field theory; Supersymmetry; Large Hadron Collider
