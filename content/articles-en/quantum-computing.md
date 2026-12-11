---
short_title: Quantum Computer
references:
  - "Vakili, M. G. et al. (2025). Quantum-computing-enhanced algorithm unveils potential KRAS inhibitors. Nature Biotechnology, 43, 1954–1959."
  - "The Quantum Insider (2024). [Moderna, IBM quantum researchers use quantum computers for critical step in RNA-based therapeutic design](https://thequantuminsider.com/2024/06/03/moderna-ibm-quantum-researchers-use-quantum-computers-for-critical-step-in-rna-based-therapeutic-design/)."
  - "HPCwire (2025). [IBM, Moderna showcase quantum-enhanced drug discovery](https://www.hpcwire.com/2025/07/17/ibm-moderna-showcase-quantum-enhanced-drug-discovery/)."
  - "Wellcome Leap (2026). Quantum for Bio (Q4Bio) programme, selection results of April 2026."
  - "IonQ and Kipu Quantum (2026). Folding a 16-amino-acid protein on a quantum computer. [arXiv:2604.26861](https://arxiv.org/abs/2604.26861) (preprint, not yet peer reviewed)."
  - "[arXiv:2604.06106](https://arxiv.org/abs/2604.06106) (2026). Nonvariational quantum optimisation for pangenome-guided sequence assembly (preprint, not yet peer reviewed)."
  - "Siam Blockchain (16 July 2026). [Chulalongkorn University announces the installation of Thailand's first quantum computer and prepares to launch a master's degree programme](https://siamblockchain.com/2026/07/16/chulalongkorn-university-announces-the-installation-of-thailands-first-quantum-computer-and-is-preparing-to-launch-a-masters-degree-program/) (in Thai)."
  - "Entangled Future. [Siam Quantum Square](https://entangledfuture.com/company/siam-quantum-square/)."
  - "Hey Thailand News. [Thailand's quantum technology push: what it means for your business and career](https://heythailandnews.com/posts/thailands-quantum-technology-push-what-it-means-for-your-business-and-career)."
  - "Figure 1: Quanta Magazine (2026). [Building a quantum computer, one fragile qubit at a time](https://www.quantamagazine.org/building-a-quantum-computer-one-fragile-qubit-at-a-time-20260819/)."
  - "Figure 2: NASA Science. [What is the spooky science of quantum entanglement?](https://science.nasa.gov/what-is-the-spooky-science-of-quantum-entanglement/)"
  - "Figure 3: Kavout. [AlphaFold: Nobel Prize-winning AI transforming chemistry and medicine](https://www.kavout.com/market-lens/alphafold-nobel-prize-winning-ai-transforming-chemistry-and-medicine)."
  - "Figure 4: [Siam Quantum Square (SQ²)](https://www.sq2.chula.ac.th/), Chulalongkorn University."
---
## Introduction {#intro}

Drug development today is still caught in the trap of designing and testing compounds so that they are highly effective against disease with as few side effects for patients as possible. As a result, researching and developing a single drug takes a great deal of resources and money and many years. For this reason, the quantum computer is seen as a possible way out of the problem of design and testing.

{{figure src="quantum-computer.jpg" alt="Photograph of a chandelier-like quantum computer with stacked gold-coloured metal plates and many signal cables hanging down" caption="Figure 1. A quantum computer" credit="Quanta Magazine"}}

## What is a quantum computer? {#what}

An ordinary computer stores information as bits, and each bit is either 0 or 1. A quantum computer uses quantum bits (qubits), which can be both 0 and 1 overlapped until they are measured. This is called superposition. So n qubits can hold as many as 2ⁿ possibilities at once. Qubits can also be entangled: when one is measured, the result of the other is always correlated with the first, even when they are far apart. These two properties mean that for certain kinds of problem, a quantum computer may be able to search through an enormous number of options faster.

{{qubit}}

{{figure src="quantum-entanglement.jpg" alt="Illustration of two atoms linked by a beam of light, representing quantum entanglement on a purple background" caption="Figure 2. Illustration of quantum entanglement" credit="NASA"}}

