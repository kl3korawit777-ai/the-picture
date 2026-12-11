---
short_title: CRISPR and AlphaFold
lead: This article explains how CRISPR and AlphaFold work, what they are used for and where their limits lie, based on research and reliable sources.
description: How CRISPR and AlphaFold work, their uses and their limitations
references:
  - "The Royal Swedish Academy of Sciences. Press release: The Nobel Prize in Chemistry 2020. 7 October 2020. https://www.nobelprize.org/prizes/chemistry/2020/press-release/"
  - "The Royal Swedish Academy of Sciences. Press release: The Nobel Prize in Chemistry 2024. 9 October 2024. https://www.nobelprize.org/prizes/chemistry/2024/press-release/"
  - "U.S. Food and Drug Administration. FDA Approves First Gene Therapies to Treat Patients with Sickle Cell Disease. 8 December 2023. https://www.fda.gov/news-events/press-announcements/fda-approves-first-gene-therapies-treat-patients-sickle-cell-disease"
  - "U.S. Food and Drug Administration. CASGEVY (exagamglogene autotemcel). https://www.fda.gov/vaccines-blood-biologics/casgevy"
  - "Abramson J, Adler J, Dunger J, et al. Accurate structure prediction of biomolecular interactions with AlphaFold 3. Nature. 2024;630(8016):493-500. doi:10.1038/s41586-024-07487-w"
  - "AlphaFold Protein Structure Database. EMBL-EBI and Google DeepMind. https://alphafold.ebi.ac.uk/"
  - "European Molecular Biology Laboratory. AlphaFold reveals the structure of the protein universe. 28 July 2022. https://www.embl.org/news/science/alphafold-200-million/"
  - "Meng H, Yan Y, Yi C, Li D, et al. Precise DNA base editing using AlphaFold3-based contact modelling. Nature. 2026;656(8127):463-473. doi:10.1038/s41586-026-10794-z"
  - "Musunuru K, Grandinette SA, Ahrens-Nicklas RC, et al. Patient-Specific In Vivo Gene Editing to Treat a Rare Genetic Disease. N Engl J Med. 2025. doi:10.1056/NEJMoa2504747"
  - "Wattanapanitch M, Damkham N, Potirat P, et al. One-step genetic correction of hemoglobin E/beta-thalassemia patient-derived iPSCs by the CRISPR/Cas9 system. Stem Cell Research & Therapy. 2018;9:46. doi:10.1186/s13287-018-0779-3"
  - "National Science and Technology Development Agency (NSTDA). Genomics Thailand: Present and Future. 2022. https://www.nstda.or.th/nac/2022/wp-content/uploads/2022/04/Genomics-Thailand-Present-and-Future.pdf"
  - "Announcement of the Ministry of Agriculture and Cooperatives on the certification of organisms developed through genome editing technology for agricultural use, B.E. 2567 (2024). Royal Thai Government Gazette, 16 July 2024 (in Thai)"
---
## Introduction {#intro}

Biotechnology is the use of living things, or parts of them, for our benefit, from familiar examples such as fermenting wine or using yeast to bake bread to the manufacture of medicines today.

Over the past 30 years or more, since the [[hgp|Human Genome Project]] began in 1990 and was completed in 2003, the field has advanced enormously, and two tools have visibly changed the way scientists work:

{{duo}}

**CRISPR (CRISPR-Cas9)**

A gene editing tool that can cut, splice, correct or change the genetic code (DNA) at a chosen position, with high precision.

---

**AlphaFold**

An AI system developed by Google DeepMind that predicts how a protein will fold into a three-dimensional structure, which helps scientists understand what that protein does.

{{/duo}}

Both technologies have received the highest recognition. CRISPR earned Emmanuelle Charpentier and Jennifer A. Doudna the Nobel Prize in Chemistry in 2020.

Then in 2024, Demis Hassabis and John Jumper received the Nobel Prize in Chemistry for predicting protein structures with AlphaFold, sharing it with David Baker, who was honoured for computational protein design.

## CRISPR {#crispr}

CRISPR was adapted from the immune system of bacteria, which they use to remember and cut the DNA of viruses that have invaded before. Researchers adapted this mechanism to cut DNA at any chosen position simply by changing the sequence of the [[grna|guide RNA]].

This is what makes CRISPR easier to use than earlier gene editing tools. Older tools required a new protein to be designed and built every time the target position changed, which took a lot of time and money. With CRISPR, changing a short guide RNA is enough to change the target, so research can be done much faster and more cheaply.

The challenge lies in finding the position. The human genetic code has 3 billion letters, which would be about 2 metres long if stretched out in a straight line, yet the spot that needs fixing is only 10 to 20 letters long.

### Components {#parts}

| Component | Function | Analogy |
| --- | --- | --- |
| Cas9 | Cuts DNA at the chosen spot to remove a faulty gene | Molecular scissors |
| guide RNA (gRNA) | Finds the position of the DNA to be edited in the cell | GPS |
| [[pam\|PAM]] | A short DNA sequence next to the target that Cas9 must detect. Without a PAM, Cas9 will not act even if the code matches | Security system |

