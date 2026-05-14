export const topics = [
  {
    number: "01",
    id: "t1_sandhi",
    tier: 1,
    title: "Paninian Sandhi Rule Engine with Neural Disambiguation",
    shortSummary:
      "Hybrid FST + neural model to resolve sandhi ambiguity in unannotated Sanskrit running text using Ashtadhyayi rewrite rules.",
    coreProblem:
      "Sanskrit sandhi rules govern how sounds merge at word and morpheme boundaries. Panini codified these as rewrite rules in the Ashtadhyayi (chapters 6.1, 8.3–8.4). The problem: sandhi application at word boundaries in running text is ambiguous — the same surface string can arise from multiple underlying word sequences. This project builds a hybrid FST-based rule engine plus neural disambiguation model to split and join sandhi in unannotated Sanskrit text.",
    whySanskrit:
      "Sandhi is formally defined in Panini's grammar as a complete rewrite system. No reconstruction or approximation is needed — the rules exist. No other natural language has this property. This makes Sanskrit the ideal testbed for hybrid symbolic-neural NLP where the symbolic component is provably complete.",
    background:
      "Basic NLP, finite-state automata, Python programming, introductory Sanskrit grammar (Laghu-Siddhanta-Kaumudi level), familiarity with morphological analysis concepts.",
    difficulty: 4,
    timeline: "6–10 months",
    risk: "Low",
    novelty: "Moderate",
    studentFeasible: true,
    milestones: [
      "Implement FST rule engine for primary sandhi types from Ashtadhyayi (2 months)",
      "Annotate 5,000 ambiguous word-boundary instances from DCS corpus (3 months)",
      "Train BiLSTM or BERT disambiguation model (2 months)",
      "Evaluation, error analysis, paper draft and submission (3 months)"
    ],
    whyStrongPaper:
      "The hybrid symbolic-neural angle — provably complete rules plus learned disambiguation — is a principled contribution. DCS provides enough data for statistically valid evaluation. The sandhi problem is widely known in the computational Sanskrit community but no clean public hybrid solution exists.",
    datasets: [
      {
        label: "Digital Corpus of Sanskrit (DCS) — 560K+ sentences",
        url: "https://www.sanskrit-linguistics.org/dcs/"
      },
      {
        label: "Sanskrit Heritage Site (INRIA) — Sandhi Analyzer",
        url: "https://sanskrit.inria.fr/"
      },
      {
        label: "GRETIL — Gottingen Register of Electronic Texts",
        url: "https://gretil.sub.uni-goettingen.de/"
      },
      {
        label: "SanskritShala Annotated Corpus (IIT Delhi)",
        url: "https://sanskritshala.org/"
      }
    ],
    venues: [
      {
        label: "ACL — Annual Conference on Computational Linguistics",
        url: "https://aclanthology.org/"
      },
      {
        label: "LREC-COLING 2025",
        url: "https://lrec-coling-2025.org/"
      },
      { label: "Workshop on Classical Language Computing (WCLC)", url: "https://wclc.io/" },
      { label: "TAL — Traitement Automatique des Langues", url: "https://www.atala.org/tal" }
    ],
    models:
      "OpenFST rule engine implementing Ashtadhyayi sandhi rules; BiLSTM or fine-tuned multilingual BERT for disambiguation; CRF for sequence-level decisions. Baseline: Sanskrit Heritage Site's segmenter.",
    metrics:
      "F1 on sandhi split/join, exact-match accuracy on DCS held-out set, rule coverage percentage, segmentation agreement with Sanskrit Heritage Site.",
    techStack: [
      "Python 3.10+",
      "OpenFST (pywrapfst)",
      "HuggingFace Transformers",
      "scikit-learn",
      "Sanskrit Heritage API"
    ],
    relatedPapers:
      "Hellwig & Nehrdich (2018) EMNLP — Sanskrit Word Segmentation; Huet (2009) Sanskrit Computational Linguistics (Springer); Krishna et al. (2016) COLING — Compound Identification."
  },
  {
    number: "02",
    id: "t1_karaka",
    tier: 1,
    title: "Karaka-Role Semantic Frame Induction via Paninian Case Grammar",
    shortSummary:
      "Map Sanskrit's six karaka semantic roles to FrameNet-style frames, enabling zero-shot semantic role labeling via morphological case lookup.",
    coreProblem:
      "Sanskrit's karaka system (Panini's Ashtadhyayi, Chapter 1.4) defines six semantic roles — kartr (agent), karma (patient), karana (instrument), sampradana (recipient), apadana (source), adhikarana (locus) — each realized by specific case suffixes. This project maps karakas to FrameNet-style semantic frames and builds a zero-shot semantic role labeler exploiting Sanskrit's explicit morphological marking.",
    whySanskrit:
      "Sanskrit case endings are morphologically overt and semantically grounded in Paninian theory — the world's most principled semantic role system. No surface syntax approximation is needed: karma is always accusative, karana is always instrumental. This makes zero-shot semantic role labeling possible by morphological lookup alone, something structurally impossible in English.",
    background:
      "Computational semantics, dependency parsing, Sanskrit case morphology, PropBank/FrameNet familiarity, basic graph neural networks.",
    difficulty: 5,
    timeline: "8–12 months",
    risk: "Low–Medium",
    novelty: "High",
    studentFeasible: true,
    milestones: [
      "Design karaka annotation schema and annotate 2,000 sentences from Sanskrit Treebank (3 months)",
      "Build rule-based morphological baseline via case-suffix lookup (2 months)",
      "Train GNN-based frame labeler over dependency graph (3 months)",
      "Cross-lingual evaluation against English PropBank and paper draft (4 months)"
    ],
    whyStrongPaper:
      "Karaka-to-frame mapping has no direct prior work in computational form. The zero-shot angle — using morphology as a free supervision signal — is a clean, principled contribution that reviewers will find elegant. Connects Sanskrit linguistics to mainstream SRL research.",
    datasets: [
      { label: "Sanskrit Dependency Treebank (IIIT Hyderabad)", url: "https://ltrc.iiit.ac.in/treebank_H2014/" },
      { label: "Digital Corpus of Sanskrit (DCS) — morphologically annotated", url: "https://www.sanskrit-linguistics.org/dcs/" },
      { label: "FrameNet 1.7 — Berkeley ICSI", url: "https://framenet.icsi.berkeley.edu/" },
      { label: "Sanskrit WordNet (IIT Bombay)", url: "https://www.cfilt.iitb.ac.in/wordnet/webswn/" }
    ],
    venues: [
      { label: "*SEM — Joint Conference on Lexical and Computational Semantics", url: "https://sites.google.com/view/starsem2024" },
      { label: "ACL Findings", url: "https://aclanthology.org/" },
      { label: "Journal of Language Modelling", url: "https://jlm.ipipan.waw.pl/" },
      { label: "COLING 2026", url: "https://coling2026.org/" }
    ],
    models:
      "Graph Neural Network over Sanskrit dependency tree; multilingual mBERT fine-tuned for karaka labeling; rule-based baseline via morphological lookup; cross-lingual transfer from English FrameNet.",
    metrics:
      "Frame accuracy, karaka labeling F1, role consistency across sentences, cross-linguistic semantic role alignment with English PropBank.",
    techStack: ["Python", "spaCy", "PyTorch", "DGL (Deep Graph Library)", "NetworkX", "HuggingFace Transformers"],
    relatedPapers:
      "Bharati et al. (1995) Paninian Perspective on NLP; Palmer et al. (2005) The Proposition Bank, CL 31(1); Shukla et al. (2022) Sanskrit Treebanking, TLT."
  },
  {
    number: "03",
    id: "t2_morpho",
    tier: 2,
    title: "Sanskrit Morphological Analyzer with Derivational Chain Awareness",
    shortSummary:
      "A parser that outputs complete derivational DAGs — the full genealogy of krt suffixes, taddhita suffixes, and samasa decompositions for any Sanskrit word.",
    coreProblem:
      "Existing Sanskrit morphological analyzers handle inflectional morphology but treat the stem as atomic. This project builds a parser that outputs complete derivational DAGs — the full chain of krt (verbal) suffixes, taddhita (nominal) suffixes, and samasa (compound) decompositions — giving the morphological genealogy of any Sanskrit word form, not just its inflectional analysis.",
    whySanskrit:
      "Sanskrit word formation rules (Unadi-sutras, krdanta, samasa) are generative, explicit, and formally enumerable in Panini's grammar. Derivational analysis is a well-posed formal problem unlike in English (where etymology is historical and irregular) or even Arabic (where root patterns are less fully compositional).",
    background:
      "Morphological theory, finite-state transducers, Sanskrit grammar (krt and taddhita suffixes, samasa types), computational phonology.",
    difficulty: 5,
    timeline: "10–14 months",
    risk: "Low",
    novelty: "Moderate–High",
    studentFeasible: true,
    milestones: [
      "Formalize derivational rules from Ashtadhyayi into FST-compatible form (2 months)",
      "Build FST for krt (primary nominal) derivations (3 months)",
      "Build FST for taddhita and samasa decompositions (3 months)",
      "DAG output format, evaluation harness, paper draft (3 months)"
    ],
    whyStrongPaper:
      "Derivational DAG output is genuinely new — no analyzer provides this. The formal grounding in Paninian grammar gives the paper a strong theoretical backbone. SIGMORPHON has explicit appetite for morphologically rich language work.",
    datasets: [
      { label: "Sanskrit Heritage Corpus (INRIA) — full dictionary", url: "https://sanskrit.inria.fr/DICO/" },
      { label: "Monier-Williams Sanskrit Dictionary (Cologne Digital)", url: "https://www.sanskrit-lexicon.uni-koeln.de/monier/" },
      { label: "Apte Practical Sanskrit Dictionary (Cologne Digital)", url: "https://www.sanskrit-lexicon.uni-koeln.de/apdicts/" },
      { label: "GRETIL Corpus — in-the-wild word forms", url: "https://gretil.sub.uni-goettingen.de/" }
    ],
    venues: [
      { label: "SIGMORPHON — Computational Morphology Workshop (at ACL)", url: "https://sigmorphon.github.io/" },
      { label: "LREC 2026", url: "https://lrec2026.org/" },
      { label: "Computational Linguistics Journal (MIT Press)", url: "https://direct.mit.edu/coli" },
      { label: "ACL Findings", url: "https://aclanthology.org/" }
    ],
    models:
      "Hierarchical FST with lattice composition (OpenFST); seq2seq model (T5-based) for out-of-vocabulary derivations; structured prediction for DAG output.",
    metrics:
      "Derivation accuracy on MW dictionary test set, DAG edit distance against hand-annotated gold, coverage on DCS hapax legomena, comparison with Sanskrit Heritage baseline.",
    techStack: ["Python", "OpenFST (pywrapfst)", "Indic NLP Library", "NetworkX (DAG output)", "HuggingFace T5"],
    relatedPapers:
      "Huet (2009) Sanskrit Heritage Platform, LNAI 5402; Kiparsky Sanskrit Phonology papers (Stanford); Hellwig (2016) Detecting Sentence Boundaries, COLING."
  },
  {
    number: "04",
    id: "t2_ocr",
    tier: 2,
    title: "Sanskrit Manuscript OCR with Devanagari Ligature Decomposition",
    shortSummary:
      "Pipeline combining ligature decomposition, Devanagari OCR, and Sanskrit LM post-correction for digitizing palm leaf manuscripts.",
    coreProblem:
      "Sanskrit manuscripts (palm leaf, paper) use conjunct consonants whose visual forms diverge strongly from modern digital Devanagari fonts. Standard OCR fails at 40–60% character error rate. This project builds: ligature decomposition (image patch → grapheme cluster) → Devanagari sequence recognition → morphological post-correction using a Sanskrit language model.",
    whySanskrit:
      "Sanskrit manuscript tradition spans 5,000+ documents in NAMAMI, IGNCA, Wellcome Trust, and BORI archives — one of the largest undigitized classical language corpora in the world. The conjunct consonant diversity in manuscripts is orders of magnitude richer than modern Hindi Devanagari, making this Sanskrit-specific, not generic OCR.",
    background:
      "Computer vision (CNNs, object detection), sequence-to-sequence models, Devanagari Unicode encoding, Sanskrit morphology, basic image processing.",
    difficulty: 6,
    timeline: "12–18 months",
    risk: "Medium",
    novelty: "High",
    studentFeasible: true,
    milestones: [
      "Ligature taxonomy survey and annotate 10,000 image patches (3 months)",
      "Train CNN ligature classifier and evaluate (3 months)",
      "Build end-to-end OCR pipeline integration (3 months)",
      "Sanskrit LM post-correction module with ablation study (4 months)",
      "Paper draft and demo system (2 months)"
    ],
    whyStrongPaper:
      "Combines computer vision and NLP in a real-world digitization problem with measurable cultural impact. ICDAR community actively seeks non-Latin script work. The LM post-correction novelty is the key NLP contribution on top of a computer vision base.",
    datasets: [
      { label: "NAMAMI Sanskrit Manuscript Database (IGNCA)", url: "https://ignca.gov.in/namami/" },
      { label: "IIT Bombay SAMANTAR Corpus", url: "https://ai4bharat.iitm.ac.in/samantar" },
      { label: "Wellcome Trust Sanskrit Manuscript Collection", url: "https://wellcomecollection.org/collections" },
      { label: "Bhandarkar Oriental Research Institute (BORI) Digitized Manuscripts", url: "https://borilib.org/" },
      { label: "Kaggle Devanagari Character Dataset (baseline)", url: "https://www.kaggle.com/datasets/rishianand/devanagari-character-set" }
    ],
    venues: [
      { label: "ICDAR — International Conference on Document Analysis and Recognition", url: "https://icdar2025.ieee-icdar.org/" },
      { label: "ACM DocEng", url: "https://doceng.org/" },
      { label: "ICFHR — International Conference on Frontiers in Handwriting Recognition", url: "https://icfhr2024.org/" },
      { label: "Digital Humanities Quarterly", url: "https://digitalhumanities.org/dhq/" }
    ],
    models:
      "CNN encoder (EfficientNet/ResNet) for ligature patches; CTC or attention decoder for grapheme sequences; Sanskrit LM (mBERT fine-tuned) for post-correction; contrastive learning for rare ligature classes.",
    metrics:
      "Character Error Rate (CER), Word Error Rate (WER), ligature F1, downstream morphological accuracy, comparison with Tesseract baseline.",
    techStack: ["PyTorch", "OpenCV", "Tesseract (baseline)", "HuggingFace Transformers", "Albumentations", "Label Studio"],
    relatedPapers:
      "Patel et al. Devanagari Script Recognition, Pattern Recognition Letters; Krishnan & Jawahar (2018) HindiOCR, ICDAR; IGNCA Digitization Initiative Reports."
  },
  {
    number: "05",
    id: "t2_kg",
    tier: 2,
    title: "Sanskrit Knowledge Graph from Amarakosha with Semantic Clustering",
    shortSummary:
      "Extract the world's oldest structured thesaurus (400 CE) into a formal knowledge graph aligned to WordNet and Wikidata.",
    coreProblem:
      "Amarakosha (Amarasimha, ~400 CE) is the world's oldest structured thesaurus — 10,000 words organized into semantic domains (kanda). This project extracts its latent ontological structure into a formal knowledge graph with typed relations (synonymy, hyponymy, domain membership, semantic field) and aligns it to WordNet and Wikidata.",
    whySanskrit:
      "Amarakosha encodes semantic categories absent from modern ontologies: degrees of water bodies, shades of sky at different times, emotional states of supernatural beings, weapon taxonomies. Its structure predates modern ontology engineering by 1,500 years and represents a fundamentally different cultural-semantic organization of the world — genuinely enriching for AI knowledge systems.",
    background:
      "Knowledge representation, ontology engineering (RDF/OWL), basic NLP, SPARQL query language, Sanskrit reading ability optional but helpful.",
    difficulty: 5,
    timeline: "8–12 months",
    risk: "Low–Medium",
    novelty: "High",
    studentFeasible: true,
    milestones: [
      "Parse Amarakosha kanda structure into RDF triple format (2 months)",
      "Build formal OWL ontology with typed semantic relations (3 months)",
      "WordNet synset and Wikidata entity alignment (2 months)",
      "Graph embedding training and link prediction evaluation (3 months)",
      "Paper draft and KG visualization (2 months)"
    ],
    whyStrongPaper:
      "Formalization of Amarakosha is a clean, well-scoped contribution. The Wikidata alignment creates a bridge between ancient Indian lexicography and modern linked data — a framing that excites both the NLP and digital humanities communities.",
    datasets: [
      { label: "Amarakosha Digitized Text (GRETIL)", url: "https://gretil.sub.uni-goettingen.de/gretil/corpustei/sa/dharma/amarakosha.htm" },
      { label: "Monier-Williams Sanskrit Dictionary (Cologne Digital)", url: "https://www.sanskrit-lexicon.uni-koeln.de/monier/" },
      { label: "Princeton WordNet 3.1", url: "https://wordnet.princeton.edu/" },
      { label: "Wikidata SPARQL Endpoint", url: "https://query.wikidata.org/" },
      { label: "Sanskrit WordNet (IIT Bombay)", url: "https://www.cfilt.iitb.ac.in/wordnet/webswn/" }
    ],
    venues: [
      { label: "K-CAP — Knowledge Capture Conference", url: "https://www.k-cap.org/" },
      { label: "ESWC — Extended Semantic Web Conference 2025", url: "https://2025.eswc-conferences.org/" },
      { label: "Semantic Web Journal (Elsevier)", url: "https://www.sciencedirect.com/journal/semantic-web" },
      { label: "ACL Findings", url: "https://aclanthology.org/" }
    ],
    models:
      "Rule-based triple extractor from Amarakosha kanda structure; entity linker to Wikidata/WordNet; graph embeddings (TransE, RotatE, ComplEx) via PyKEEN; SPARQL for querying.",
    metrics:
      "Link prediction MRR and Hits@k, WordNet synset alignment precision, expert linguist evaluation of novel relations, KG coverage of all Amarakosha entries.",
    techStack: ["Python", "RDFLib", "Neo4j", "PyKEEN (graph embeddings)", "SPARQLWrapper", "Gephi (visualization)"],
    relatedPapers:
      "McCrae et al. (2019) Open Linguistics Working Group, LREC; Nair & Pushpak (2021) Sanskrit WordNet, GWC; Amarakosha critical editions (BORI)."
  },
  {
    number: "06",
    id: "t3_semantic",
    tier: 3,
    title: "Sanskrit-Grounded Compositional Semantic Parser for Inference",
    shortSummary:
      "Convert Sanskrit sentences into executable logical forms (lambda calculus / FOL) using CCG parsing for QA over a Sanskrit knowledge base.",
    coreProblem:
      "Sanskrit's morphosyntax encodes argument structure explicitly enough to support compositional semantic parsing into formal logic (typed lambda calculus or first-order logic). This project builds a parser converting Sanskrit sentences into executable logical forms and uses it for question answering over a curated Sanskrit knowledge base. 'Ramo vanam gacchati' unambiguously maps to go(rama, vana) — no PP attachment ambiguity, no argument alternation noise.",
    whySanskrit:
      "Sanskrit case marking plus karaka semantics makes semantic compositionality more transparent than in any other language. The gap between syntax and semantics is smaller in Sanskrit than in English by a measurable, formal margin — making it the best natural language testbed for neurosymbolic semantic parsing.",
    background:
      "Formal semantics (lambda calculus, first-order logic), CCG parsing, dependency parsing, Sanskrit syntax (karaka theory), knowledge base construction, Python.",
    difficulty: 7,
    timeline: "14–20 months",
    risk: "Medium",
    novelty: "Very High",
    studentFeasible: false,
    milestones: [
      "Build CCG grammar fragment for Sanskrit clause types (3 months)",
      "Logical form annotation of 3,000 Sanskrit sentences (3 months)",
      "Neural semantic parser training (SEMPRE-style) (3 months)",
      "Knowledge base construction and QA evaluation dataset creation (3 months)",
      "End-to-end QA system evaluation and error analysis (3 months)",
      "Paper and demo system (3 months)"
    ],
    whyStrongPaper:
      "First formal compositional semantic parser for Sanskrit. The CCG grammar fragment is a standalone theoretical contribution. QA evaluation gives the paper an empirical grounding. Bridges computational Sanskrit linguistics with mainstream semantic parsing research — dual audience.",
    datasets: [
      { label: "Sanskrit Dependency Treebank (IIIT Hyderabad)", url: "https://ltrc.iiit.ac.in/treebank_H2014/" },
      { label: "GRETIL Ramayana and Mahabharata passages", url: "https://gretil.sub.uni-goettingen.de/" },
      { label: "SICK Relatedness Dataset (for cross-lingual eval)", url: "https://zenodo.org/records/2787612" }
    ],
    venues: [
      { label: "ACL 2026", url: "https://2026.aclweb.org/" },
      { label: "EMNLP 2025", url: "https://2025.emnlp.org/" },
      { label: "NAACL", url: "https://naacl.org/" },
      { label: "Journal of Logic, Language and Information (Springer)", url: "https://www.springer.com/journal/10849" }
    ],
    models:
      "Combinatory Categorial Grammar (CCG) parser for Sanskrit; neural semantic parser (SEMPRE/MAPO-style); hybrid rule-neural beam search; Z3 or Prolog for logical form execution.",
    metrics:
      "Denotation accuracy on QA pairs, logical form F1 against gold annotation, Treebank coverage, inference accuracy on curated Sanskrit reasoning problems.",
    techStack: ["Python", "AllenNLP", "SWI-Prolog", "Z3 theorem prover", "DRS toolkit", "spaCy"],
    relatedPapers:
      "Zettlemoyer & Collins (2005) UAI — Learning to Map Sentences to Logical Form; Liang et al. (2011) ACL — SEMPRE; Bharati et al. (1995) Paninian Perspective on NLP."
  },
  {
    number: "07",
    id: "t3_asr",
    tier: 3,
    title: "Sanskrit Low-Resource ASR with Phonological Rule Augmentation",
    shortSummary:
      "Sanskrit ASR system using formal siksa phonology to generate pronunciation variants and augment low-resource acoustic training data.",
    coreProblem:
      "Build a Sanskrit Automatic Speech Recognition system that leverages Sanskrit's formal phonological system (siksa treatises, Paninian phonology, Shiva Sutras) to augment acoustic training data. Sanskrit phonology distinguishes 48 phonemes with precise articulation rules — use these rules to generate synthetic pronunciation variants and improve robustness across Vedic (pitch-accented) and classical pronunciation styles.",
    whySanskrit:
      "Sanskrit phonology is the most precisely documented phonological system in human history. Panini's Shiva Sutras encode natural phoneme classes mapping directly onto modern distinctive feature theory. This formalization can constrain the ASR pronunciation lexicon in ways unavailable for any modern language.",
    background:
      "Speech processing (Kaldi/ESPnet2/Whisper fine-tuning), phonology, deep learning for audio (spectrograms, CTC), Sanskrit phoneme inventory, International Phonetic Alphabet (IPA).",
    difficulty: 7,
    timeline: "14–20 months",
    risk: "Medium",
    novelty: "High",
    studentFeasible: false,
    milestones: [
      "Sanskrit phoneme inventory and pronunciation lexicon from siksa texts (3 months)",
      "Baseline Whisper or ESPnet2 fine-tuning on Sanskrit speech (3 months)",
      "Phonological rule augmentation pipeline (allophonic substitution) (3 months)",
      "Vedic accent (udatta/anudatta/svarita) modeling as auxiliary task (4 months)",
      "Cross-speaker evaluation and comparison with zero-shot Whisper (3 months)",
      "Paper draft (2 months)"
    ],
    whyStrongPaper:
      "Phonological rule augmentation for ASR is novel in any language. Sanskrit's formal phonology gives this paper a theoretical depth that distinguishes it from standard fine-tuning papers. Interspeech actively seeks low-resource and non-English language work.",
    datasets: [
      { label: "SARAS Sanskrit Speech Dataset (IIT Madras / AI4Bharat)", url: "https://ai4bharat.iitm.ac.in/" },
      { label: "Samskrita Bharati Spoken Sanskrit Recordings", url: "https://samskritabharati.in/" },
      { label: "Vedavms Vedic Recitation Recordings", url: "https://vedavms.in/" },
      { label: "TDIL Sanskrit Speech Corpus (Ministry of IT, India)", url: "https://www.tdil-dc.in/" }
    ],
    venues: [
      { label: "Interspeech 2025/2026", url: "https://interspeech2025.org/" },
      { label: "ICASSP 2025 (IEEE)", url: "https://2025.ieeeicassp.org/" },
      { label: "LREC-COLING 2025", url: "https://lrec-coling-2025.org/" },
      { label: "ACL (Multimodal / Speech Track)", url: "https://aclanthology.org/" }
    ],
    models:
      "Whisper large-v3 fine-tuned on Sanskrit; ESPnet2 CTC-based ASR with phonological pronunciation lexicon; data augmentation via systematic allophonic substitution; Vedic accent classifier as auxiliary task.",
    metrics:
      "Word Error Rate (WER), Phoneme Error Rate (PER), Vedic accent recognition accuracy, cross-speaker robustness, delta WER over zero-shot Whisper baseline.",
    techStack: ["Python", "ESPnet2", "OpenAI Whisper", "Kaldi", "Praat", "torchaudio", "NeMo (NVIDIA)"],
    relatedPapers:
      "Radford et al. (2022) Whisper, OpenAI; Deo & Kiparsky Sanskrit Phonology papers (Stanford); Samskrita Bharati ASR project reports."
  },
  {
    number: "08",
    id: "t4_llm",
    tier: 4,
    title: "Sanskrit-Native LLM with Paninian Inductive Bias",
    shortSummary:
      "Pre-train or continually fine-tune an LLM with morpheme-aware tokenization, karaka-structured attention, and a Paninian rule-following auxiliary objective.",
    coreProblem:
      "Standard BPE tokenization destroys Sanskrit morphological structure, splitting sandhi-fused words arbitrarily. This project pre-trains or continually fine-tunes a language model using Sanskrit-specific inductive biases: morpheme-aware tokenization (sandhi-boundary respecting SentencePiece), karaka-structured attention heads, and a Paninian rule-following auxiliary training objective. Evaluated on a newly created SanskritGLUE benchmark.",
    whySanskrit:
      "No existing LLM handles Sanskrit morphology correctly. mBERT splits 'ramasya' (genitive of Rama) in ways that destroy the semantic content. A Paninian tokenizer preserves semantic compositionality at the subword level. Sanskrit is the cleanest test case for morphologically-informed LLM architecture that exists in any natural language.",
    background:
      "LLM pre-training (HuggingFace, DeepSpeed), tokenization algorithms (BPE, SentencePiece, Unigram), Sanskrit morphology, distributed GPU training, RLHF basics, benchmark design methodology.",
    difficulty: 8,
    timeline: "18–30 months",
    risk: "Medium–High",
    novelty: "Very High",
    studentFeasible: false,
    milestones: [
      "Corpus assembly (GRETIL + DCS + Sanskrit Wikipedia) and morpheme-aware tokenizer training (4 months)",
      "Baseline continual pre-training on Sanskrit corpus (4 months)",
      "Karaka-structured attention auxiliary objective implementation (4 months)",
      "SanskritGLUE benchmark creation with evaluation harness (4 months)",
      "Ablation study (tokenizer vs attention vs auxiliary objective) (4 months)",
      "Paper submission to ACL or EMNLP (4 months)"
    ],
    whyStrongPaper:
      "First morphologically-aware Sanskrit LLM with Paninian inductive bias. The SanskritGLUE benchmark itself is a contribution. Connects to the active area of non-English LLM research where top venues actively seek work. Ablation gives reviewers the falsifiability they require.",
    datasets: [
      { label: "Digital Corpus of Sanskrit (DCS) — 560K sentences", url: "https://www.sanskrit-linguistics.org/dcs/" },
      { label: "GRETIL Corpus — 100M+ tokens across texts", url: "https://gretil.sub.uni-goettingen.de/" },
      { label: "Sanskrit Wikipedia", url: "https://sa.wikipedia.org/" },
      { label: "TITUS Vedic Corpus (Frankfurt)", url: "https://titus.uni-frankfurt.de/" },
      { label: "SAMANTAR Multilingual Parallel Corpus (AI4Bharat)", url: "https://ai4bharat.iitm.ac.in/samantar" },
      { label: "Sanskrit Heritage — for tokenizer training", url: "https://sanskrit.inria.fr/" }
    ],
    venues: [
      { label: "ACL 2026", url: "https://2026.aclweb.org/" },
      { label: "EMNLP 2025", url: "https://2025.emnlp.org/" },
      { label: "ICLR 2026 (if architectural novelty significant)", url: "https://iclr.cc/" },
      { label: "Transactions of ACL (TACL)", url: "https://transacl.org/" }
    ],
    models:
      "LLaMA-3 or Mistral-7B backbone; custom SentencePiece tokenizer with sandhi-boundary constraints; auxiliary karaka prediction head; morphological probing evaluation suite.",
    metrics:
      "Perplexity on DCS held-out, morphological probing accuracy, SanskritGLUE performance, cross-task transfer to Pali/Prakrit, comparison with mBERT and IndicBERT.",
    techStack: ["Python", "HuggingFace Transformers", "PyTorch", "DeepSpeed/FSDP", "SentencePiece (custom)", "wandb"],
    relatedPapers:
      "Devlin et al. (2018) BERT; Touvron et al. (2023) LLaMA 2 arXiv:2307.09288; Hellwig (2023) Morphological Boundaries in Sanskrit, ACL; IndicBERT (AI4Bharat)."
  },
  {
    number: "09",
    id: "t4_nyaya",
    tier: 4,
    title: "Agentic Sanskrit Reasoning System using Nyaya Inference Schemata",
    shortSummary:
      "Implement Nyaya's five-step pancavayava inference as a verifiable LLM agent architecture — an interpretable alternative to chain-of-thought prompting.",
    coreProblem:
      "Nyaya school (Gotama, ~200 BCE) formalizes five-step inference (pancavayava-anumana): pratijna (proposition), hetu (reason), udaharana (example with universal), upanaya (application), nigamana (conclusion). This project implements Nyaya inference as a verifiable multi-step reasoning agent where each step is a module with explicit validation, and compares it against standard chain-of-thought prompting on structured reasoning benchmarks.",
    whySanskrit:
      "Nyaya logic is the world's first formal inference system with explicit epistemological grounding (pramana theory). Its pancavayava structure maps naturally onto modern ReAct/ToT agent architectures but with built-in logical verifiability — the hetu (reason) is validated against a vyapti (universal pervasion) that can be checked against a KB, something LLM chain-of-thought cannot guarantee.",
    background:
      "LLM agent architectures (ReAct, DSPy, LangGraph), formal logic, Sanskrit philosophical texts (Nyayasutra, Tarkasamgraha), knowledge graph reasoning, structured generation, Python.",
    difficulty: 9,
    timeline: "24–36 months",
    risk: "High",
    novelty: "Extreme",
    studentFeasible: false,
    milestones: [
      "Formalize pancavayava as a structured JSON generation schema with validation rules (2 months)",
      "Annotate 1,000 Nyaya inference examples from Nyayasutra and Tarkasamgraha (4 months)",
      "Build verifiable hetu-nigamana validation module using Prolog/Z3 (4 months)",
      "End-to-end agent evaluation on curated reasoning benchmark (4 months)",
      "Comparison vs chain-of-thought and ToT baselines on LogiQA (3 months)",
      "Paper and philosophical implications essay (4 months)"
    ],
    whyStrongPaper:
      "No prior work exists on Nyaya-structured AI agents. The connection between a 2,200-year-old formal inference system and modern LLM agent architecture is both intellectually surprising and computationally principled. High potential for coverage in AI + philosophy communities simultaneously.",
    datasets: [
      { label: "Nyayasutra (Gotama) — Digitized at GRETIL", url: "https://gretil.sub.uni-goettingen.de/" },
      { label: "Tarkasamgraha (Annambhatta) — Digitized at GRETIL", url: "https://gretil.sub.uni-goettingen.de/" },
      { label: "LogiQA Reasoning Benchmark", url: "https://github.com/lgw863/LogiQA-dataset" },
      { label: "ReClor Logical Reasoning Dataset", url: "https://github.com/yuweihao/reclor" }
    ],
    venues: [
      { label: "NeurIPS (Reasoning / AI Track)", url: "https://neurips.cc/" },
      { label: "ICLR 2026", url: "https://iclr.cc/" },
      { label: "AI & Society (Springer)", url: "https://www.springer.com/journal/146" },
      { label: "Journal of Philosophical Logic (Springer)", url: "https://www.springer.com/journal/10992" }
    ],
    models:
      "LLM backbone (Sanskrit LLM or GPT-4 with Sanskrit-informed prompting); pancavayava schema as structured generation format; Z3 or SWI-Prolog for nigamana verification; DSPy for modular agent orchestration.",
    metrics:
      "Reasoning chain validity rate, hetu correctness verified against KB, nigamana accuracy, comparison vs CoT and ToT baselines, human expert evaluation by Sanskrit philosophers.",
    techStack: ["Python", "DSPy (Stanford)", "LangGraph", "SWI-Prolog", "Z3 theorem prover", "Neo4j", "GPT-4 API"],
    relatedPapers:
      "Yao et al. (2022) ReAct, ICLR 2023; Matilal (1998) Character of Logic in India, SUNY; Ganeri (2001) Philosophy in Classical India, Routledge; Khot et al. (2023) Decomposed Prompting, ICLR."
  },
  {
    number: "10",
    id: "t5_quantum",
    tier: 5,
    title: "Quantum-Geometric Representations of Sanskrit Morpho-Semantic Space",
    shortSummary:
      "Represent Sanskrit morphological paradigm tables as group-theoretic objects encoded as quantum circuits — testing quantum NLP compositionality advantages.",
    coreProblem:
      "Sanskrit's inflectional paradigm tables (8 cases x 3 numbers x 3 genders = 72 cells per nominal stem) have the algebraic structure of group cosets. This project represents Sanskrit word meanings as quantum states in a Hilbert space where grammatical transformations are unitary operators (implemented as quantum circuits), and tests whether quantum-geometric structure provides measurable advantages over classical vector spaces for Sanskrit compositionality.",
    whySanskrit:
      "Sanskrit paradigm tables are literally group-theoretic objects — the vibhakti-vacana-linga inflection space has clean algebraic structure not approximated anywhere else in natural language. The lambeq/DisCoCat framework applies categorical grammar to quantum NLP, and Sanskrit's formal Paninian grammar provides the cleanest possible input grammar for this framework. No other language offers this combination.",
    background:
      "Quantum computing (Qiskit/PennyLane), abstract algebra (group theory, Hilbert spaces, linear maps), category theory (basics), compositional distributional semantics (DisCoCat), Sanskrit morphology, PhD-level mathematics. Genuinely interdisciplinary: physics, mathematics, linguistics, and computer science.",
    difficulty: 10,
    timeline: "3–5 years (PhD-scale)",
    risk: "High",
    novelty: "Extreme / Potentially field-defining",
    studentFeasible: false,
    milestones: [
      "Algebraic formalization of Sanskrit inflection paradigm as a group action (6 months)",
      "ZX-calculus grammar encoding for Sanskrit clause types using lambeq (6 months)",
      "Quantum circuit encoding of karaka roles as unitary operators (6 months)",
      "Semantic similarity evaluation vs word2vec and GloVe baselines (6 months)",
      "IBM Quantum hardware proof-of-concept run (4 months)",
      "Theoretical paper on Sanskrit-quantum correspondence plus experimental results (8 months)"
    ],
    whyStrongPaper:
      "Defines a genuinely new sub-field: Quantum Classical Indian Language Processing (Q-CILP). Sanskrit's group-theoretic morphology is the cleanest possible argument for why quantum representations should outperform classical ones on at least one linguistic task. PRX Quantum and ACM TQC actively seek novel application domains.",
    datasets: [
      { label: "Digital Corpus of Sanskrit (DCS) — semantic evaluation", url: "https://www.sanskrit-linguistics.org/dcs/" },
      { label: "lambeq QNLP Toolkit (CQCL — Cambridge Quantum)", url: "https://github.com/CQCL/lambeq" },
      { label: "discopy — Categorical Quantum Circuit Library", url: "https://github.com/discopy/discopy" },
      { label: "IBM Quantum (Qiskit) — free tier access", url: "https://www.ibm.com/quantum" },
      { label: "SICK Relatedness Dataset (adapted for Sanskrit)", url: "https://zenodo.org/records/2787612" }
    ],
    venues: [
      { label: "PRX Quantum (APS — Nature-level journal)", url: "https://journals.aps.org/prxquantum/" },
      { label: "ACM Transactions on Quantum Computing", url: "https://dl.acm.org/journal/tqc" },
      { label: "QIP — Quantum Information Processing Conference", url: "https://qipconference.org/" },
      { label: "Foundations of Physics (Springer)", url: "https://www.springer.com/journal/10701" }
    ],
    models:
      "ZX-calculus circuits for Paninian grammar types (lambeq); variational quantum circuits (VQC) for semantic similarity; classical simulation via Qiskit Aer; Sanskrit inflection table encoder as group action circuit.",
    metrics:
      "Quantum circuit depth vs approximation quality tradeoff, semantic similarity Spearman correlation with human judgments, morphological completion task accuracy quantum vs classical, theoretical proof of Sanskrit-quantum correspondence.",
    techStack: ["Qiskit (IBM)", "PennyLane (Xanadu)", "lambeq (CQCL)", "discopy", "JAX", "Python"],
    relatedPapers:
      "Coecke et al. (2010) DisCoCat, Linguistic Analysis; Meichanetzidis et al. (2021) lambeq, QIP; Kartsaklis et al. (2021) lambeq library arXiv:2110.04236; Zeng & Coecke (2016) Quantum Algorithms for NLP, EPTCS."
  }
];