The next question is what this has to do with biology. The answer is that drug molecules, enzymes and chemical reactions all depend on the behaviour of electrons, which follows the laws of quantum mechanics. Ordinary computers struggle to simulate this, because the larger the molecule, the more the computation grows exponentially. That is why Richard Feynman proposed decades ago that to simulate a quantum system, we should use a machine that is itself quantum.

The problem is that today's machines cannot yet do that. Current hardware is known as NISQ (Noisy Intermediate-Scale Quantum): medium-sized machines with a lot of noise. Qubits are so fragile that a little heat or vibration can distort the results. Most work therefore has to be hybrid, with the quantum machine handling only certain steps and passing the rest to an ordinary computer. The solution the whole field is chasing is a fault-tolerant machine, in which many physical qubits work together as one stable "logical qubit". It is like having several people write down the same numbers and taking the majority answer: if one person makes a mistake, the result is still correct.

## Uses in Bio-Tech research {#biotech}

Quantum computing matters a great deal for designing and simulating large numbers of molecules, for example:

1. **KRAS inhibitors.** *KRAS* (*Kirsten rat sarcoma viral oncogene homolog*) is an oncogene, one of the most frequently mutated in human cancers, and was long considered hard to target with drugs. Mutant forms are found in about 1 in 4 cancers. A team from Insilico Medicine and the University of Toronto used a hybrid model to design molecules, synthesized 15 of them, and found 2 that bound mutant KRAS in cells. The quantum part used only 16 qubits on an IBM machine.
2. **mRNA structure.** Moderna worked with IBM to use quantum computing to predict how an mRNA strand will fold, which affects the stability of mRNA vaccines and drugs. The work scaled from 80 to 156 qubits.
3. **Light-activated cancer drugs.** In Wellcome Leap's 50-million-dollar Q4Bio programme, a team from the Finnish company Algorithmiq, together with IBM and the Cleveland Clinic, won a 2-million-dollar prize (April 2026) for calculating the properties of a drug that works when exposed to light, using a machine of about 100 qubits.

## Quantum computers in protein and genome research {#protein}

AlphaFold, an AI running on ordinary computers, already predicts real protein structures accurately and is used worldwide. By comparison, the largest protein-folding work on a quantum computer, by IonQ and Kipu Quantum, folded only a model protein 16 amino acids long, on a simplified lattice with no side chains, rather like practising origami along grid lines.

{{figure src="quantum-alphafold.jpg" alt="Illustration of colourful 3D protein structures with the word AlphaFold in the centre" caption="Figure 3. AlphaFold, an AI system that predicts protein structures" credit="Kavout"}}

A research team from Cambridge, the Wellcome Sanger Institute and EMBL-EBI received 3.5 million dollars to develop methods for analysing the pangenome, the combined genome of a whole population, instead of comparing against a single reference genome. In April 2026, a team from Oxford and Sanger loaded the genome of the hepatitis D virus onto a 156-qubit IBM machine for the first time.

## Where does Thailand stand? {#thailand}

In July 2026, Chulalongkorn University announced that it would install Thailand's first ion-trap quantum computer, in collaboration with USTC and the Chinese company Hefei Unitary Quantum Technology. The machine will actually be installed in 2027, alongside the opening of a master's programme in Quantum Technology. There is also the Siam Quantum Square (SQ²) centre, which opened in January 2026.

{{figure src="quantum-sq2-logo.png" alt="Siam Quantum Square (SQ²) logo: pink letters SQ in a square frame with a yellow superscript 2" caption="Figure 4. Logo of Siam Quantum Square (SQ²), Chulalongkorn University" credit="SQ²"}}

At the national level, NSTDA and NECTEC have a National Quantum Science and Technology Roadmap (2020 to 2029), but most of it concerns quantum communication, data security and sensors. Although the roadmap names health and agriculture as priority sectors, there is still almost no work in Thailand that applies quantum technology directly to drugs or biology. It is as if the pitch is ready, but there is no one playing in this position yet.
