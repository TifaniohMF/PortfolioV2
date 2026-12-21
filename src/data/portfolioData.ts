import { SkillCategory, Project, EducationItem } from '../types';

export const PERSONAL_INFO = {
  fullName: "RANDRIANOELINA Tifanioh Mahefa Fandresentsoa",
  shortName: "Tifanioh RANDRIANOELINA",
  initials: "TR",
  role: {
    en: "Mathematics & Computer Science Student",
    fr: "Étudiant en Mathématiques & Informatique"
  },
  institution: {
    en: "University of Antananarivo",
    fr: "Université d'Antananarivo"
  },
  faculty: {
    en: "Faculty of Science",
    fr: "Faculté des Sciences"
  },
  location: "Antananarivo, Madagascar",
  email: "randrianoelinatifanioh@gmail.com",
  github: "https://github.com/TifaniohMF",
  githubUsername: "TifaniohMF",
  linkedin: "https://www.linkedin.com/in/tifanioh-mahefa-fandresentsoa-randrianoelina-205747361",
  tagline: "→ solve, prove, code",
  bio: {
    en: "Passionate about mathematics, numerical analysis, and programming. I develop mathematical algorithms and tools in C/C++ and Python.",
    fr: "Passionné par les mathématiques, l'analyse numérique et la programmation. Je développe des algorithmes mathématiques et des programmes en C/C++ et Python."
  },
  aboutParagraphs: {
    en: [
      "Currently pursuing studies in Mathematics and Computer Science at the University of Antananarivo, I focus on applying theoretical mathematical concepts to practical programming.",
      "My interests include numerical linear algebra (matrix solving, factorizations), numerical root finding, polynomial algebra, and algorithm implementation in C, C++, and Python.",
      "My goal is to deepen my knowledge in applied mathematics, numerical computing, and software development."
    ],
    fr: [
      "Actuellement en cursus de Mathématiques et Informatique à l'Université d'Antananarivo, je m'intéresse à l'application concrète des concepts mathématiques par la programmation.",
      "Mes centres d'intérêt portent sur l'algèbre linéaire numérique (résolution de systèmes, décompositions matricielles), l'analyse numérique (recherche de racines d'équations), les polynômes et l'implémentation d'algorithmes en C, C++ et Python.",
      "Mon objectif est d'approfondir mes connaissances en mathématiques appliquées, calcul numérique et développement logiciel."
    ]
  },
  quote: {
    text: {
      en: "Computer science is no more about computers than astronomy is about telescopes. Mathematics and algorithms are its true essence.",
      fr: "L'informatique n'est pas plus la science des ordinateurs que l'astronomie n'est celle des télescopes. Les mathématiques et les algorithmes en constituent l'essence même."
    },
    author: "Edsger W. Dijkstra",
    role: {
      en: "Turing Award Laureate & Computer Science Pioneer",
      fr: "Pionnier de l'informatique & Lauréat du Prix Turing"
    }
  },
  stats: [
    { label: { en: "Degree Focus", fr: "Parcours" }, value: "Student Math/CS" },
    { label: { en: "Core Languages", fr: "Langages clés" }, value: "C, C++, Python, LaTeX" },
    { label: { en: "Open Repositories", fr: "Dépôts Publics" }, value: "4+ Active Projects" },
    { label: { en: "Domain", fr: "Domaine" }, value: "Scientific Computing" }
  ]
};

