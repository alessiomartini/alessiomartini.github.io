// Central content source for the site. Edit this file to update the page —
// index.html and js/main.js render everything from the SITE object below.
// No build step: just save and refresh.

const SITE = {
  profile: {
    name: "Alessio Martini",
    tagline: "Theoretical & Mathematical Physics — MSc",
    location: "University of Amsterdam (ITFA)",
    photo: "foto_alessio.jpg",
    cv: "pdfs/CV.pdf",
    intro: "Bridging quantum field theory and geometric physics with the quantitative study of complex social systems.",
  },

  // Detail pages for individual courses, rendered by course.html?id=<slug>.
  // Linked to from the matching entry in `education` below.
  courses: {
    "exploring-ai-for-q-physics": {
      title: "Exploring AI for (Q) physics",
      subtitle: "Exploring artificial intelligence for (quantum) physics",
      professor: "Evert van Nieuwenburg",
      professorHref: "https://www.linkedin.com/in/evert-van-nieuwenburg/",
      meta: "Adv. Topics in Theoretical Physics — DRSTP",
      links: [
        { label: "DRSTP course page", href: "https://www.drstp.nl/events/advanced-topics-in-theoretical-physics-autumn-2025/" },
        { label: "Materials (GitHub)", href: "https://github.com/everthemore/ATTP-2025" },
      ],
      sections: [
        {
          heading: "Abstract",
          body: "<p>As the complexity of (quantum) experiments grows, control methods that tune, optimize and design those experiments have to keep up. When full characterisation is no longer possible, machine learning methods may be able to extract control schemes from data. In this set of lectures we will explore several machine learning techniques and optimisation algorithms in their application to physics. We will also touch upon the topic of quantum games, both from a theoretical point of view and for their use as a playground for developing quantum machine learning models and AI agents.</p>",
        },
        {
          heading: "When & where",
          body: "<p>October–November 2025, at Leiden University.</p>",
        },
      ],
    },
    "topological-order-and-quantum-information": {
      title: "Topological Order and Quantum Information",
      professor: "Kareljan Schoutens",
      professorHref: "https://www.linkedin.com/in/kareljan-schoutens-39b30849/",
      meta: "Adv. Topics in Theoretical Physics — DRSTP",
      links: [{ label: "DRSTP course page", href: "https://www.drstp.nl/events/advanced-topics-in-theoretical-physics-autumn-2025/" }],
      sections: [
        {
          heading: "Abstract",
          body: "<p>Two-dimensional quantum systems with topological order are characterized by ground state degeneracies and anyonic excitations. The local indistinguishability of degenerate states makes them ideal candidates for storing quantum information. This course gives a detailed account of topological order in (fractional and non-abelian) quantum Hall systems and in lattice models (toric code and quantum double models), elucidating connections with Quantum Error Correction (QEC), Quantum Memory and schemes for Topological Quantum Computing (TQC).</p>",
        },
        {
          heading: "When & where",
          body: "<p>September–October 2025, at the University of Amsterdam.</p>",
        },
        {
          heading: "Prerequisites",
          body: "<p>It will be helpful if students have seen elements of quantum many-body theory, conformal field theory and mathematical structures such as fusion and braiding categories — but this prior knowledge is not required.</p>",
        },
      ],
    },
    "lattice-gauge-theory": {
      title: "Lattice Gauge Theory",
      subtitle: "Symmetry, duality, and topology in lattice gauge theories",
      professor: "Jasper van Wezel",
      professorHref: "https://jvanwezel.com/",
      meta: "Adv. Topics in Theoretical Physics — DRSTP",
      links: [{ label: "DRSTP course page", href: "https://www.drstp.nl/events/advanced-topics-in-theoretical-physics/" }],
      sections: [
        {
          heading: "Abstract",
          body: "<p>Lattice gauge theories are prevalent both in high and low energy physics, either as discrete approximations to a continuous field theory, or as a direct implementation of lattice models. Besides their inherent interest, they also provide a particularly nice background for illustrating the correspondence between quantum dynamics and classical equilibrium descriptions, the presence or absence of symmetry-breaking phase transitions, the use of duality transformations, and the role of topological defects in mediating phase transitions.</p><p>In this lecture series, we follow one of the classic texts on lattice gauge theory and discover how all these aspects emerge from very simple building blocks, starting from the famous Kramers–Wannier duality in the Ising model and, time permitting, ending up with accessible lattice descriptions of confinement and the Kosterlitz–Thouless phase transition.</p>",
        },
        {
          heading: "When & where",
          body: "<p>February–March 2025, at the University of Amsterdam.</p>",
        },
        {
          heading: "Recommended prior knowledge",
          body: "<ul><li><strong>Necessary</strong> — working knowledge of basic Quantum Field Theory.</li><li><strong>Useful</strong> — some familiarity with spin systems in condensed matter theory.</li></ul>",
        },
      ],
    },
    "computational-physics-lab": {
      title: "Computational Physics Lab",
      professor: "Michele Pepe",
      professorHref: "https://inspirehep.net/authors/993845",
      meta: "University of Milano-Bicocca",
      links: [{ label: "e-learning course page", href: "https://elearning.unimib.it/course/info.php?id=42985" }, { label: "My exercises and report", href: "https://github.com/alessiomartini/bsc-computational-physics-exercises" }],
      sections: [
        { heading: "Aims", body: "<p>Learning the basis of numerical calculus and how to solve scientific problems with a computer.</p>" },
        {
          heading: "Contents",
          body: "<p>Basic concepts of numerical analysis; deterministic methods for computing integrals; Monte Carlo methods and stochastic integration; probability distributions and the central limit theorem; numerical solution of differential equations; zeros of a function.</p>",
        },
        {
          heading: "Detailed program",
          body: "<ul><li><strong>Basic concepts</strong> — rounding and truncation error, storing numbers in a computer, conditioning and stability.</li><li><strong>Deterministic integration</strong> — trapezoidal rule, Simpson, Bode, Romberg and Gauss methods, with a focus on expected numerical accuracy.</li><li><strong>Monte Carlo methods</strong> — stochastic integration compared with deterministic techniques.</li><li><strong>Differential equations</strong> — Euler, leap-frog and Runge-Kutta methods.</li><li><strong>Zeros of a function</strong> — bisection and Newton-Raphson methods.</li></ul>",
        },
        { heading: "Prerequisites", body: "<p>Teachings of previous years. No special prerequisites beyond very basic coding concepts (variables, arrays, functions, loops). The coding language can be chosen between C and Fortran.</p>" },
        { heading: "Teaching form", body: "<p>Activity carried out in the computer lab: a few initial theoretical lectures present the numerical techniques, then each student works individually with the teacher's support.</p>" },
        { heading: "Textbook and teaching resource", body: "<p>Teacher's notes on the e-learning page; <em>Numerical Recipes</em> — Press, Teukolsky, Vetterling, Flannery (Cambridge University Press).</p>" },
        { heading: "Semester", body: "<p>Twice a week, first semester.</p>" },
        { heading: "Assessment method", body: "<p>Lab exercises write-up as a report (PDF, sent in advance), plus an oral exam discussing the exercises, the lab activity and the report.</p>" },
        { heading: "Office hours", body: "<p>Anytime, after an e-mail appointment.</p>" },
      ],
    },
    "mathematical-methods-for-physics": {
      title: "Mathematical Methods for Physics",
      professor: "Silvia Penati",
      professorHref: "https://scholar.google.com/citations?user=DRw8L7oAAAAJ&hl=en",
      meta: "University of Milano-Bicocca",
      links: [{ label: "e-learning course page", href: "https://elearning.unimib.it/course/info.php?id=29588#en" }],
      sections: [
        { heading: "Aims", body: "<p>Generalize the basic notions of analysis to the complex plane. Introduce the mathematical concepts required in the formulation of Quantum Mechanics.</p>" },
        {
          heading: "Contents",
          body: "<ol><li>Complex analysis: holomorphic functions, power series in the complex domain, Cauchy theorem, Laurent series, residue theorem, analytic continuation.</li><li>Linear, topological and Banach spaces; Hilbert spaces; Lp spaces; orthonormal bases; Fourier series; linear operators in Hilbert spaces; self-adjoint and unitary operators; spectral decomposition; Fourier and Laplace transforms.</li><li>Distributions.</li></ol>",
        },
        { heading: "Prerequisites", body: "<p>Contents of Analysis I, II, and \"Algebra and Geometry\".</p>" },
        { heading: "Teaching form", body: "<p>Class lectures (5 CFU) and tutorials (3 CFU).</p>" },
        {
          heading: "Textbook and teaching resource",
          body: "<p>Michela Petrini, Gianfranco Pradisi, Alberto Zaffaroni — <em>A Guide to Mathematical Methods for Physicists</em> (World Scientific); J. Bak, D.J. Newman — <em>Complex Analysis</em> (Springer); L. Debnath, P. Mikusiński — <em>Hilbert Spaces with Applications</em> (Elsevier); G. Cicogna — <em>Metodi Matematici della Fisica</em> (Springer). Exercises: M.R. Spiegel, <em>Complex Variables</em> and <em>Fourier Analysis</em> (Schaum Outline Series).</p>",
        },
        { heading: "Semester", body: "<p>Second semester.</p>" },
        { heading: "Assessment method", body: "<p>Written exercises plus a compulsory oral part covering the whole program.</p>" },
        { heading: "Office hours", body: "<p>By appointment — sara.pasquetti@unimib.it, silvia.penati@unimib.it.</p>" },
      ],
    },
    "physical-lab-1": {
      title: "Physics Laboratory 1",
      professor: "Claudia Riccardi",
      professorHref: "https://scholar.google.com/citations?user=GJCUZC0AAAAJ&hl=en",
      meta: "University of Milano-Bicocca",
      links: [{ label: "e-learning course page", href: "https://elearning.unimib.it/course/info.php?id=32534#en" }],
      sections: [
        {
          heading: "Aims",
          body: "<p>Get a deeper understanding of the laws of mechanics and thermodynamics from direct observation of phenomena. Learn how to perform physics measurements, elaborate data and critically evaluate the uncertainties in the results. Teamworking.</p>",
        },
        {
          heading: "Contents",
          body: "<p><strong>Lectures:</strong> statistical methods in experimental physics — laws of probability, statistical analysis of random errors, frequency distribution, probability density function, Gaussian/Binomial/Poisson distributions, error propagation, maximum likelihood, fits to data, χ² test, weighted mean.</p><p><strong>Experiments:</strong> motion, elastic and inelastic collisions, friction, pendulum, springs, elasticity, torsion, moments of inertia, standing waves, acoustic waves and speed of sound, harmonic oscillator, resonance, the gravitational constant, Coulomb's law, density/viscosity/fluid dynamics, calorimetry, gas expansion/compression, geometric optics.</p>",
        },
        {
          heading: "Detailed program",
          body: "<ul><li>Acceleration of gravity — Kater pendulum, free-fall motion.</li><li>General gravity — measurements with a Cavendish balance.</li><li>Elastic and inelastic collisions; inclined plane.</li><li>Torsion pendulum and moments of inertia.</li><li>Hooke's law; spring and harmonic oscillations.</li><li>Forced and damped oscillations, resonance.</li><li>Steady waves on a string, and in a pipe filled with various gases (speed of sound).</li><li>Stokes' law and viscosity of glycerol.</li><li>Archimedes' principle and density measurements.</li><li>Bernoulli's principle and the Venturi pipe.</li><li>Calorimetry.</li><li>Thermodynamics — adiabatic and isothermic compression/expansion.</li><li>Electrostatics — Coulomb balance.</li><li>Geometric optics — reflection, refraction, thin lenses.</li></ul>",
        },
        { heading: "Prerequisites", body: "<p>Basic knowledge of the contents of Physics I.</p>" },
        { heading: "Teaching form", body: "<p>Lectures on lab content and statistics, followed by exercises with tutors; experiments in the lab in groups of three, discussed in class afterwards.</p>" },
        {
          heading: "Textbook and teaching resource",
          body: "<p>M. Loreti, <em>Teoria degli errori e fondamenti di statistica</em> (Decibel, Zanichelli); J.R. Taylor, <em>An Introduction to Error Analysis</em> (Zanichelli); reference: W.J. Metzger, <em>Statistical Methods in Data Analysis</em>.</p>",
        },
        { heading: "Semester", body: "<p>First and second semesters.</p>" },
      ],
    },
    "physical-lab-2": {
      title: "Physics Laboratory 2",
      professor: "Pietro Govoni",
      professorHref: "https://inspirehep.net/authors/1062192",
      meta: "University of Milano-Bicocca",
      links: [{ label: "e-learning course page", href: "https://elearning.unimib.it/course/info.php?id=36328" }, { label: "Our lab reports", href: "https://github.com/alessiomartini/bsc-physics-lab-2-circuits-and-optics" }],
      sections: [
        {
          heading: "Course description",
          body: "<p><strong>Module I (1st semester)</strong> — Probability and statistics, introduction to C++ programming and data analysis.</p><p><strong>Module II (2nd semester)</strong> — Optics and electromagnetism measurements, applying the data-analysis techniques from Module I to interpret and discuss the results.</p>",
        },
      ],
    },
    "laboratory-of-computer-science": {
      title: "Laboratory of Computer Science",
      professor: "Federico Nati",
      professorHref: "https://federiconati.it/",
      meta: "University of Milano-Bicocca",
      links: [{ label: "e-learning course page", href: "https://elearning.unimib.it/course/info.php?id=29579#en" }],
      sections: [
        {
          heading: "Aims",
          body: "<p>Acquire the conceptual basis of computer programming and fundamental notions about the structure of digital computers and operating systems. Acquire the ability to design and implement, in C, data structures and algorithms for scientific and general problems.</p>",
        },
        {
          heading: "Contents",
          body: "<p>The notion of an algorithm and its computational cost; basics of imperative programming (data structures and algorithms); the functional structure of computers and operating systems; data representation, errors and approximations in numerical computation; strategies for algorithm design.</p>",
        },
        {
          heading: "Detailed program",
          body: "<p>The functional structure of digital computers and the role of operating systems. Imperative programming: variables and types, control structures, functions and parameter passing (in C). Structured types — arrays, matrices, records; dynamic types — linked lists, trees (in C). Data representation — binary notation, integers, floating point, approximation and errors. Strategies for algorithm and data-structure design, with relevant examples.</p>",
        },
        { heading: "Prerequisites", body: "<p>Basic propositional logic; basic mathematics (functions and relations, simple combinatorics).</p>" },
        { heading: "Teaching form", body: "<p>Lectures (2 CFU) and lab activity (2 CFU), given in Italian.</p>" },
        {
          heading: "Textbook and teaching resource",
          body: "<p>Teacher's notes and commented exercises; J.G. Brookshear, S.G. Kochan, <em>Fondamenti di informatica e programmazione in C</em> (Pearson, 2014); B.W. Kernighan, D.M. Ritchie, <em>Il linguaggio C</em>, 2nd ed. (Pearson, 2004).</p>",
        },
        { heading: "Semester", body: "<p>Second semester.</p>" },
        { heading: "Assessment method", body: "<p>Written exam (a C program solving a given problem) followed by an oral exam discussing it.</p>" },
        { heading: "Office hours", body: "<p>Every Tuesday, 10:30–12:00, or by appointment.</p>" },
      ],
    },
    "condensed-matter-theory-advanced": {
      title: "Advanced Condensed Matter Theory",
      professor: "Vladimir Gritsev",
      professorHref: "https://scholar.google.com/citations?user=Xw_CHScAAAAJ&hl=en",
      meta: "University of Amsterdam · 2024–2025",
      links: [
        { label: "UvA course catalogue (2024–2025)", href: "https://coursecatalogue.uva.nl/en/courses/2024/1/49556" },
      ],
      sections: [{ heading: "About the course", body: "<p>A course on phase transitions and critical phenomena: classical, quantum, topological and non-equilibrium ones. The tools range from exactly solvable and approximate methods to the renormalization group, conformal field theory, path integrals and geometric approaches.</p>" }],
    },
    "string-theory": {
      title: "String Theory I & II",
      professor: "Lorenz Eberhardt",
      professorHref: "https://scholar.google.com/citations?user=eL5X9zMAAAAJ&hl=en",
      meta: "University of Amsterdam · 2024–2025",
      links: [
        { label: "String Theory 1, UvA catalogue (2024–2025)", href: "https://coursecatalogue.uva.nl/en/courses/2024/1/49559" },
        { label: "String Theory 2, UvA catalogue (2024–2025)", href: "https://coursecatalogue.uva.nl/en/courses/2024/1/49560" },
      ],
      sections: [{ heading: "About the course", body: "<p>The first part quantizes the relativistic particle and then the closed bosonic string, studies string interactions with conformal field theory and derives the effective spacetime actions. The second part moves to superstring theories, the dualities that connect them and an introduction to the AdS/CFT correspondence.</p>" }],
    },
    "topology-in-physics": {
      title: "Topology in Physics",
      professor: "<a class=\"text-link\" href=\"https://www.uva.nl/en/profile/v/o/m.l.vonk/m.l.vonk.html\" target=\"_blank\" rel=\"noopener noreferrer\">Marcel Vonk</a>, <a class=\"text-link\" href=\"https://scholar.google.com/citations?user=PyTE1DIAAAAJ&hl=en\" target=\"_blank\" rel=\"noopener noreferrer\">Hessel Posthuma</a>",
      meta: "University of Amsterdam · 2024–2025",
      links: [
        { label: "UvA course catalogue (2024–2025)", href: "https://coursecatalogue.uva.nl/en/courses/2024/1/49247" },
      ],
      sections: [{ heading: "About the course", body: "<p>A course for physicists and mathematicians on the topological methods used in quantum field theory and elsewhere in modern physics. Main themes are gauge fields as connections on fiber bundles, characteristic classes, Dirac operators and index theorems, including their physics proofs.</p>" }],
    },
    "hydrodynamics": {
      title: "Hydrodynamics",
      professor: "<a class=\"text-link\" href=\"https://scholar.google.com/citations?user=FE8TQeUAAAAJ&hl=en\" target=\"_blank\" rel=\"noopener noreferrer\">Mazi Jalaal</a>, <a class=\"text-link\" href=\"https://scholar.google.com/citations?user=FLVIUUEAAAAJ&hl=en\" target=\"_blank\" rel=\"noopener noreferrer\">Pedro Cosme</a>",
      meta: "University of Amsterdam · 2024–2025",
      links: [
        { label: "UvA course catalogue (2024–2025)", href: "https://coursecatalogue.uva.nl/en/courses/2024/1/48939" },
        { label: "My homework notebooks", href: "https://github.com/alessiomartini/msc-hydrodynamics-homework" },
        { label: "Group report on liquid fragmentation (unfinished draft)", href: "https://github.com/alessiomartini/msc-liquid-fragmentation-report" },
      ],
      sections: [{ heading: "About the course", body: "<p>The physics of fluid flow, built on the Navier–Stokes equation: basic and time-dependent solutions, diffusion, capillary effects, singularities, microswimmers, and non-Newtonian and active fluids, with experimental, theoretical and computational methods.</p>" }],
    },
    "quantum-field-theory-1-2": {
      title: "Quantum Field Theory I & II",
      professor: "Diego Hofman",
      professorHref: "https://www.uva.nl/en/profile/h/o/d.m.hofman/d.m.hofman.html",
      meta: "University of Amsterdam · 2024–2025",
      links: [
        { label: "QFT 1, UvA catalogue (2024–2025)", href: "https://coursecatalogue.uva.nl/en/courses/2024/1/49553" },
        { label: "QFT 2, UvA catalogue (2024–2025)", href: "https://coursecatalogue.uva.nl/en/courses/2024/1/49554" },
      ],
      sections: [{ heading: "About the course", body: "<p>The first part introduces the quantization of free systems, in both the path-integral and canonical formalisms, classical field theory and Noether's theorem. The second adds interactions: representations of the Lorentz algebra, Feynman rules and tree-level scattering amplitudes.</p>" }],
    },
    "quantum-field-theory-3-advanced": {
      title: "Quantum Field Theory III & Advanced",
      professor: "Andrea Puhm",
      professorHref: "https://scholar.google.com/citations?user=gZX3C2oAAAAJ&hl=en",
      meta: "University of Amsterdam · 2024–2025",
      links: [
        { label: "QFT 3, UvA catalogue (2024–2025)", href: "https://coursecatalogue.uva.nl/en/courses/2024/1/49555" },
        { label: "Advanced QFT, UvA catalogue (2024–2025)", href: "https://coursecatalogue.uva.nl/en/courses/2024/1/48755" },
      ],
      sections: [{ heading: "About the course", body: "<p>Quantum field theory beyond tree level: quantum electrodynamics, loop divergences, regularization and renormalization. The advanced course continues with path integrals, the Wilsonian renormalization group, conformal field theory and the breaking of symmetries.</p>" }],
    },
    "non-equilibrium-statistical-physics": {
      title: "Non-equilibrium Statistical Physics",
      professor: "Edan Lerner",
      professorHref: "https://scholar.google.com/citations?user=fNQJKtUAAAAJ&hl=en",
      meta: "University of Amsterdam · 2024–2025",
      links: [
        { label: "UvA course catalogue (2024–2025)", href: "https://coursecatalogue.uva.nl/en/courses/2024/1/49657" },
        { label: "My notebooks", href: "https://github.com/alessiomartini/msc-non-equilibrium-statistical-mechanics" },
      ],
      sections: [{ heading: "About the course", body: "<p>Statistical problems out of equilibrium: Brownian motion and Langevin dynamics, the Fokker–Planck equation, linear response and fluctuation-dissipation relations, random walks, anomalous diffusion and extreme-value statistics, with a strong numerical component.</p>" }],
    },
    "algebraic-topology-1": {
      title: "Algebraic Topology 1",
      professor: "<a class=\"text-link\" href=\"https://research.vu.nl/en/persons/inbar-klang/\" target=\"_blank\" rel=\"noopener noreferrer\">Inbar Klang</a>, <a class=\"text-link\" href=\"https://scholar.google.com/citations?user=JanZktsAAAAJ&hl=en\" target=\"_blank\" rel=\"noopener noreferrer\">Lennart Meier</a>",
      meta: "Mastermath · 2024–2025",
      links: [
        { label: "Mastermath course page (Fall 2024)", href: "https://elo.mastermath.nl/course/info.php?id=1071" },
      ],
      sections: [{ heading: "About the course", body: "<p>An introduction to the basic tools of algebraic topology: homotopy groups, then homology and cohomology, which are harder to define but far easier to compute. They are used, for example, to show that two spaces are not homeomorphic.</p>" }],
    },
    "differential-geometry": {
      title: "Differential Geometry",
      professor: "Marius Crainic",
      professorHref: "https://scholar.google.com/citations?user=HSmygYcAAAAJ&hl=en",
      meta: "Mastermath · 2024–2025",
      links: [
        { label: "Mastermath course page (Fall 2024)", href: "https://elo.mastermath.nl/course/info.php?id=1073" },
      ],
      sections: [{ heading: "About the course", body: "<p>Vector bundles and principal bundles and their geometry (connections and curvature), with their role in describing structures on manifolds such as Riemannian metrics and foliations. The Lie group theory needed is introduced along the way.</p>" }],
    },
    "categories-and-modules": {
      title: "Categories and Modules",
      professor: "<a class=\"text-link\" href=\"https://www.math.leidenuniv.nl/~edix/\" target=\"_blank\" rel=\"noopener noreferrer\">Bas Edixhoven</a>, <a class=\"text-link\" href=\"https://davidholmes.nl/\" target=\"_blank\" rel=\"noopener noreferrer\">David Holmes</a>, <a class=\"text-link\" href=\"https://research.vu.nl/en/persons/rob-de-jeu/\" target=\"_blank\" rel=\"noopener noreferrer\">Rob de Jeu</a>, <a class=\"text-link\" href=\"https://staff.fnwi.uva.nl/a.l.kret/\" target=\"_blank\" rel=\"noopener noreferrer\">Arno Kret</a>, <a class=\"text-link\" href=\"https://www.math.ru.nl/~sagave/\" target=\"_blank\" rel=\"noopener noreferrer\">Steffen Sagave</a>",
      meta: "Mastermath",
      links: [
        { label: "Mastermath course page", href: "https://elo.mastermath.nl/course/info.php?id=125" },
      ],
      sections: [{ heading: "About the course", body: "<p>A short intensive course on the language of categories and modules. Mastermath recommends it as background for other master's courses, among them Algebraic Topology.</p>" }],
    },
    "mit-18642-math-finance": {
      title: "Topics in Mathematics with Applications in Finance",
      professor: "<a class=\"text-link\" href=\"https://math.mit.edu/directory/profile.html?pid=1521\" target=\"_blank\" rel=\"noopener noreferrer\">Peter Kempthorne</a>, Vasily Strela, Jake Xia",
      meta: "MIT 18.642 · MIT OpenCourseWare · Fall 2024",
      links: [
        { label: "MIT OpenCourseWare", href: "https://ocw.mit.edu/courses/18-642-topics-in-mathematics-with-applications-in-finance-fall-2024/" },
        { label: "My LaTeX notes", href: "https://github.com/alessiomartini/lecture-notes-mit-18642-math-finance" },
      ],
      sections: [{ heading: "About the course", body: "<p>An MIT course on the mathematical techniques used in the financial industry: linear algebra, probability, statistics, stochastic processes and numerical methods. Lectures by mathematicians alternate with lectures by industry professionals on the applications.</p>" }],
    },
    "money-and-banking": {
      title: "Economics of Money and Banking",
      professor: "Perry Mehrling",
      professorHref: "https://sites.bu.edu/perry/",
      meta: "Columbia University",
      links: [
        { label: "Video lectures (YouTube)", href: "https://www.youtube.com/playlist?list=PLSuwqsAnJMtwZEwkJgHZCod2xP9b7skF5" },
        { label: "My LaTeX notes", href: "https://github.com/alessiomartini/lecture-notes-mehrling-money-and-banking" },
      ],
      sections: [{ heading: "About the course", body: "<p>Perry Mehrling's course on the monetary system: the mechanics of money today, how the present arrangement developed and the direction it is taking.</p>" }],
    },
    "dynamical-systems-machine-learning": {
      title: "Dynamical Systems (with Machine Learning)",
      professor: "Steve Brunton",
      professorHref: "https://scholar.google.com/citations?user=TjzWdigAAAAJ&hl=en",
      meta: "University of Washington",
      links: [
        { label: "Video lectures (YouTube)", href: "https://www.youtube.com/playlist?list=PLMrJAkhIeNNR6DzT17-MM1GHLkuYVjhyt" },
        { label: "My LaTeX notes", href: "https://github.com/alessiomartini/lecture-notes-brunton-dynamical-systems-data" },
      ],
      sections: [{ heading: "About the course", body: "<p>A video series by Steve Brunton on dynamical systems, with particular attention to how machine learning can help build and analyse models of complex systems from measured data.</p>" }],
    },
    "econophysics": {
      title: "Modelling Financial Markets: an Introduction to Econophysics",
      professor: "Michael Benzaquen",
      professorHref: "https://www.econophysix.com/michaelbenzaquen",
      meta: "École Polytechnique",
      links: [
        { label: "Course materials (Econophysics Lab)", href: "https://www.econophysix.com/resources" },
        { label: "My tutorial notebooks", href: "https://github.com/alessiomartini/notebooks-econophysics-benzaquen" },
      ],
      sections: [{ heading: "About the course", body: "<p>An introduction to financial markets from the point of view of statistical physics and complex systems, taught by the Econophysics Lab with lecture material and tutorial sessions.</p>" }],
    },
    "hands-on-machine-learning": {
      title: "Hands-On Machine Learning with Scikit-Learn, Keras & TensorFlow",
      professor: "Aurélien Géron",
      meta: "Book, chapters 1–2",
      links: [
        { label: "The book's notebooks", href: "https://github.com/ageron/handson-ml3" },
        { label: "My notebooks", href: "https://github.com/alessiomartini/notebooks-ml-and-deep-learning" },
      ],
      sections: [{ heading: "About the course", body: "<p>A practical route into machine learning and deep learning in Python, built around worked notebooks. The part listed here is chapters 1–2.</p>" }],
    },
    "statistical-physics-neural-networks": {
      title: "Introduction to advanced statistical physics for neural networks",
      professor: "Tuan Pham",
      professorHref: "https://scholar.google.com/citations?user=LKzkz-kAAAAJ&hl=en",
      meta: "Adv. Topics in Theoretical Physics — DRSTP · Autumn 2026",
      links: [
        { label: "DRSTP course page", href: "https://www.drstp.nl/events/advanced-topics-in-theoretical-physics-autumn-2026/" },
      ],
      sections: [{ heading: "About the course", body: "<p>Tools for the collective behaviour and thermodynamics of large systems of interacting neurons: dynamical mean-field theory for non-reciprocal networks, the interplay of plasticity and entropy production, message passing on sparse networks, and replica and field-theory methods for the Hopfield model.</p>" }],
    },
    "emergent-neurosystems-workshop": {
      title: "Emergent Computations in Neural and Behavioural Systems",
      professor: "Organised by the Dutch Institute for Emergent Phenomena",
      meta: "Workshop · Amsterdam · September 2026",
      links: [
        { label: "Workshop page", href: "https://d-iep.org/event/workshopemergentneurosystems" },
      ],
      sections: [{ heading: "About the course", body: "<p>A one-day workshop looking for a common theoretical language for emergent computation in neural and behavioural systems, and for new interdisciplinary research directions.</p>" }],
    },
    "generalised-symmetries-jena": {
      title: "Generalised Symmetries in QFT and Gravity",
      professor: "Nabil Iqbal",
      professorHref: "https://www.nabiliqbal.com/",
      meta: "TPI School on QFT and Holography · Jena · February 2024, followed online",
      links: [
        { label: "School page", href: "https://indico.tpi.uni-jena.de/event/328/" },
        { label: "Lecture notes by the lecturer (arXiv)", href: "https://arxiv.org/abs/2407.20815" },
      ],
      sections: [{ heading: "About the course", body: "<p>Lectures at a school on entanglement and symmetries, giving an elementary introduction to generalized global symmetries: higher-form symmetries and their use in gauge theories, statistical mechanics, anomalies and magnetohydrodynamics.</p>" }],
    },
    "quantum-mechanics": {
      title: "Quantum Mechanics",
      professor: "Carlo Oleari",
      professorHref: "https://inspirehep.net/authors/994959",
      meta: "University of Milano-Bicocca",
      links: [
        { label: "e-learning course page (2022–2023)", href: "https://elearning.unimib.it/course/info.php?id=43012" },
      ],
      sections: [{ heading: "About the course", body: "<p>The foundations of quantum mechanics: the Schrödinger equation and its probabilistic interpretation, the uncertainty principle, the harmonic oscillator and the hydrogen atom, angular momentum and spin, identical particles and perturbation theory.</p>" }],
    },
    "special-relativity": {
      title: "Special Relativity",
      professor: "Emanuele Re",
      professorHref: "https://inspirehep.net/authors/1058529",
      meta: "University of Milano-Bicocca",
      links: [
        { label: "e-learning course page (2022–2023)", href: "https://elearning.unimib.it/course/info.php?id=42992" },
      ],
      sections: [{ heading: "About the course", body: "<p>Einstein's special relativity and the covariant formulation of dynamics and electromagnetism, followed by the relativistic Lagrangian formalism and classical scalar and vector field theory, the starting point for quantum field theory.</p>" }],
    },
    "nuclear-and-subnuclear-physics": {
      title: "Nuclear and Subnuclear Physics",
      professor: "<a class=\"text-link\" href=\"https://www.dunescience.org/facesofdune/francesco-terranova/\" target=\"_blank\" rel=\"noopener noreferrer\">Francesco Terranova</a>, <a class=\"text-link\" href=\"https://scholar.google.com/citations?hl=en&user=hWsp_owAAAAJ\" target=\"_blank\" rel=\"noopener noreferrer\">Luca Gironi</a>",
      meta: "University of Milano-Bicocca",
      links: [
        { label: "e-learning course page (2022–2023)", href: "https://elearning.unimib.it/course/info.php?id=43011" },
      ],
      sections: [{ heading: "About the course", body: "<p>A modern introduction to elementary particles and nuclei: relativistic kinematics, particle detectors, symmetries, the electromagnetic, strong and weak interactions, nuclear models and radioactive decays.</p>" }],
    },
    "structure-of-matter": {
      title: "Structure of Matter",
      professor: "Francesco Montalenti",
      professorHref: "https://lness.como.polimi.it/francescomontalenti.php",
      meta: "University of Milano-Bicocca",
      links: [
        { label: "e-learning course page (2022–2023)", href: "https://elearning.unimib.it/course/info.php?id=43013" },
      ],
      sections: [{ heading: "About the course", body: "<p>Atoms, molecules and crystalline solids described with quantum and statistical mechanics: many-electron atoms and the periodic table, chemical bonding and molecular spectra, band theory, metals and semiconductors.</p>" }],
    },
    "geometry-3": {
      title: "Geometry 3",
      professor: "Alberto Della Vedova",
      professorHref: "https://www.researchgate.net/profile/Alberto-Della-Vedova",
      meta: "University of Milano-Bicocca",
      links: [
        { label: "e-learning course page (2022–2023)", href: "https://elearning.unimib.it/course/info.php?id=43071" },
      ],
      sections: [{ heading: "About the course", body: "<p>The fundamental group and covering spaces, then differentiable manifolds: tangent bundle, vector fields and their flows, differential forms, Stokes' theorem and de Rham cohomology.</p>" }],
    },
    "classical-mechanics": {
      title: "Classical Mechanics",
      professor: "Giampaolo Cristadoro",
      professorHref: "https://scholar.google.com/citations?user=-lNxulgAAAAJ&hl=en",
      meta: "University of Milano-Bicocca",
      links: [
        { label: "e-learning course page (2021–2022)", href: "https://elearning.unimib.it/course/info.php?id=36332" },
      ],
      sections: [{ heading: "About the course", body: "<p>Classical mechanics from Newton to Lagrange and Hamilton, together with the mathematics needed to use it: second-order differential equations, qualitative analysis of dynamical systems, stability and variational methods.</p>" }],
    },
    "electromagnetism": {
      title: "Electromagnetism",
      professor: "Tommaso Tabarelli de Fatis",
      professorHref: "https://inspirehep.net/authors/1010312",
      meta: "University of Milano-Bicocca",
      links: [
        { label: "e-learning course page (2021–2022)", href: "https://elearning.unimib.it/course/info.php?id=36327" },
      ],
      sections: [{ heading: "About the course", body: "<p>Electrostatics and magnetostatics in vacuum and in matter, steady currents, electromagnetic induction, electromagnetic waves and optics. The page is that of the Fisica II course.</p>" }],
    },
    "mathematical-analysis-1": {
      title: "Mathematical Analysis 1",
      professor: "Simone Secchi",
      professorHref: "https://scholar.google.com/citations?hl=en&user=KWW--qUAAAAJ",
      meta: "University of Milano-Bicocca",
      links: [
        { label: "e-learning course page (2020–2021)", href: "https://elearning.unimib.it/course/info.php?id=29574" },
      ],
      sections: [{ heading: "About the course", body: "<p>Real and complex numbers and the calculus of functions of one real variable: limits, continuity, derivatives and integrals, then numerical sequences and series.</p>" }],
    },
    "linear-algebra-and-geometry": {
      title: "Linear Algebra and Geometry",
      professor: "Sonia Brivio",
      professorHref: "https://en.unimib.it/sonia-brivio",
      meta: "University of Milano-Bicocca",
      links: [
        { label: "e-learning course page (2020–2021)", href: "https://elearning.unimib.it/course/info.php?id=29573" },
      ],
      sections: [{ heading: "About the course", body: "<p>Vector spaces, linear systems and affine geometry, linear maps and matrices, diagonalization, scalar and Hermitian products and the spectral theorem.</p>" }],
    },
    "geometry-1": {
      title: "Geometry 1",
      professor: "Alberto Della Vedova",
      professorHref: "https://www.researchgate.net/profile/Alberto-Della-Vedova",
      meta: "University of Milano-Bicocca",
      links: [
        { label: "e-learning course page (2023–2024)", href: "https://elearning.unimib.it/course/info.php?id=49549" },
      ],
      sections: [{ heading: "About the course", body: "<p>The basics of general topology (metric and topological spaces, continuity, quotients, compactness, connectedness), with a look at the geometry of Euclidean and projective spaces.</p>" }],
    },
    "quantum-information-and-computing": {
      title: "Quantum Information Theory & Computing",
      professor: "Alberto Zaffaroni",
      professorHref: "https://virgilio.mib.infn.it/~zaffaron/",
      meta: "University of Milano-Bicocca",
      links: [
        { label: "e-learning course page (2023–2024)", href: "https://elearning.unimib.it/course/info.php?id=52248" },
      ],
      sections: [{ heading: "About the course", body: "<p>The principles of quantum physics behind quantum computers and technologies: entanglement, Bell inequalities, qubits and their physical realizations, quantum circuits, elementary algorithms and error correction.</p>" }],
    },
    "gravity-and-light": {
      title: "International Winter School on Gravity and Light",
      professor: "Frederic Schuller",
      professorHref: "https://people.utwente.nl/f.p.schuller?tab=education",
      meta: "WE-Heraeus International Winter School · Linz · February 2015",
      links: [
        { label: "YouTube playlist", href: "https://www.youtube.com/playlist?list=PLFeEvEPtX_0S6vxxiiNPrJbLu9aK1UVC_" },
        { label: "My LaTeX notes", href: "https://github.com/alessiomartini/lecture-notes-schuller-gravity-and-light" },
      ],
      sections: [{ heading: "About the course", body: "<p>Twenty-eight lectures on general relativity built from its mathematical foundations: topology, manifolds, connections, curvature and metrics, then spacetime, matter and Einstein gravity, with guest lectures on optical geometry, the canonical formulation and gravitational waves.</p>" }],
    },
    "geometrical-anatomy": {
      title: "Lectures on the Geometric Anatomy of Theoretical Physics",
      professor: "Frederic Schuller",
      professorHref: "https://people.utwente.nl/f.p.schuller?tab=education",
      meta: "FAU Erlangen · winter semester 2013/14",
      links: [
        { label: "Lecture videos (FAU.tv)", href: "https://www.fau.tv/series/lectures-on-the-geometric-anatomy-of-theoretical-physics-w13" },
        { label: "YouTube playlist", href: "https://www.youtube.com/playlist?list=PLPH7f_7ZlzxTi6kS4vCmv4ZKm9u8g5yic" },
        { label: "My LaTeX notes", href: "https://github.com/alessiomartini/lecture-notes-schuller-geometric-anatomy" },
      ],
      sections: [{ heading: "About the course", body: "<p>Twenty-eight lectures that build the mathematics of theoretical physics from the ground up: logic and set theory, topology, manifolds, Lie groups and algebras, fibre bundles, connections and curvature, closing with applications such as quantum mechanics on curved spaces and spin structures.</p>" }],
    },
  },

  bio: {
    intro: [
      "<p>Hello! My name is Alessio Martini. I hold a Master&rsquo;s degree in Theoretical Physics from the University of Amsterdam (ITFA, June 2026), after completing my Bachelor&rsquo;s degree in Physics at the University of Milano-Bicocca.</p>",
      "<p>My academic path has been shaped by a strong interest in geometric and structural approaches to physics. During my Bachelor&rsquo;s and Master&rsquo;s I focused on quantum field theory, string theory, differential geometry, and topology in physics, culminating in a Master&rsquo;s thesis on generalized symmetries and modern symmetry structures in quantum field theory and gravity. This training has given me a rigorous background in abstract modelling, mathematical methods, and conceptual aspects of quantum theory.</p>",
      "<p>In parallel, I have always been deeply interested in social and political questions: how collective behaviour emerges, how institutions shape individual choices, and how crises and inequalities propagate through societies. Over time, this has led me to look for ways to connect my theoretical and computational skills with the quantitative study of social phenomena.</p>",
    ],
    researchHeading: "Research Interests",
    research: [
      "<p>My main interest is now in socio-physics and the quantitative modelling of complex social systems. I am particularly drawn to questions such as:</p>",
      "<ul><li>How attitudes, beliefs, and perceptions spread on social and institutional networks;</li><li>How feedback between individual behaviour and social structure can generate tipping dynamics and phase transitions in collective outcomes;</li><li>How tools from statistical physics, dynamical systems, and information theory can be adapted to study phenomena like distrust, polarization, cooperation, and governance under stress.</li></ul>",
      "<p>I am interested in building and analysing models that remain structurally grounded&mdash;using geometric, field-theoretic, and complex-systems perspectives&mdash;while being empirically informed and relevant to real-world social and political issues.</p>",
      "<p>More broadly, I see my work as an attempt to bridge rigorous theoretical physics with socially oriented research, contributing quantitative tools and structural insight to the understanding of contemporary social challenges.</p>",
    ],
  },

  cvs: [
    {
      title: "CV",
      description: "Education, projects, independent study and experience, in full (2 pages).",
      href: "pdfs/CV.pdf",
    },
    {
      title: "Europass CV",
      description: "Official Europass e-Portfolio profile, kept up to date online.",
      href: "https://europa.eu/europass/eportfolio/api/eprofile/shared-profile/alessio-martini/975572a7-4607-4c3d-a6b0-5efd54024fad?view=html",
      linkText: "View Online",
    },
  ],

  education: [
    {
      // Self-paced courses followed outside any degree, each with its own
      // LaTeX lecture-notes repo (also listed on the Projects page).
      // First group = open by default in the accordion.
      group: "Independent Study",
      years: "2026–",
      subgroups: [
        {
          heading: "In progress",
          items: [
            { name: "Topics in Mathematics with Applications in Finance (MIT 18.642, Fall 2024)", courseHref: "course.html?id=mit-18642-math-finance", professor: "Peter Kempthorne", professorHref: "https://math.mit.edu/directory/profile.html?pid=1521", place: "with Vasily Strela and Jake Xia, MIT OpenCourseWare", notesHref: "https://github.com/alessiomartini/lecture-notes-mit-18642-math-finance" },
            { name: "Economics of Money and Banking", courseHref: "course.html?id=money-and-banking", professor: "Perry Mehrling", professorHref: "https://sites.bu.edu/perry/", place: "Columbia University", notesHref: "https://github.com/alessiomartini/lecture-notes-mehrling-money-and-banking" },
            { name: "Dynamical Systems (with Machine Learning)", courseHref: "course.html?id=dynamical-systems-machine-learning", professor: "Steve Brunton", professorHref: "https://scholar.google.com/citations?user=TjzWdigAAAAJ&hl=en", place: "University of Washington", notesHref: "https://github.com/alessiomartini/lecture-notes-brunton-dynamical-systems-data" },
            { name: "Modelling Financial Markets: an Introduction to Econophysics", courseHref: "course.html?id=econophysics", professor: "Michael Benzaquen", professorHref: "https://www.econophysix.com/michaelbenzaquen", place: "École Polytechnique", notesHref: "https://github.com/alessiomartini/notebooks-econophysics-benzaquen", notesLabel: "my tutorial notebooks" },
          ],
        },
        {
          // Started and then paused; kept here to track them, apart from the
          // courses actually being followed.
          heading: "Just started",
          items: [
            { name: "Deep Learning with PyTorch", professor: "Cristiano De Nobili", professorHref: "https://denocris.com", notesHref: "https://github.com/alessiomartini/notebooks-ml-and-deep-learning", notesLabel: "my notebooks" },
            { name: "Hands-On Machine Learning with Scikit-Learn, Keras & TensorFlow (book, ch. 1–2)", courseHref: "course.html?id=hands-on-machine-learning", professor: "Aurélien Géron", notesHref: "https://github.com/alessiomartini/notebooks-ml-and-deep-learning", notesLabel: "my notebooks" },
            { name: "A Mini-Introduction to Information Theory (reading)", courseHref: "https://arxiv.org/abs/1805.11965", professor: "Edward Witten", professorHref: "https://inspirehep.net/authors/983328" },
          ],
        },
      ],
    },
    {
      // Seminars/workshops/extra courses taken alongside the formal degrees —
      // and, now that the Master's is done, alongside no degree at all.
      // Open-ended on purpose: new entries keep landing here as they happen,
      // instead of forcing a "Master's Seminars"-style group to be reopened
      // after graduation. Grouped by rough period since individual exact
      // dates for the seminars aren't tracked — only the DRSTP one has a
      // known term (Autumn 2026, confirmed by its event page). No group-level
      // `years` here on purpose — it now spans High School through today.
      group: "Seminars, Workshops & Extra Courses",
      subgroups: [
        {
          heading: "Since graduating (2026–)",
          items: [
            { name: "Introduction to advanced statistical physics for neural networks", courseHref: "course.html?id=statistical-physics-neural-networks", professor: "Tuan Pham", professorHref: "https://scholar.google.com/citations?user=LKzkz-kAAAAJ&hl=en", place: "DRSTP" },
            { name: "Emergent NeuroSystems (Workshop)", courseHref: "course.html?id=emergent-neurosystems-workshop", place: "D-IEP" },
          ],
        },
        {
          heading: "During the Master's (2024–2026)",
          items: [
            { name: "Asymptotic symmetries, Soft Theorems, and Memory Effects: The Infrared Triangle", professor: "Mitra Prahar", professorHref: "https://scholar.google.com/citations?user=_4w2bqcAAAAJ&hl=en", place: "University of Amsterdam" },
            { name: "Introduction to higher form symmetries and their applications", professor: "Nabil Iqbal", professorHref: "https://www.nabiliqbal.com/", place: "University of Amsterdam" },
            { name: "Quantum Mechanics in the everyday world", professor: "Jasper van Wezel", professorHref: "https://jvanwezel.com/", place: "University of Amsterdam" },
            { name: "Generalised Symmetries in QFT and Gravity", courseHref: "course.html?id=generalised-symmetries-jena", professor: "Nabil Iqbal", professorHref: "https://www.nabiliqbal.com/", place: "Jena TPI School on QFT & Holography, February 2024, followed online" },
            { name: "Exploring artificial intelligence for (quantum) physics", courseHref: "course.html?id=exploring-ai-for-q-physics", professor: "Evert van Nieuwenburg", professorHref: "https://www.linkedin.com/in/evert-van-nieuwenburg/", place: "DRSTP" },
            { name: "Topological Order and Quantum Information", courseHref: "course.html?id=topological-order-and-quantum-information", professor: "Kareljan Schoutens", professorHref: "https://www.linkedin.com/in/kareljan-schoutens-39b30849/", place: "DRSTP" },
            { name: "Lattice Gauge Theory", courseHref: "course.html?id=lattice-gauge-theory", professor: "Jasper van Wezel", professorHref: "https://jvanwezel.com/", place: "DRSTP" },
            "<a class=\"text-link\" href=\"course.html?id=categories-and-modules\">Categories and Modules</a> — <a class=\"text-link\" href=\"https://www.math.leidenuniv.nl/~edix/\" target=\"_blank\" rel=\"noopener noreferrer\">Bas Edixhoven</a>, <a class=\"text-link\" href=\"https://davidholmes.nl/\" target=\"_blank\" rel=\"noopener noreferrer\">David Holmes</a>, <a class=\"text-link\" href=\"https://research.vu.nl/en/persons/rob-de-jeu/\" target=\"_blank\" rel=\"noopener noreferrer\">Rob de Jeu</a>, <a class=\"text-link\" href=\"https://staff.fnwi.uva.nl/a.l.kret/\" target=\"_blank\" rel=\"noopener noreferrer\">Arno Kret</a>, <a class=\"text-link\" href=\"https://www.math.ru.nl/~sagave/\" target=\"_blank\" rel=\"noopener noreferrer\">Steffen Sagave</a> (Mastermath)",
          ],
        },
        {
          heading: "Between Bachelor's and Master's (2024)",
          items: [
            { name: "Geometrical Anatomy of Theoretical Physics", courseHref: "course.html?id=geometrical-anatomy", professor: "Frederic Schuller", professorHref: "https://people.utwente.nl/f.p.schuller?tab=education", place: "FAU Erlangen", notesHref: "https://github.com/alessiomartini/lecture-notes-schuller-geometric-anatomy" },
            { name: "General Relativity (Gravity and Light)", courseHref: "course.html?id=gravity-and-light", professor: "Frederic Schuller", professorHref: "https://people.utwente.nl/f.p.schuller?tab=education", place: "WE-Heraeus Winter School, Linz", notesHref: "https://github.com/alessiomartini/lecture-notes-schuller-gravity-and-light" },
            { name: "Fisica Teorica 1", professor: "Alberto Zaffaroni", professorHref: "https://virgilio.mib.infn.it/~zaffaron/", place: "UniMiB" },
            { name: "Quantum Information Theory & Computing", courseHref: "course.html?id=quantum-information-and-computing", professor: "Alberto Zaffaroni", professorHref: "https://virgilio.mib.infn.it/~zaffaron/", place: "UniMiB" },
          ],
        },
        {
          heading: "During the Bachelor's (2020–2023)",
          items: [
            { name: "Geometry 1", courseHref: "course.html?id=geometry-1", professor: "Alberto Della Vedova", professorHref: "https://www.researchgate.net/profile/Alberto-Della-Vedova" },
          ],
        },
        {
          heading: "During High School (2015–2020)",
          items: [
            { name: "Introduction to Cryptography", professor: "Andrea Previtali (Math Professor at Univ. of Milano-Bicocca)", professorHref: "https://scholar.google.com/citations?user=9qJGd8YAAAAJ&hl=en" },
          ],
        },
      ],
    },
    {
      group: "Master's Degree",
      place: "University of Amsterdam",
      years: "2024–2026",
      items: [
        "<strong>Master's Thesis</strong> — Non-invertible Symmetries in QFT and Gravity, supervised by <a class=\"text-link\" href=\"https://www.uva.nl/en/profile/h/o/d.m.hofman/d.m.hofman.html\" target=\"_blank\" rel=\"noopener noreferrer\">Diego Hofman</a> (<a class=\"text-link\" href=\"https://github.com/alessiomartini/msc-thesis-non-invertible-symmetries\" target=\"_blank\" rel=\"noopener noreferrer\">repo</a>)",
        { name: "Condensed Matter Theory Advanced", courseHref: "course.html?id=condensed-matter-theory-advanced", professor: "Vladimir Gritsev", professorHref: "https://scholar.google.com/citations?user=Xw_CHScAAAAJ&hl=en" },
        { name: "String Theory I & II", courseHref: "course.html?id=string-theory", professor: "Lorenz Eberhardt", professorHref: "https://scholar.google.com/citations?user=eL5X9zMAAAAJ&hl=en" },
        "<a class=\"text-link\" href=\"course.html?id=topology-in-physics\">Topology in Physics</a> — <a class=\"text-link\" href=\"https://www.uva.nl/en/profile/v/o/m.l.vonk/m.l.vonk.html\" target=\"_blank\" rel=\"noopener noreferrer\">Marcel Vonk</a>, <a class=\"text-link\" href=\"https://scholar.google.com/citations?user=PyTE1DIAAAAJ&hl=en\" target=\"_blank\" rel=\"noopener noreferrer\">Hessel Posthuma</a>",
        "<a class=\"text-link\" href=\"course.html?id=hydrodynamics\">Hydrodynamics</a> — <a class=\"text-link\" href=\"https://scholar.google.com/citations?user=FE8TQeUAAAAJ&hl=en\" target=\"_blank\" rel=\"noopener noreferrer\">Mazi Jalaal</a>, <a class=\"text-link\" href=\"https://scholar.google.com/citations?user=FLVIUUEAAAAJ&hl=en\" target=\"_blank\" rel=\"noopener noreferrer\">Pedro Cosme</a>",
        { name: "Quantum Field Theory III & Advanced", courseHref: "course.html?id=quantum-field-theory-3-advanced", professor: "Andrea Puhm", professorHref: "https://scholar.google.com/citations?user=gZX3C2oAAAAJ&hl=en" },
        { name: "Quantum Field Theory I & II", courseHref: "course.html?id=quantum-field-theory-1-2", professor: "Diego Hofman", professorHref: "https://www.uva.nl/en/profile/h/o/d.m.hofman/d.m.hofman.html" },
        { name: "Non-equilibrium Statistical Physics", courseHref: "course.html?id=non-equilibrium-statistical-physics", professor: "Edan Lerner", professorHref: "https://scholar.google.com/citations?user=fNQJKtUAAAAJ&hl=en" },
        "<a class=\"text-link\" href=\"course.html?id=algebraic-topology-1\">Algebraic Topology 1</a> — <a class=\"text-link\" href=\"https://research.vu.nl/en/persons/inbar-klang/\" target=\"_blank\" rel=\"noopener noreferrer\">Inbar Klang</a>, <a class=\"text-link\" href=\"https://scholar.google.com/citations?user=JanZktsAAAAJ&hl=en\" target=\"_blank\" rel=\"noopener noreferrer\">Lennart Meier</a> (Mastermath)",
        { name: "Differential Geometry (Mastermath)", courseHref: "course.html?id=differential-geometry", professor: "Marius Crainic", professorHref: "https://scholar.google.com/citations?user=HSmygYcAAAAJ&hl=en" },
      ],
    },
    {
      group: "Bachelor's Degree",
      place: "University of Milano-Bicocca",
      years: "2020–2023",
      subgroups: [
        {
          heading: "Third Year",
          items: [
            "<strong>Bachelor's Thesis</strong> — Anomalies in Quantum Mechanics, supervised by Noppadol Mekareeya (<a class=\"text-link\" href=\"https://github.com/alessiomartini/bsc-thesis-scale-anomaly-in-qm\" target=\"_blank\" rel=\"noopener noreferrer\">repo</a>)",
            { name: "Quantum Mechanics", courseHref: "course.html?id=quantum-mechanics", professor: "Carlo Oleari", professorHref: "https://inspirehep.net/authors/994959" },
            { name: "Special Relativity", courseHref: "course.html?id=special-relativity", professor: "Emanuele Re", professorHref: "https://inspirehep.net/authors/1058529" },
            "<a class=\"text-link\" href=\"course.html?id=nuclear-and-subnuclear-physics\">Nuclear and Subnuclear Physics</a> — <a class=\"text-link\" href=\"https://www.dunescience.org/facesofdune/francesco-terranova/\" target=\"_blank\" rel=\"noopener noreferrer\">Francesco Terranova</a>, <a class=\"text-link\" href=\"https://scholar.google.com/citations?hl=en&user=hWsp_owAAAAJ\" target=\"_blank\" rel=\"noopener noreferrer\">Luca Gironi</a>",
            { name: "Structure of Matter", courseHref: "course.html?id=structure-of-matter", professor: "Francesco Montalenti", professorHref: "https://lness.como.polimi.it/francescomontalenti.php" },
            { name: "Geometry 3", courseHref: "course.html?id=geometry-3", professor: "Alberto Della Vedova", professorHref: "https://www.researchgate.net/profile/Alberto-Della-Vedova" },
            { name: "Computational Physics", courseHref: "course.html?id=computational-physics-lab", professor: "Michele Pepe", professorHref: "https://inspirehep.net/authors/993845" },
          ],
        },
        {
          heading: "Second Year",
          items: [
            { name: "Classical Mechanics", courseHref: "course.html?id=classical-mechanics", professor: "Giampaolo Cristadoro", professorHref: "https://scholar.google.com/citations?user=-lNxulgAAAAJ&hl=en" },
            { name: "Electromagnetism", courseHref: "course.html?id=electromagnetism", professor: "Tommaso Tabarelli de Fatis", professorHref: "https://inspirehep.net/authors/1010312" },
            { name: "Mathematical Methods for Physics", courseHref: "course.html?id=mathematical-methods-for-physics", professor: "Silvia Penati", professorHref: "https://scholar.google.com/citations?user=DRw8L7oAAAAJ&hl=en" },
            { name: "Physics Laboratory 2", courseHref: "course.html?id=physical-lab-2", professor: "Pietro Govoni", professorHref: "https://inspirehep.net/authors/1062192" },
          ],
        },
        {
          heading: "First Year",
          items: [
            { name: "Mathematical Analysis 1", courseHref: "course.html?id=mathematical-analysis-1", professor: "Simone Secchi", professorHref: "https://scholar.google.com/citations?hl=en&user=KWW--qUAAAAJ" },
            { name: "Linear Algebra and Geometry", courseHref: "course.html?id=linear-algebra-and-geometry", professor: "Sonia Brivio", professorHref: "https://en.unimib.it/sonia-brivio" },
            { name: "Physics Laboratory 1", courseHref: "course.html?id=physical-lab-1", professor: "Claudia Riccardi", professorHref: "https://scholar.google.com/citations?user=GJCUZC0AAAAJ&hl=en" },
            { name: "Laboratory of Computer Science", courseHref: "course.html?id=laboratory-of-computer-science", professor: "Federico Nati", professorHref: "https://federiconati.it/" },
          ],
        },
      ],
    },
    {
      group: "High School Courses",
      place: "ITIS Greppi",
      years: "2015–2020",
      items: [
        { name: "Sistemi e Reti", professor: "Vincenzo Villa", professorHref: "https://www.vincenzov.net/" },
        { name: "Telecomunicazioni", professor: "Calogero Cancellieri", professorHref: "https://www.linkedin.com/in/calogero-cancellieri-718b3523/" },
        { name: "Theory of Coding", professor: "Samuele Redaelli", professorHref: "https://www.linkedin.com/in/samuele-redaelli-b837ab14b/" },
        "History and Italian Literature — Paola Fumagalli",
      ],
    },
  ],

  teaching: {
    assistant: [
      { role: "Teacher Assistant", course: "Quantum Field Theory I & II", person: "Diego Hofman", personHref: "https://www.uva.nl/en/profile/h/o/d.m.hofman/d.m.hofman.html", place: "University of Amsterdam", year: "2025" },
      { role: "Teacher Assistant", course: "Electrodynamics", person: "Kareljan Schoutens", personHref: "https://www.linkedin.com/in/kareljan-schoutens-39b30849/", place: "University of Amsterdam", year: "2025" },
    ],
    note: "Not teaching independently yet — stay tuned.",
  },

  projects: [
    {
      category: "Academic: Theses & Coursework",
      items: [
        {
          name: "MSc Thesis: Continuous Non-Invertible Symmetries",
          description: "Master's thesis at the University of Amsterdam (supervisor Diego Hofman): generalized global symmetries in the 3d XY model and the abelian Higgs model, related by particle–vortex duality. 103 pages, plus the defence talk.",
          type: "Thesis",
          repo: "https://github.com/alessiomartini/msc-thesis-non-invertible-symmetries",
          pdf: "https://github.com/alessiomartini/msc-thesis-non-invertible-symmetries/raw/main/continuous_non_inv_sym_in_3d_OFFICIAL.pdf",
          screenshots: ["images/projects/msc-thesis-non-invertible-symmetries/1.jpg", "images/projects/msc-thesis-non-invertible-symmetries/2.jpg", "images/projects/msc-thesis-non-invertible-symmetries/3.jpg"],
        },
        {
          name: "BSc Thesis: Scale Anomaly in Quantum Mechanics",
          description: "Bachelor's thesis at Milano-Bicocca (supervisor Noppadol Mekareeya): how quantization breaks the classical scale invariance of the attractive inverse-square potential, a fully solvable example of an anomaly.",
          type: "Thesis",
          repo: "https://github.com/alessiomartini/bsc-thesis-scale-anomaly-in-qm",
          pdf: "pdfs/Tesi_Martini_867624_v3.pdf",
          screenshots: ["images/projects/bsc-thesis-scale-anomaly-in-qm/1.jpg", "images/projects/bsc-thesis-scale-anomaly-in-qm/2.jpg", "images/projects/bsc-thesis-scale-anomaly-in-qm/3.jpg"],
        },
        {
          name: "Econophysics: Tutorial Notebooks",
          description: "Worked solutions, in Python notebooks, to the tutorial exercises of Michael Benzaquen's course Modelling Financial Markets (École Polytechnique).",
          repo: "https://github.com/alessiomartini/notebooks-econophysics-benzaquen",
          type: "Notes",
        },
        {
          name: "Machine & Deep Learning: Notebooks",
          description: "Study log of notebooks from three courses (Géron's book, PyTorch, deep learning), from running the textbook code to implementing the layers myself.",
          repo: "https://github.com/alessiomartini/notebooks-ml-and-deep-learning",
          type: "Notes",
        },
        {
          name: "Course Exercises & Coursework",
          description: "Exercises, lab write-ups and homework from the Bachelor's and Master's courses, one repository each: <a class=\"text-link\" href=\"https://github.com/alessiomartini/bsc-computational-physics-exercises\" target=\"_blank\" rel=\"noopener noreferrer\">Computational Physics</a>, <a class=\"text-link\" href=\"https://github.com/alessiomartini/bsc-physics-lab-1-mechanics-and-waves\" target=\"_blank\" rel=\"noopener noreferrer\">Physics Lab 1</a>, <a class=\"text-link\" href=\"https://github.com/alessiomartini/msc-hydrodynamics-homework\" target=\"_blank\" rel=\"noopener noreferrer\">Hydrodynamics</a>, <a class=\"text-link\" href=\"https://github.com/alessiomartini/msc-non-equilibrium-statistical-mechanics\" target=\"_blank\" rel=\"noopener noreferrer\">Non-Equilibrium Statistical Mechanics</a>, <a class=\"text-link\" href=\"https://github.com/alessiomartini/bsc-physics-lab-2-circuits-and-optics\" target=\"_blank\" rel=\"noopener noreferrer\">Physics Lab 2</a>, <a class=\"text-link\" href=\"https://github.com/alessiomartini/bsc-intro-to-c-programming\" target=\"_blank\" rel=\"noopener noreferrer\">Introduction to C</a> and a <a class=\"text-link\" href=\"https://github.com/alessiomartini/msc-liquid-fragmentation-report\" target=\"_blank\" rel=\"noopener noreferrer\">short report on liquid fragmentation</a>.",
          type: "Notes",
        },
      ],
    },
    {
      category: "Lecture Notes",
      // Listed apart from the other projects, under its own heading.
      separate: true,
      items: [
        {
          name: "Data-Driven Dynamical Systems: Lecture Notes",
          description: "LaTeX study notes of Steve Brunton's video course on dynamical systems and machine learning, with every point linked to the second of the video where it is said and the Matlab demos rewritten in Python.",
          repo: "https://github.com/alessiomartini/lecture-notes-brunton-dynamical-systems-data",
          pdf: "pdfs/lecture-notes-dynamical-systems-data.pdf",
          type: "Notes",
          status: "In progress",
          screenshots: ["images/projects/lecture-notes-dynamical-systems-data/1.jpg", "images/projects/lecture-notes-dynamical-systems-data/2.jpg", "images/projects/lecture-notes-dynamical-systems-data/3.jpg"],
        },
        {
          name: "MIT 18.642: Lecture Notes",
          description: "LaTeX study notes of MIT's Topics in Mathematics with Applications in Finance, with full derivations, exercises and historical asides.",
          repo: "https://github.com/alessiomartini/lecture-notes-mit-18642-math-finance",
          pdf: "https://github.com/alessiomartini/lecture-notes-mit-18642-math-finance/releases/download/latest-pdf/lecture-notes-mit-18642-A4.pdf",
          type: "Notes",
          status: "In progress",
          screenshots: ["images/projects/lecture-notes-mit-18642-math-finance/1.jpg", "images/projects/lecture-notes-mit-18642-math-finance/2.jpg", "images/projects/lecture-notes-mit-18642-math-finance/3.jpg"],
        },
        {
          name: "Economics of Money and Banking: Lecture Notes",
          description: "LaTeX study notes of Perry Mehrling's Columbia course, one chapter per lecture across 22 lectures, with links to the exact moment in each video.",
          type: "Notes",
          repo: "https://github.com/alessiomartini/lecture-notes-mehrling-money-and-banking",
          pdf: "pdfs/lecture-notes-economics-of-money-and-banking.pdf",
          status: "In progress",
          screenshots: ["images/projects/lecture-notes-economics-of-money-and-banking/1.jpg", "images/projects/lecture-notes-economics-of-money-and-banking/2.jpg", "images/projects/lecture-notes-economics-of-money-and-banking/3.jpg"],
        },
      ],
    },
    {
      category: "Physics & Mathematics",
      items: [
        {
          name: "Big Picture",
          description: "A conceptual map of physics, mathematics and the experiments behind them. Every field answers the same questions (what it asks, what it has established, what it rests on, where it breaks), links to the experiments that established or broke it, and cross-field threads follow one idea, like the action or universality, from field to field. Also exported as an Anki deck.",
          type: "Website",
          href: "https://alessiomartini.github.io/conceptual-map-physics-math/",
          repo: "https://github.com/alessiomartini/conceptual-map-physics-math",
          status: "In progress",
          screenshots: ["images/projects/conceptual-map-physics-math/1.png", "images/projects/conceptual-map-physics-math/2.png"],
        },
        {
          name: "Machine Learning Phases and Symmetries on the Lattice",
          description: "Monte Carlo simulations of lattice models and neural networks that recognise their phases. For the 2D Ising model (Metropolis and Wolff, checked against Onsager's exact solution), a 13-parameter network with translation and Z2 symmetry built in classifies the phases at 94% test accuracy, beating unconstrained networks with up to 260k parameters; PCA alone recovers the magnetization. Next: the 3D Z2 gauge theory.",
          type: "Research",
          repo: "https://github.com/alessiomartini/lattice-ml-symmetries",
          status: "In progress",
        },
      ],
    },
    {
      category: "Finance",
      items: [
        {
          name: "Job Research Website",
          description: "A private tracker for my job search in quant roles around Amsterdam: a daily scraper reads the job feeds of about 70 companies, classifies every title into a role family and groups the jobs by company tier; a companies page says what each one does, and a guide holds my profile and target-employer research. Access-protected behind a Cloudflare login, so the link only works for me.",
          type: "Website",
          href: "https://job-research-website.alemarti-2001.workers.dev",
          status: "Private",
          screenshots: ["images/projects/job-research-website/1.png", "images/projects/job-research-website/2.png"],
        },
        {
          name: "Wikipedia Attention & ETF Volatility",
          description: "A quantitative research prototype asking whether a spike in public attention (Wikipedia pageviews) to a company adds anything to a standard (HAR-style) forecast of realized volatility on a related ETF. Six ETF/article pairs over 2016–2026, strictly lagged features, walk-forward refits and Diebold–Mariano tests corrected for multiple comparisons. The answer is no: volatility persistence explains almost everything, and the null result is reported as such.",
          type: "Research",
          repo: "https://github.com/alessiomartini/wikipedia-attention-etf-volatility",
        },
        {
          name: "Mental Math",
          description: "A timed mental-arithmetic drill of the kind used in quant interviews. Every answer is logged in the browser; the site compares response times across question types (e.g. ×7 against all multiplications, additions with two carries against all additions), points out the slow ones and builds a targeted drill for each.",
          type: "Website",
          href: "https://alessiomartini.github.io/mental-math/",
          repo: "https://github.com/alessiomartini/mental-math",
          status: "In progress",
          screenshots: ["images/projects/mental-math/1.png"],
        },
        {
          name: "Radici",
          description: "A daily review method for the fundamentals of theoretical physics and mathematics: spaced repetition (FSRS) for definitions and statements, one derivation or theorem a day with pen and paper, and several solutions per problem that point out the results borrowed from other fields (Wick and Isserlis, residues and Feynman propagators, Liouville and Fokker-Planck).",
          type: "Website",
          href: "https://alessiomartini.github.io/radici/",
          repo: "https://github.com/alessiomartini/radici",
          status: "In progress",
        },
      ],
    },
    {
      category: "Maps & Data",
      items: [
        {
          name: "Geopolitics Atlas",
          description: "A personal reference site on ongoing conflicts, with an interactive world map — historical context, verified facts, and contested narratives, each with cited sources.",
          type: "Website",
          href: "https://alessiomartini.github.io/geopolitics-atlas/",
          repo: "https://github.com/alessiomartini/geopolitics-atlas",
          screenshots: ["images/projects/geopolitics-atlas/1.png"],
        },
        {
          name: "World Economies Map",
          description: "An interactive world map for understanding countries' economies: hovering a country shows the composition of public revenue and spending, clicking opens a page with more detail. Official data only, with sources cited. Under development; the repository is private for now because I have asked the data's author about copyright and I am waiting for the answer.",
          type: "Website",
          status: "Private",
        },
        {
          name: "Mountain Huts Map",
          description: "A map of alpine huts and bivouacs, starting from the Italian Alps and the Bergen (Norway) area, built so new regions are a one-line config change rather than a refactor.",
          type: "Website",
          href: "https://mountain-huts-map.alemarti-2001.workers.dev/",
          repo: "https://github.com/alessiomartini/mountain-huts-map",
          status: "In progress",
          screenshots: ["images/projects/mountain-huts-map/1.png", "images/projects/mountain-huts-map/2.png"],
        },
        {
          name: "Saved Films",
          description: "A custom site for the films I saved from Instagram posts: ratings, awards, cast, trailers and where to watch each one (Netflix, Prime Video, RaiPlay...). Started with 145 titles from my three saved collections.",
          type: "Website",
          href: "https://alessiomartini.github.io/film-salvati/",
          repo: "https://github.com/alessiomartini/film-salvati",
          status: "In progress",
        },
        {
          name: "Eating Amsterdam",
          description: "A collaborative map of places to eat well and cheap in and around Amsterdam — snack bars, döner, falafel, budget restaurants — with filters for price, rating, cuisine, and vegetarian/vegan options.",
          type: "Website",
          href: "https://alessiomartini.github.io/eating-amsterdam/",
          repo: "https://github.com/alessiomartini/eating-amsterdam",
          screenshots: ["images/projects/eating-amsterdam/1.png"],
        },
        {
          name: "Amsterdam Events",
          description: "Aggregates events happening in Amsterdam — jazz & live music, free museum entry, demonstrations, clubbing — from multiple source websites into one filterable static site.",
          type: "Website",
          href: "https://alessiomartini.github.io/amsterdam-events/",
          repo: "https://github.com/alessiomartini/amsterdam-events",
          screenshots: ["images/projects/amsterdam-events/1.png", "images/projects/amsterdam-events/2.png"],
        },
        {
          name: "The Real-Time Earth",
          description: "A modular catalog of live global data feeds, shown unmodified — no interpolation, no placeholders, gaps shown as gaps.",
          type: "Website",
          href: "https://realtime-earth.alemarti-2001.workers.dev",
          repo: "https://github.com/alessiomartini/realtime-earth",
          status: "In progress",
          screenshots: ["images/projects/realtime-earth/1.png", "images/projects/realtime-earth/2.png"],
        },
      ],
    },
    {
      category: "Useful Apps",
      items: [
        {
          name: "Site Notes",
          description: "A single write-only backend (Cloudflare Worker + D1 database) that collects the feedback and notes sent from the feedback box of each of my sites. Repository not public.",
          type: "Tool",
          status: "Private",
        },
        {
          name: "Google Tasks CLI",
          description: "A minimal Python command-line client for Google Tasks (OAuth desktop flow), to list, add and complete tasks from the terminal. Repository not public.",
          type: "Tool",
          status: "Private",
        },
        {
          name: "Life Log",
          description: "A local-only tool that merges several personal logs and data exports into one timeline page, linked by date, regenerated by a Python build script. Runs on one local SQLite database; repository not public.",
          type: "Tool",
          status: "Private",
        },
        {
          name: "CV Sources",
          description: "A single LaTeX source that builds the general CV of this site and the role-targeted variants (prop trading, energy, asset management), with a Makefile. Repository not public.",
          type: "Tool",
          status: "Private",
        },
        {
          name: "Anki Decks",
          description: "My personal Anki decks for spaced-repetition review, including the English vocabulary moved over from EngVocab. On hold; repository not public.",
          type: "Tool",
          status: "Private",
        },
        {
          name: "Projects Overview",
          description: "My personal dashboard for all these projects: a progress ring and the open to-do list for each one, read automatically from every repo's ROADMAP.md, colour-coded by kind (websites, research, self-study, Android apps, school). It also works as an inbox for quick ideas from my phone, using GitHub itself as the database. The site was switched off in December 2026.",
          type: "Website",
          repo: "https://github.com/alessiomartini/projects-overview",
          status: "Outdated",
          screenshots: ["images/projects/projects-overview/1.png", "images/projects/projects-overview/2.png"],
        },
        {
          name: "Pantry",
          description: "Native Android app for managing groceries, pantry inventory, product expiration dates, and recipe ideas generated from what you have available.",
          type: "App",
          repo: "https://github.com/alessiomartini/grocery-list",
          screenshots: [
            "images/projects/grocery-list/1.jpg",
            "images/projects/grocery-list/2.jpg",
            "images/projects/grocery-list/3.jpg",
            "images/projects/grocery-list/4.jpg",
          ],
        },
        {
          name: "Health Log",
          description: "A private personal health log: vitals with trend charts, symptoms, medical visits and blood tests. Data lives as JSON files in a private repo and a Python script builds one self-contained HTML page, opened locally — no server, nothing online.",
          type: "Tool",
          repo: "https://github.com/alessiomartini/personal-healthcare",
        },
        {
          name: "EngVocab",
          description: "Superseded by Anki once it became clear this project was reinventing Anki's spaced repetition and note types — vocabulary now lives there day to day. Kept as a reference/prototype for language-learning ideas Anki doesn't cover.",
          type: "App",
          repo: "https://github.com/alessiomartini/flash-cards-app",
          screenshots: [
            "images/projects/flash-cards-app/1.jpg",
            "images/projects/flash-cards-app/2.jpg",
            "images/projects/flash-cards-app/3.jpg",
            "images/projects/flash-cards-app/4.jpg",
          ],
          status: "Outdated",
        },
      ],
    },
    {
      category: "Music",
      items: [
        {
          name: "Song Library",
          description: "Personal song library in lead-sheet form with melody, chord symbols, lyrics, transposition, vocal range, and Spotify/YouTube links.",
          type: "Website",
          href: "https://alessiomartini.github.io/music-library/",
          repo: "https://github.com/alessiomartini/music-library",
          screenshots: ["images/projects/music-library/1.png"],
        },
        {
          name: "Song Library: Transcription Pipeline",
          description: "The offline half of the Song Library: a Python pipeline that turns a recording into a lead sheet through source separation (Demucs) and melody transcription (Basic Pitch).",
          type: "Research",
          repo: "https://github.com/alessiomartini/music-library-offline",
          status: "In progress",
        },
        {
          name: "Harmonic Ear Training",
          description: "On hold: two existing apps, MyEarTraining and Functional Ear Trainer, already cover harmonic ear training well, so building a third has little point. Kept as a reference implementation in case a specific gap shows up later.",
          type: "Website",
          href: "https://alessiomartini.github.io/ear-training/",
          repo: "https://github.com/alessiomartini/ear-training",
          status: "Outdated",
          screenshots: ["images/projects/ear-training/1.png", "images/projects/ear-training/2.png"],
        },
      ],
    },
  ],

  resources: {
    educators: [
      { name: "Frederic Schuller", href: "https://people.utwente.nl/f.p.schuller?tab=education" },
      { name: "David Skinner", href: "https://www.damtp.cam.ac.uk/user/dbs26/teaching.html" },
      { name: "Tobias Osborne", href: "https://www.youtube.com/channel/UCpHjg_Qmzxm3xaAWRrwQPCA" },
      { name: "John McGreevy", href: "https://mcgreevy.physics.ucsd.edu/" },
      { name: "David Tong", href: "https://www.damtp.cam.ac.uk/user/tong/teaching.html" },
      { name: "Mehran Kardar", href: "https://www.mit.edu/~kardar/teaching/index.html" },
      { name: "EigenChris", href: "https://www.youtube.com/@eigenchris" },
      { name: "Alberto Zaffaroni", href: "https://virgilio.mib.infn.it/~zaffaron/" },
      { name: "Luca Delacrétaz", href: "https://scholar.google.com/citations?user=1E8Z9iYAAAAJ&hl=en" },
      { name: "Shu-Heng Shao", href: "https://scholar.google.com/citations?user=U9it6rEAAAAJ&hl=en" },
      { name: "Sakura Schäfer-Nameki", href: "https://scholar.google.com/citations?user=uOuzik8AAAAJ&hl=en" },
    ],
  },

  contacts: [
    { label: "Email", value: "alemarti.2001@gmail.com", href: "mailto:alemarti.2001@gmail.com?subject=%5BWEBSITE%20CONTACT%5D", icon: "mail" },
    { label: "GitHub", value: "github.com/alessiomartini", href: "https://github.com/alessiomartini", icon: "github" },
    { label: "LinkedIn", value: "linkedin.com/in/alessiomartini", href: "https://www.linkedin.com/in/alessiomartini/", icon: "linkedin" },
    { label: "Kaggle", value: "kaggle.com/alemartini2001", href: "https://www.kaggle.com/alemartini2001", icon: "code" },
    { label: "Stack Overflow", value: "stackoverflow.com/users/32032937/alessio", href: "https://stackoverflow.com/users/32032937/alessio", icon: "stackoverflow" },
    { label: "Goodreads", value: "goodreads.com/alessio-martini", href: "https://www.goodreads.com/user/show/183614865-alessio-martini", icon: "book" },
    { label: "SoloLearn", value: "sololearn.com/en/profile/8992711", href: "https://www.sololearn.com/en/profile/8992711", icon: "code" },
  ],

  elsewhere: [
    {
      description: "My brother, Daniele Martini, is a transportation engineer and business consultant who now runs his own consulting startup —",
      href: "https://www.danielemartini.eu/",
      linkText: "his site",
      external: true,
    },
  ],

  extraThings: {
    sports: [
      "Krav Maga — KMA Milano Cimiano (Simone di Lello)",
      "Kungfu — Accademia Arti Marziali Biassono",
      "Artistic Gymnastics — Oratorio Bernate, Palaunimec Arcore, Milano Gym Lab",
      "Breakdance — Arte e Spettacolo Lesmo",
      "Basketball — ProLoco Arcore, Ausonia Oreno",
      "Equestrian vaulting — ??? Villasanta",
      "Juggling — self-taught",
    ],
    music: [
      "Cello (I don't remember anymore how to play it)",
      "Piano",
      "Clarinet",
      "Guitar (self-taught)",
      "Trumpet (very bad player but self-taught)",
      "Voice — Singing (took a few lessons)",
    ],
    projects: [
      {
        title: "Opel Corsa 2006",
        items: ["Replacement of the timing chain on my Opel Corsa 2006, plus deep customization"],
      },
      {
        title: "Handstands all around",
        items: [],
        note: "Photos coming soon — handstands from various trips, with date and location.",
      },
      {
        title: "Bivouacs",
        items: [
          "Bivacco Zeb",
          "Bivacco del Piero — Monte Confinale",
          "Military-based 1-night hike",
          "2 hikes of 1 night in the Dolomites with gymnastics friends",
        ],
      },
      {
        title: "???",
        items: ["Copenhagen Downtown hostel volunteering"],
      },
      { title: "Guitar", description: "Fixing my new classical-gipsy guitar bridge, which was detaching." },
      { title: "Shelf", description: "Built a customized shelf of copper and wood for S******'s mum." },
      { title: "TV", description: "Rudimentary TV-hanging system." },
      { title: "Drink dispenser", description: "Built with S****** an automatic dispenser for soft drinks." },
      { title: "Bike", description: "Built (assembled) a fixie / single-speed bike." },
      { title: "Motorbike", description: "Fixing my first motorbike, a Honda CBF125, after my first accident." },
      { title: "Music LED", description: "LED system that turned on following the music (using a mic and a transistor)." },
      { title: "Swimming Pool", description: "Repaired S******'s pool's electrical filtering system (digging 1m deep for 5–10 meters)." },
      {
        title: "Proxy Hacking",
        description:
          "Hacked my high school's proxy firewall by redirecting internet traffic through HTTP port 22 via a personal proxy at home, built with a Raspberry Pi (the school used a proxy instead of a firewall, leaving us a way to do it — without telling us).",
      },
      { title: "RFID", description: "RFID-based system for the self-organized week at high school, from assembly to HTML/PHP to Python (3rd year of high school)." },
      { title: "Domotic House", description: "Miniature of a domotic house, as a school project (4th year of high school)." },
      { title: "Piano Tuning", description: "Failed piano tuning at my grandparents' place." },
      { title: "Wine", description: "Wine-making at my grandparents' place." },
      { title: "IPhone", description: "Failed replacement of S***'s iPhone battery/screen (I don't remember which one)." },
      { title: "Desk", description: "Building my own desk at a cost of €0." },
      {
        title: "Wardrobe",
        description: "Team effort: moving a wardrobe at high school.",
      },
      { title: "Plants", description: "Hanging plant system: the Vertical Forest of Amsterdam." },
      { title: "Bathroom", description: "I demolished my dad's upstairs bathroom (intending to renovate it), and he had to repair it afterwards." },
      { title: "Headset", description: "Replaced the battery (3.7V, 300mAh) in my Sony WH-CH510." },
    ],
    adventures: [
      { title: "Dishwasher", description: "Walked from Amsterdam, above Artis Zoo, to Diemen with a trolley found on the street, carrying a mini dishwasher." },
      { title: "Bakfiets", description: "Bakfiets (cargo bike) in the Rotterdam suburbs, with a Volkswagen electric car." },
      { title: "BATA vieren race", description: "Ran almost 8k around midnight in Germany, as a participant with the STAH-Saturnus gymnastics association." },
      { title: "Zaandvort", description: "By bike to Zandvoort with UvA friends — only V*****, C***** and S**** made it back the same way (very fast)." },
      { title: "BeOne Bike", description: "Went by bike to a small village between Haarlem and Leiden to buy a race bike for €60, then biked with two bikes to Haarlem for lunch at N****'s place with UvA friends." },
      { title: "KMA Cimiano to Arcore", description: "Walked and biked from Sesto San Giovanni to Arcore in the middle of the night." },
    ],
  },
};
