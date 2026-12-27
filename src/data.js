// All site content lives here. Edit this file to update the page.

export const profile = {
  name: "Paulina Muzaj",
  tagline: "software · quantum · ML",
  email: "paula.muzaj@gmail.com",
  github: "https://github.com/paulamuzaj",
  lede: {
    before: "Engineering student working where ",
    mark: "creativity and technology meet",
    after:
      ". I put the most emphasis on the intersection of code, design and music. Recently, I have been delving into quantum information, both through research and specialised courses. I love turning abstract ideas into something you can see, hear or use.",
  },
  facts: [
    ["Based", "Wrocław, PL"],
    ["Study", "WUST — Eng. (inż.)"],
    ["Dev", "WMS_DEV board", "https://wmsdev.pl"],
    ["Research", "KN Qubit", "https://qubit.pwr.edu.pl/?lang=pl"],
    ["Papers", "2 (2026)"],
  ],
};

export const projects = [
  {
    title: "Odra5 Fidelity Routing",
    kind: "Research · Quantum HW",
    sub: "Fidelity-aware metaheuristics for circuit transpilation on a 5-qubit star-topology QPU (IQM).",
    // Odra5 coupling graph from the GCMM poster (Fig. 1): hub + leaves TL, TR, BL, BR with CZ fidelities
    topology: {
      hub: "Q2",
      leaves: [["Q0", 0.9749], ["Q1", 0.9742], ["Q3", 0.9856], ["Q4", 0.972]],
      caption: "Odra5 coupling graph · CZ fidelities (IQMFakeAdonis)",
    },
    intro: [
      {
        text: "Working within the limits of the QPU's star architecture, where all two-qubit traffic passes through one central qubit. I worked on this topology bottleneck by co-designing routing algorithms that choose the paths with the lowest estimated error, not just the shortest ones."
      },
      {
        label: "Research question",
        text: "How close do heuristic routers come to the exact optimum when the objective is estimated circuit fidelity?",
      },
    ],
    brief: [
      {
        label: "Objective",
        text: "Circuit fidelity as the product of gate fidelities.",
      },
      {
        label: "Methods",
        items: [
          "Shared encoding: initial layout + DAG-consistent gate order + per-gate decision naming an operand, not a coupler — every candidate is a legal circuit.",
          "Tabu Search and Genetic Algorithm on a shared encoding, random search as control.",
          "Exact optimum (dynamic programming, Dijkstra over all 120 layouts) as ground truth; 20 seeds, Wilcoxon + Holm.",
        ],
      },
    ],
    stats: [
      ["5.1–5.4%", "lower gate cost"],
      ["103", "circuits"],
    ],
    points: [
      "Tabu Search and Genetic Algorithm routers that use per-coupler CZ fidelities to minimise estimated circuit error.",
      "Confirmed by noisy simulation in Qiskit Aer: estimated cost agrees with simulated fidelity (Spearman 0.987–0.998), and Tabu Search raises simulated fidelity by 4.3–4.5%. No hardware runs yet.",
      "Shipped as a tested Python package with CI — regression tests reproduce the paper's numbers exactly.",
    ],
    tags: ["Qiskit", "Qiskit Aer", "iqm-client", "pytest", "CI"],
    links: [
      { label: "GitHub", href: "https://github.com/ComprexEu/odra5-fidelity-routing" },
      { label: "Paper", href: "#papers" },
    ],
  },
  {
    title: "QRNG Key Generation",
    kind: "Research · Quantum cryptography",
    invert: true, // negative card: black background, white text
    seeThrough: true,
    sub: "Private One-Time Pad keys from a public quantum bitstream on the ODRA-5 QPU. Published at DepCoS-RELCOMEX 2026 (Springer LNNS).",
    figureStyle: "slide", // green background + red border, like the conference slide (this card only)
    figure: [
      { src: "/images/qrng-original.png", caption: "Original image", alt: "Original photo" },
      { src: "/images/qrng-encrypted.png", caption: "Encrypted image", alt: "The photo XORed with the quantum key: pure noise", pixel: true },
      { src: "/images/qrng-decrypted.png", caption: "Decrypted image", alt: "The photo restored with the exact key" },
    ],
    stats: [
      ["1M", "QPU shots"],
      ["p 0.9997", "K–S after debiasing"],
    ],
    protocol: {
      text: "Designed a protocol meeting the requirements of the one-time pad, inspired by the “short key” dream. It is split into 3 stages:",
      stages: [
        "Quantum inject entropy (Hadamard)",
        "Extraction: von Neumann debiasing",
        "Selection: shared “short key”",
      ],
    },
    points: [
      "Von Neumann debiasing removes the QPU's hardware bias: K–S p 0.0000 → 0.9997.",
      "The raw quantum stream can be public: security lives in the algorithm, not the channel.",
      "OTP demo: the image XORed with the key becomes pure noise and decrypts only with the exact key.",
    ],
    tags: ["Python", "Qiskit", "ODRA-5", "OTP", "von Neumann"],
    links: [{ label: "Paper", href: "https://link.springer.com/chapter/10.1007/978-3-032-27927-9_27" }],
  },
{
  title: "PINN vs QAPINN",
  kind: "ML × Quantum",
  sub: "What does a quantum layer change in a physics-informed neural network?",
  cornerNote: "WISER 2026 × BQP Challenge",
  result: { label: "Result", text: "QAPINN had the lowest average error (0.195 vs. 0.227), but the results overlap across three seeds, so this does not show a quantum advantage." },
  diagram: { src: "/images/pinn-architecture.svg", alt: "Architecture of both networks: the PINN has three hidden layers of 20 tanh neurons; in the QAPINN the first one is replaced by a 4-qubit quantum circuit" },
  figure: [{ src: "/images/pinn-heatmaps.png", alt: "Heatmaps of u(x, t) for the Burgers equation: exact solution, PINN and QAPINN, on one colour scale" }],
  brief: [
    { label: "Problem", text: "Burgers' equation develops a sharp front that is hard to resolve. A PINN learns the solution from the equation itself, with no mesh and no solution data." },
    { label: "Research question", text: "What changes when the first hidden layer is replaced by a variational quantum circuit (VQC)?" },
  ],
  points: [
  "The network takes a position x and a time t and returns the predicted fluid velocity u(x, t).",
  "Loss: how far the output is from satisfying the equation and the initial and boundary conditions at randomly chosen points. It is minimized by two optimization algorithms, Adam and then L-BFGS, with gradients from backpropagation.",
  "Compared four models with the same small training budget, including a classical network of similar size and a circuit without CNOT gates. The final error was measured against the exact solution.",
],
  tags: ["PyTorch", "PennyLane", "SciPy"],
  links: [{ label: "GitHub", href: "https://github.com/paulamuzaj/Physics-InformedNeuralNetworks" }],
  },
  {
    title: "Flooow",
    figureStyle: "butter",
    cover: true, // black strip with the number, then the screenshot edge to edge down to the title
    kind: "Audio · Neuro",
    figure: [{ src: "/images/flooow-now.png", alt: "Flooow player view: waveform of the current track with beat strength, grid deviation, syncopation, density and bass level plotted over time" }],
    sub: "Synchronizing brain waves to a common pulse — predicting when a track's beat is strong and steady enough to synchronize to, from audio alone.",
    points: [
      "Educational app exploring how listeners may synchronize to a track's beat, using a model inspired by neural entrainment research.",
      "Noisy Adler-oscillator sync model driven by beat strength and timing evenness; tempo, syncopation, bass and loudness measured over time.",
      "DJ mode picks the next track and suggests the transition.",
    ],
    tags: ["FastAPI", "librosa", "SciPy", "Keras", "React + Vite"],
    links: [{ label: "GitHub", href: "https://github.com/paulamuzaj/Flooow" }],
  },
  {
    title: "AkadeO",
    kind: "Product · Team lead",
    sub: "University course browser built by WMS_DEV. Project Manager & Frontend Developer.",
    invert: true,
    figure: [{ src: "/images/akadeo-rate.jpg", alt: "AkadeO course rating screen" }],
    points: [
      "Designed the frontend architecture; building it in SvelteKit and TypeScript on top of a Java (Spring Boot) REST backend.",
      "Run the team's GitHub workflow: PR reviews, task assignment, documentation.",
    ],
    tags: ["SvelteKit", "TypeScript", "REST", "Scrum"],
    links: [{ label: "wmsdev.pl", href: "https://wmsdev.pl" }],
  },
];