export const getSkillCategories = (lang: 'en' | 'fr'): SkillCategory[] => [
  {
    id: "math",
    title: lang === 'fr' ? "Compétences Mathématiques" : "Mathematical Competencies",
    subtitle: lang === 'fr' ? "Fondements théoriques et mathématiques appliquées" : "Theoretical foundations and applied mathematics",
    iconName: "Binary",
    accentColor: "sky",
    items: [
      {
        name: lang === 'fr' ? "Algèbre linéaire numérique" : "Numerical Linear Algebra",
        subtext: lang === 'fr'
          ? "Espaces vectoriels, décompositions matricielles (LU, Cholesky, QR), valeurs & vecteurs propres, conditionnement."
          : "Vector spaces, matrix factorizations (LU, Cholesky, QR), eigenvalues & eigenvectors, conditioning.",
        tags: ["Matrices", "LU / Cholesky", "Spectral Theory"]
      },
      {
        name: lang === 'fr' ? "Analyse numérique & Convergence" : "Numerical Analysis & Convergence",
        subtext: lang === 'fr'
          ? "Méthodes itératives, discrétisation, analyse d'erreur résiduelle, stabilité numérique."
          : "Iterative methods, discretization, residual error analysis, numerical stability.",
        tags: ["Residual Error", "Stability", "Interpolation"]
      },
      {
        name: lang === 'fr' ? "Optimisation mathématique" : "Mathematical Optimization",
        subtext: lang === 'fr'
          ? "Optimisation sous contraintes, descente de gradient, programmation linéaire et convexe."
          : "Constrained optimization, gradient descent, linear and convex programming.",
        tags: ["Gradient", "Convexity", "Duality"]
      },
      {
        name: lang === 'fr' ? "Probabilités & Statistique" : "Probability & Statistics",
        subtext: lang === 'fr'
          ? "Lois de probabilité usuelles, inférence statistique, et modélisation."
          : "Standard distributions, statistical inference, and modeling.",
        tags: ["Inference", "Sampling"]
      },
      {
        name: lang === 'fr' ? "Analyse réelle et complexe" : "Real & Complex Analysis",
        subtext: lang === 'fr'
          ? "Calcul différentiel et intégral, séries de fonctions, topologie métrique, convergence uniforme."
          : "Differential & integral calculus, series of functions, metric topology, uniform convergence.",
        tags: ["Calculus", "Integration", "Topology"]
      }
    ]
  },
  {
    id: "languages",
    title: lang === 'fr' ? "Langages & Outils de Calcul" : "Languages & Computing Frameworks",
    subtitle: lang === 'fr' ? "Développement logiciel scientifique" : "Scientific software development",
    iconName: "Code2",
    accentColor: "teal",
    items: [
      {
        name: "C / C++ (ISO Standard)",
        subtext: lang === 'fr'
          ? "Gestion manuelle de la mémoire, pointeurs, structures de données optimisées, templates, exécution ultra-rapide."
          : "Low-level memory management, pointers, optimized data structures, templates, high-speed computational routines.",
        tags: ["Systems", "Memory Control", "Algorithms", "Performance"]
      },
      {
        name: "Python (NumPy, SciPy)",
        subtext: lang === 'fr'
          ? "Écosystème de calcul scientifique, manipulation tensorielle/matricielle, calcul symbolique, visualisation."
          : "Scientific computing ecosystem, vectorized tensor/matrix manipulation, symbolic math, visualization.",
        tags: ["NumPy", "SciPy", "Pandas", "Scikit-Learn"]
      },
      {
        name: "LaTeX (Academic Typesetting)",
        subtext: lang === 'fr'
          ? "Rédaction scientifique rigoureuse, formules mathématiques complexes, rapports académiques et monographies."
          : "Rigorous scientific typesetting, complex mathematical notation, academic monographs and proofs.",
        tags: ["Typography", "Formulas", "Monographs", "TikZ"]
      },
      {
        name: "Modern base Web",
        subtext: lang === 'fr'
          ? "Interfaces interactives, visualisations scientifiques sur le Web, HTML5/CSS3, TypeScript & React."
          : "Interactive interfaces, dynamic mathematical graphs, HTML5/CSS3, TypeScript & modern web standards.",
        tags: ["TypeScript", "Css", "Html"]
      }
    ]
  },
  {
    id: "tools",
    title: lang === 'fr' ? "Environnement & Workflow" : "Environment & Developer Tooling",
    subtitle: lang === 'fr' ? "Productivité et ingénierie logicielle" : "Productivity & software engineering",
    iconName: "Terminal",
    accentColor: "gold",
    items: [
      {
        name: "Linux",
        subtext: lang === 'fr'
          ? "Commandes Shell / Bash, automatisation par scripts, compilation GCC/Clang, gestionnaire de paquets."
          : "Shell / Bash scripting, system administration.",
        tags: ["Bash", "Automation"]
      },
      {
        name: "Git & GitHub",
        subtext: lang === 'fr'
          ? "Contrôle de version distribué, flux de travail par branches, documentation d'API et archivage de code."
          : "Distributed version control, branching strategies, semantic versioning, open-source documentation.",
        tags: ["Git", "Version Control", "CI/CD", "Open Source"]
      },
      {
        name: "Visual Studio Code & Tooling",
        subtext: lang === 'fr'
          ? "Environnement de développement intégré, débogage C++ avec GDB, extension Python et intégration LaTeX."
          : "Integrated development workflow, native C++ debugging with GDB, Python virtualenvs, LaTeX workshop.",
        tags: ["IDE", "GDB Debugger", "Extensions", "Clangd"]
      },
      {
        name: "Jupyter Notebook & Data Lab",
        subtext: lang === 'fr'
          ? "Prototypage interactif, calcul symbolique (SymPy), validation de théorèmes et tracé de fonctions."
          : "Interactive prototyping, symbolic computation, theorem verification, mathematical curve plotting.",
        tags: ["Interactive", "SymPy", "Matplotlib", "Validation"]
      }
    ]
  }
];

