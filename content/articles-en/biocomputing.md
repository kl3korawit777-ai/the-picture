---
short_title: Biocomputing
references:
  - "Smirnova L. et al. (2023). [Organoid intelligence (OI): the new frontier in biocomputing and intelligence-in-a-dish](https://www.frontiersin.org/journals/science/articles/10.3389/fsci.2023.1017235/full). Frontiers in Science"
  - "Cherry K. M. and Qian L. (2025). [Supervised learning in DNA neural networks](https://www.nature.com/articles/s41586-025-09479-w). Nature"
  - "ScienceDaily (2017). [News on the DNA Fountain work by Erlich and Zielinski in Science](https://www.sciencedaily.com/releases/2017/03/170302143947.htm)"
  - "University of Washington (2019). [First fully automated DNA data storage](https://www.washington.edu/news/2019/03/21/first-fully-automated-dna-data-storage/)"
  - "Frontiers in Immunology (2025). [Review article on logic-gated CAR-T](https://www.frontiersin.org/journals/immunology/articles/10.3389/fimmu.2025.1545270/full)"
  - "EurekAlert (2022). [News on the DishBrain study in Neuron](https://www.eurekalert.org/news-releases/967286)"
  - "Cai H., Guo F. et al. (2023). [Brain organoid reservoir computing for artificial intelligence](https://www.nature.com/articles/s41928-023-01069-w). Nature Electronics"
  - "Live Science (2025). [News on the launch of Cortical Labs' CL1](https://www.livescience.com/technology/computing/worlds-1st-computer-that-combines-human-brain-with-silicon-now-available)"
  - "Scientific American. [These living computers are made from human neurons](https://www.scientificamerican.com/article/these-living-computers-are-made-from-human-neurons/)"
  - "Atlas Data Storage (2025). [Introducing a new era for data: the Atlas Eon 100](https://www.atlasbase.com/blog/introducing-a-new-era-for-data-the-atlas-eon-100)"
  - "arXiv (2025). [Preprint on the limitations of brain organoids](https://arxiv.org/pdf/2508.20850) (not yet peer reviewed)"
---
## Introduction {#intro}

Our brain runs on about 20 watts, roughly the same as a small light bulb. The Frontier supercomputer in the United States, by contrast, needs 21 megawatts to compute at around 1 exaFLOP, or a billion billion operations per second, which a research team from Johns Hopkins University estimates is comparable to the human brain.

The question that follows is this: if living things can compute so economically, can we turn biological materials into computers? That is the challenge of biocomputing, which in 2025 saw its first product actually go on sale.

## What is biocomputing? {#what}

Biocomputing, or computing with biological systems, means letting molecules or living cells do the processing or data storage themselves. Put simply, DNA or cells become the hardware in place of silicon chips. Two things attract scientists. The first is the very low energy use described above. The other is parallel computation, because billions of DNA strands in a single test tube can all react at the same time.

## Four main approaches {#approaches}

Biocomputing can be roughly divided into four approaches. Each uses a different biological material, and they are not equally ready for real use.

### 1. DNA computing {#dna-computing}

This approach uses base pairing, A with T and G with C, as the computing mechanism. Information is written as a sequence of bases, and the DNA strands are left to pair with each other in a test tube.

In September 2025, Kevin Cherry and Lulu Qian of Caltech reported in Nature that a neural network built from DNA could learn from examples on its own in a test tube, and then classify handwriting it had never seen before. The weakness is that it is very slow, because each round of reactions takes several hours.

### 2. DNA data storage {#dna-storage}

The principle is to convert 0s and 1s into the letters A, T, C and G, then synthesize DNA in that order. To read it back, a sequencer is used. If you think of DNA as a notebook, it is an extremely small one that can keep information for a long time without electricity.

In 2017, Yaniv Erlich's team reached a density of 215 petabytes per gram of DNA.

Then in 2019, Microsoft and the University of Washington built the first automated system, which wrote the word "hello" into DNA and read it back, although the whole process took 21 hours.

### 3. Cellular computing (genetic circuits in cells) {#cellular}

This approach designs sets of genes and puts them into cells so that they work like logic gates in an electrical circuit: they receive signals and then decide which protein to produce. Its foundations come from two studies published in Nature in 2000: the genetic toggle switch, which works like an on-off switch, and the repressilator, which makes genes switch on and off rhythmically.

This line of work has already reached patients. One example is logic-gated CAR-T, which attacks a cell only when it finds the required antigens, for instance two kinds of antigen at the same time, reducing the chance of destroying normal cells. Phase 1 and phase 2 clinical trials are now under way.

### 4. Organoid intelligence (OI) {#organoid-intelligence}

This approach grows human neurons from iPSCs (induced pluripotent stem cells), stem cells obtained by reprogramming skin cells, into tiny pieces of brain tissue called brain organoids. These are then placed on a multi-electrode array so that signals can be sent in and read out.

In 2022, the DishBrain study in the journal Neuron showed that about 800,000 human and mouse neurons in a culture dish learned to play the game Pong within five minutes.

The following year, Feng Guo's team at Indiana University had a brain organoid listen to sounds and tell who was speaking. Its accuracy rose from about 51% to 78% after two days of training.

## From the lab to a real product {#market}

2025 was the first year that biocomputing had a product on the market. In March, Cortical Labs, a company in Melbourne, Australia, and the same team behind DishBrain, launched the CL1, a computer that keeps about 800,000 human neurons on a silicon chip. The unit has a built-in system that feeds the cells and keeps them alive. It costs about 35,000 US dollars, and shipping began in June 2025. Those who do not want to buy a unit can rent one through the cloud, a service the company calls Wetware-as-a-Service.

{{figure src="biocomputing-cl1.jpg" alt="The Cortical Labs CL1, a long white and green unit with a clear lid showing the tubes and parts inside" caption="The CL1 by Cortical Labs" credit="Miracify"}}

In Switzerland, FinalSpark has let researchers rent organoids remotely through its Neuroplatform since May 2024, at 500 dollars per month. The system has 16 organoids, each containing about 10,000 neurons.

{{figure src="biocomputing-neuroplatform.jpg" alt="Close-up photograph of four organoids in a row on an electrode array, with signal lines running downward" caption="Four organoids on the Neuroplatform electrode array" credit="FinalSpark"}}

In DNA storage, Atlas Data Storage, a company spun out of Twist Bioscience, announced the Atlas Eon 100 service on 2 December 2025, claiming it can hold 60 petabytes in 60 cubic inches. The service is designed for data that is written once and rarely read again, such as records that must be kept permanently.

## Challenges and limitations {#limits}

The advantages in energy and data density are real, but before biocomputing can be used more widely, at least four problems have to be solved.

1. Speed. Chemical reactions are far slower than electrical signals in a chip. Microsoft's system took 21 hours to write and read a single word, and DNA circuits take several hours for each round of computation.
2. Errors. Synthesizing and reading DNA can introduce mistakes, and signals from neurons are very noisy, so another layer of error correction is needed.
3. Cell lifespan. FinalSpark's organoids live for about 100 days on average. When they die, new ones must be grown, and they will never be exactly the same as the old ones, whereas silicon chips can be manufactured identically every time.
4. Scaling up. Organoids have no blood vessels, so oxygen only penetrates an outer layer about half a millimetre thick, and they cannot grow large. Another bottleneck is connecting them to digital systems, because the cells must stay in liquid and need someone to look after them.

Given these limitations, over the next several years biocomputing will probably be used to complement silicon computers in specialized tasks, such as permanent data storage or experiments that require learning from small amounts of data. Replacing the chips in phones or laptops is still a long way off.