export const papers = [
  {
    year: 2026,
    title: "Fidelity-Aware Metaheuristics for Quantum Circuit Transpilation on the Odra5 Star Topology",
    authors: ["M. Bożejko", "P. Muzaj", "P. Sulikowski", "A. Torentz"],
    venue: "GCMM 2026", href: "https://wit.pwr.edu.pl/aktualnosci/naukowcy-i-studenci-wit-wspoltworzyli-kongres-gcmm-2026-639.html",
    rest: ", Wrocław",
  },
  {
    year: 2026,
    title: "Hybrid Algorithm for Secure Key Generation Using Quantum Randomness Enhancement",
    authors: ["P. Muzaj", "P. Sulikowski"],
    venue: "DepCoS-RELCOMEX 2026",
    rest: ", LNNS, Springer",
    url: "https://link.springer.com/chapter/10.1007/978-3-032-27927-9_27",
  },
];

export const stack = [
  ["Quantum", "transpilation, QRNG, QML, iqm-client, Qiskit, Qiskit Aer, PennyLane, IQM, QPU"],
  ["Python", "NumPy, SciPy, pandas, Matplotlib, FastAPI, pyproject packaging, type hints, pytest"],
  ["Machine learning", "PyTorch, TensorFlow/Keras, scikit-learn, PINNs, leak-free train/val/test"],
  ["Optimization", "routing, local search and evolutionary algorithms, dynamic programming, benchmarking"],
  ["Software Engineering", "TypeScript, React, Next.js, SvelteKit, REST, SQL, Git, GitHub Actions, code review, Scrum"],
];