export const getProjects = (lang: 'en' | 'fr'): Project[] => [
  {
    id: "solve-linear-system",
    title: "SolveLinearSystem",
    subtitle: lang === 'fr' 
      ? "Résolution de systèmes linéaires en Python" 
      : "Linear System Solvers in Python",
    description: lang === 'fr'
      ? "Scripts Python pour la résolution de systèmes d'équations linéaires (Ax = b). Implémentation des méthodes directes classiques (élimination de Gauss avec pivot, factorisation LU, Cholesky) et de méthodes itératives (Jacobi, Gauss-Seidel)."
      : "Python scripts for solving linear equation systems (Ax = b). Implements standard direct methods (Gaussian elimination with pivoting, LU factorization, Cholesky) and iterative methods (Jacobi, Gauss-Seidel).",
    mathTopic: lang === 'fr' ? "Algèbre linéaire numérique" : "Numerical Linear Algebra",
    technologies: ["Python", "NumPy", "Linear Algebra"],
    githubUrl: "https://github.com/TifaniohMF/SolveLinearSystem",
    iconName: "Grid",
    keyFeatures: lang === 'fr' ? [
      "Élimination de Gauss avec choix du pivot partiel",
      "Décomposition LU et factorisation de Cholesky",
      "Méthodes itératives : Jacobi et Gauss-Seidel avec seuil de tolérance",
      "Exemples de calcul et vérification sur différentes matrices"
    ] : [
      "Gaussian elimination with partial pivoting",
      "LU decomposition and Cholesky factorization",
      "Iterative methods: Jacobi and Gauss-Seidel with tolerance threshold",
      "Example test matrices and validation"
    ],
    formula: "A \\cdot x = b",
    complexity: {
      time: "Direct: O(n³) | Itératif: O(k · n²)",
      space: "O(n²)"
    },
    sampleCode: {
      language: "python",
      filename: "lu.py",
      code: `import numpy as np

def decomposition_lu(A):
    """
    Décomposition LU d'une matrice carré
    """
    n = len(A)
    # Init : L with 1 in diagonal, U with 0
    L = np.eye(n) 
    U = np.zeros((n,n))
    for i in range(n):
        # Calculation  rows i of U
        for k in range(i,n):
            s1 = sum(L[i][j]*U[j][k] for j in range(i))
            U[i][k] = A[i][k] - s1
        
        # Calculation L
        for k in range(i+1, n):
            s2 = sum(L[k][j]*U[j][i] for j in range(i))
            if U[i][i] == 0:
                raise ValueError("Zero pivot encountered")
            L[k][i] = (A[k][i] - s2)/U[i][i]
    return L,U`
    },
    theoreticalNotes: lang === 'fr'
      ? "Permet de résoudre le système en deux étapes triangulaires simples : Ly = b (descente) puis Ux = y (remontée)."
      : "Solves the system in two triangular substitution steps: Ly = b (forward) then Ux = y (back substitution)."
  },
  {
    id: "L-math",
    title: "L-math",
    subtitle: lang === 'fr'
      ? "Bibliothèque mathématiques"
      : "Mathematics library",
    description: lang === 'fr'
      ? "Dépôt regroupant divers algorithmes et formule mathématique implémenter en Python, C et C++"
      : "Repository grouping various algorithms and mathematical formula implement in Python, C and C++",
    mathTopic: lang === 'fr' ? "Mathematique" : "Mathematics",
    technologies: ["Python", "C", "C++"],
    githubUrl: "https://github.com/TifaniohMF/L-math",
    iconName: "BookOpen"
   }
];

export const getEducationData = (lang: 'en' | 'fr'): EducationItem[] => [
  {
    period: lang === 'fr' ? "En cours d'études (Cursus Universitaire)" : "Currently Enrolled (University Degree)",
    degree: lang === 'fr'
      ? "Licence en Mathématiques & Informatique"
      : "Bachelor / Degree Program in Mathematics & Computer Science",
    institution: lang === 'fr'
      ? "Université d'Antananarivo — Faculté des Sciences"
      : "University of Antananarivo — Faculty of Science",
    location: "Antananarivo, Madagascar",
    description: lang === 'fr'
      ? "Formation universitaire d'excellence combinant les mathématiques fondamentales (algèbre générale, analyse réelle et complexe, topologie, probabilités, statistiques)."
      : "Rigorous academic curriculum pairing foundational pure & applied mathematics (abstract algebra, real & complex analysis, topology, probability theory, statistcs).",
    coursework: lang === 'fr' ? [
      "Algèbre Linéaire Avancée, Espaces Vectoriels & Décompositions",
      "Analyse Numérique, Calcul Matriciel & Analyse d'Erreurs",
      "Analyse Réelle, Calcul Différentiel et Intégral, Topologie",
      "Probabilités, Statistique Mathématique & Processus Stochastiques",
      "Optimisation Mathématique & Recherche Opérationnelle",
      "Algorithmique & Structures de Données en C/C++"
    ] : [
      "Advanced Linear Algebra, Vector Spaces & Matrix Decompositions",
      "Numerical Analysis, Matrix Computations & Error Estimation",
      "Real Analysis, Differential & Integral Calculus, Topology",
      "Probability Theory, Mathematical Statistics & Stochastic Processes",
      "Mathematical Optimization & Operations Research",
      "Algorithms & Advanced Data Structures in C/C++"
    ],
    isCurrent: true
  }
];