{{figure src="crispr-cas9-system.png" alt="Diagram of the CRISPR-Cas9 system showing the gRNA bound to target DNA, the PAM sequence and the Cas9 cut site" caption="The CRISPR-Cas9 system" credit="Bioneer (https://eng.bioneer.com)"}}

### How it cuts and repairs {#mechanism}

1. Cas9 binds to the gRNA and scans for DNA that has a PAM.
2. When it finds a PAM and the target sequence pairs with the gRNA, Cas9 cuts both strands of the DNA near the PAM.
3. The cell repairs the break in one of two ways.

| Repair method | Description |
| --- | --- |
| NHEJ (non-homologous end joining) | Joins the broken ends directly without a template, often adding or removing a few bases |
| HDR (homology-directed repair) | Repairs using a supplied DNA template |

{{mech}}

{{figure src="crispr-cas9-mechanism.jpg" alt="Diagram of CRISPR-Cas9 cutting DNA, followed by repair through NHEJ or HDR" caption="How CRISPR-Cas9 works" credit="Iota Sciences (https://iotasciences.com)"}}

The world's first CRISPR medicine, Casgevy, was approved by the US Food and Drug Administration on 8 December 2023 for sickle cell disease, followed by transfusion-dependent thalassemia.

Casgevy works by taking the patient's stem cells out of the body, editing them, and then putting them back. The advantage is safety, because the cells can be checked first. The drawback is that it only works for cells that can be taken out; you cannot remove a whole brain or liver to edit it.

{{figure src="casgevy.jpg" alt="Logo of the medicine Casgevy (exagamglogene autotemcel)" caption="Casgevy" credit="Vertex Pharmaceuticals (https://casgevy.com)"}}

## AlphaFold {#alphafold}

AlphaFold is Google DeepMind's artificial intelligence that predicts the three-dimensional shape of a protein from its genetic code.

Proteins are chains of amino acids that fold into specific three-dimensional shapes, and the shape determines the function.

A protein works according to the shape it folds into, just as a key needs the right grooves to open a lock. To design a drug that binds a particular protein, you first need to know its shape. Finding that shape used to require firing X-rays from every direction and assembling the picture, taking years for a single structure, and some proteins remained unsolved after decades of work.

AlphaFold takes a protein's amino acid sequence, together with comparisons against the sequences of related proteins from other organisms (a multiple sequence alignment), feeds them into a neural network trained on known protein structures, and outputs the three-dimensional positions of the atoms in the protein.

It works somewhat like an image-generating AI. The latest version starts from a randomly scattered cloud of atoms and gradually arranges them into a structure. Version 2 could only predict the protein itself, while version 3, released in May 2024, can also predict how a protein binds to drugs, DNA or RNA, which is what the drug industry really needs.

Over 50 years, scientists around the world together determined about 200,000 structures. AlphaFold released 214 million within just a few years, free for anyone to use.

### The pLDDT score {#plddt}

AlphaFold gives a pLDDT score (0 to 100) for each amino acid position.

| pLDDT | General meaning |
| --- | --- |
| Above 90 | Very high confidence |
| 70 to 90 | Confident |
| 50 to 70 | Low confidence |
| Below 50 | Very low confidence |

{{figure src="plddt-accuracy.jpg" alt="Protein structures predicted by AlphaFold, coloured by pLDDT score, with a PAE plot" caption="Evaluating the accuracy of model predictions. pLDDT confidence measure in the B factor field (a) N monomer, (b) N dimer, (c) PAE plot for N dimer, images were generated by UCSF ChimeraX, version 1.6.1." credit="ResearchGate (https://researchgate.net)"}}

## How CRISPR and AlphaFold work together {#together}

Cas9 is a protein, and AlphaFold is the best tool humanity has for understanding proteins.

A persistent problem with CRISPR is cutting in the wrong place ([[offtarget|off-target]]). Sometimes the gRNA binds to a site that resembles the target but does not match every base, so Cas9 cuts there. This is an important safety issue, especially when treating disease.

Another problem is size. Genes are usually delivered into the body by viruses that have been made harmless, but a virus can only carry so much, and most Cas proteins are too large to fit. One team used AlphaFold to shorten the Cas13 enzyme by 250 to 270 amino acids, small enough to fit into a viral vector.

## How can Thailand benefit? {#thailand}

Genomics Thailand began in 2019 with a budget of 4.5 billion baht, aiming to sequence the genomes of 50,000 Thai people, covering cancer, rare diseases, chronic diseases, infectious diseases and the choice of medicines suited to each person's genetics.

However, researchers in the field see the real gaps in manpower and manufacturing. BIOTEC's pilot plant, opened in 2023, has a capacity of 300 litres, very small compared with what gene therapy requires, and most of the budget still flows to downstream technology rather than basic research.
