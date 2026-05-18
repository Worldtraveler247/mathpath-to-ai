import type { Difficulty, Lesson, Stage } from "@/types/curriculum";
import type { VideoSource } from "@/lib/youtube";
import { algebraFoundationsExam } from "@/content/exams/algebra-foundations";

const STUB_WHY_IT_MATTERS =
  "This lesson is being prepared. Check back soon, or jump ahead with the supplementary resources below.";

interface StubArgs {
  id: string;
  stageId: string;
  order: number;
  title: string;
  videoSource: VideoSource;
  difficulty?: Difficulty;
  estimatedMinutes?: number;
}

function stubLesson(args: StubArgs): Lesson {
  return {
    id: args.id,
    stageId: args.stageId,
    order: args.order,
    title: args.title,
    estimatedMinutes: args.estimatedMinutes ?? 45,
    difficulty: args.difficulty ?? 3,
    prerequisites: [],
    whyItMatters: STUB_WHY_IT_MATTERS,
    videoUrl: null,
    videoSource: args.videoSource,
    practiceProblems: [],
    nextLessonHook: "",
    supplementary: [],
    mdxPath: `${args.stageId}/${args.id}`,
  };
}

const algebraFoundations: Stage = {
  id: "algebra-foundations",
  order: 1,
  title: "Algebra Foundations",
  description:
    "The notation, manipulation, and function thinking every later stage depends on. If you can move symbols around fluently here, calculus and linear algebra stop feeling like a wall.",
  estimatedWeeks: 7,
  lessons: [
    {
      id: "linear-equations",
      stageId: "algebra-foundations",
      order: 1,
      title: "Linear Equations",
      estimatedMinutes: 45,
      difficulty: 1,
      prerequisites: [],
      whyItMatters:
        "Linear equations are the simplest case of the linear models that underpin nearly every ML system you'll touch. Logistic regression, the output layer of a neural net, gradient descent updates — all of them are linear equations in different costumes. Getting fluent here is non-negotiable.",
      videoUrl: null,
      videoSource: "Khan Academy",
      practiceProblems: [
        {
          id: "linear-equations-1",
          type: "multiple-choice",
          prompt: "Solve $3x + 6 = 0$ for $x$.",
          choices: ["$x = -2$", "$x = 2$", "$x = -6$", "$x = 6$"],
          correctIndex: 0,
          hints: [
            "The general form is $ax + b = 0$. Match $a$ and $b$ in this equation.",
            "Subtract $b$ from both sides first, then divide by $a$.",
            "$3x = -6$, then $x = \\dfrac{-6}{3}$.",
          ],
          solution:
            "Subtract 6: $3x = -6$. Divide by 3: $x = -2$. Always check: $3(-2) + 6 = -6 + 6 = 0$. ✓",
        },
        {
          id: "linear-equations-2",
          type: "numeric",
          prompt: "Solve $4x - 12 = 0$ for $x$. Enter just the number.",
          correctAnswer: 3,
          tolerance: 0.001,
          hints: [
            "Same recipe: isolate $x$ on one side.",
            "Add 12 to both sides, then divide by 4.",
            "$4x = 12$, so $x = \\dfrac{12}{4}$.",
          ],
          solution:
            "Add 12: $4x = 12$. Divide by 4: $x = 3$. Verify: $4(3) - 12 = 12 - 12 = 0$. ✓",
        },
        {
          id: "linear-equations-3",
          type: "multiple-choice",
          prompt:
            "Rewrite $4x + 2y = 8$ in slope-intercept form. What is the slope $m$?",
          choices: ["$m = 4$", "$m = -2$", "$m = 2$", "$m = -\\tfrac{1}{2}$"],
          correctIndex: 1,
          hints: [
            "Slope-intercept form is $y = mx + b$. You need $y$ alone on the left.",
            "Move the $4x$ term to the right side, then divide everything by 2.",
            "$2y = -4x + 8$, so dividing by 2 gives $y = -2x + 4$.",
          ],
          solution:
            "Subtract $4x$: $2y = -4x + 8$. Divide by 2: $y = -2x + 4$. The slope is $m = -2$.",
        },
        {
          id: "linear-equations-4",
          type: "numeric",
          prompt:
            "What is the $y$-intercept of $y = 3x + 7$? Enter just the number.",
          correctAnswer: 7,
          tolerance: 0.001,
          hints: [
            "The $y$-intercept is the value of $y$ when $x = 0$.",
            "Plug $x = 0$ into the equation.",
            "$y = 3(0) + 7$.",
          ],
          solution:
            "Set $x = 0$: $y = 3(0) + 7 = 7$. In slope-intercept form $y = mx + b$, the constant $b$ is always the $y$-intercept.",
        },
        {
          id: "linear-equations-5",
          type: "multiple-choice",
          prompt: "Which of the following is NOT a linear equation?",
          choices: [
            "$y = 3x + 1$",
            "$y = 2x^2 + 5$",
            "$2x + 3y = 6$",
            "$y - 4 = 7$",
          ],
          correctIndex: 1,
          hints: [
            "The variable in a linear equation can only appear to the first power.",
            "Scan each option for exponents on the variable other than 1.",
            "$x^2$ means $x$ to the second power — that's a quadratic, not a linear equation.",
          ],
          solution:
            "The defining feature of a linear equation is that the variable appears only to the first power. $y = 2x^2 + 5$ has $x^2$, which makes it a quadratic, not linear. The other three are all of the form $ax + b = c$ or $ax + by = c$.",
        },
      ],
      nextLessonHook:
        "Next we'll generalize from a single equation to systems of equations, which is the door into matrices.",
      supplementary: [
        {
          title: "Solving linear equations — Khan Academy unit",
          url: "https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:solve-equations-inequalities",
          source: "Khan Academy",
        },
      ],
      mdxPath: "algebra-foundations/linear-equations",
    },
    {
      id: "systems-of-equations",
      stageId: "algebra-foundations",
      order: 2,
      title: "Systems of Linear Equations",
      estimatedMinutes: 60,
      difficulty: 2,
      prerequisites: ["linear-equations"],
      whyItMatters:
        "A linear system is the scalar-version preview of every matrix equation in linear algebra. The normal equations of least-squares regression, the weight updates in gradient descent, and the linear layers in a transformer all reduce to systems like the ones in this lesson — just with thousands of variables instead of two.",
      videoUrl: null,
      videoSource: "Khan Academy",
      practiceProblems: [
        {
          id: "systems-1",
          type: "multiple-choice",
          prompt:
            "Use substitution to solve: $y = 2x$ and $x + y = 9$. What is $(x, y)$?",
          choices: ["$(3, 6)$", "$(6, 3)$", "$(2, 7)$", "$(4, 5)$"],
          correctIndex: 0,
          hints: [
            "The first equation already gives $y$ in terms of $x$. Substitute into the second.",
            "Replace $y$ with $2x$: $x + 2x = 9$.",
            "$3x = 9$, so $x = 3$. Then $y = 2(3) = 6$.",
          ],
          solution:
            "Substituting $y = 2x$ into $x + y = 9$ gives $3x = 9$, so $x = 3$ and $y = 6$. The solution is $(3, 6)$.",
        },
        {
          id: "systems-2",
          type: "multiple-choice",
          prompt:
            "Use elimination to solve: $2x + y = 8$ and $x + y = 5$. What is $(x, y)$?",
          choices: ["$(2, 3)$", "$(3, 2)$", "$(4, 0)$", "$(1, 4)$"],
          correctIndex: 1,
          hints: [
            "Subtract the second equation from the first. The $y$ terms cancel.",
            "$(2x + y) - (x + y) = 8 - 5$, so $x = 3$.",
            "With $x = 3$, the second equation gives $3 + y = 5$, so $y = 2$.",
          ],
          solution:
            "Subtracting the second from the first: $x = 3$. Then $y = 5 - 3 = 2$. The solution is $(3, 2)$.",
        },
        {
          id: "systems-3",
          type: "numeric",
          prompt:
            "Given $y = 2$ and $2x + 3y = 16$, what is $x$? Enter just the number.",
          correctAnswer: 5,
          tolerance: 0.001,
          hints: [
            "Substitute $y = 2$ into the second equation.",
            "$2x + 3(2) = 16$, so $2x + 6 = 16$.",
            "$2x = 10$, so $x = 5$.",
          ],
          solution:
            "Substitute $y = 2$: $2x + 6 = 16$, so $2x = 10$, so $x = 5$.",
        },
        {
          id: "systems-4",
          type: "multiple-choice",
          prompt:
            "Which system has NO solution (parallel lines)?",
          choices: [
            "$y = 2x + 1$ and $y = 2x + 3$",
            "$y = 2x + 1$ and $y = -2x + 1$",
            "$y = 2x + 1$ and $y = x + 1$",
            "$y = 2x + 1$ and $y = 2x + 1$",
          ],
          correctIndex: 0,
          hints: [
            "Parallel lines have the same slope but different y-intercepts.",
            "Compare the slope $m$ in each pair of equations.",
            "Both $y = 2x + 1$ and $y = 2x + 3$ have slope 2 but different intercepts.",
          ],
          solution:
            "Option A: both lines have slope 2 but different y-intercepts (1 and 3). They are parallel and never intersect, so the system has no solution. The last option has *the same* line written twice — that has infinitely many solutions, not zero.",
        },
        {
          id: "systems-5",
          type: "numeric",
          prompt:
            "Solve: $3x + 2y = 12$ and $-3x + y = -3$. What is $y$?",
          correctAnswer: 3,
          tolerance: 0.001,
          hints: [
            "Adding the two equations cancels $x$ — the coefficients are $+3$ and $-3$.",
            "Adding gives $3y = 9$.",
            "$y = 3$.",
          ],
          solution:
            "Adding eliminates $x$: $(3x + 2y) + (-3x + y) = 12 + (-3)$, so $3y = 9$, giving $y = 3$. (And then $x = 2$.)",
        },
      ],
      nextLessonHook:
        "Up next: exponents and radicals. We'll review the rules for $x^a x^b$, $(x^a)^b$, and how $\\sqrt{x}$ relates to $x^{1/2}$ — manipulation skills you'll need before logarithms.",
      supplementary: [
        {
          title: "Systems of equations — Khan Academy unit",
          url: "https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:systems-of-equations",
          source: "Khan Academy",
        },
      ],
      mdxPath: "algebra-foundations/systems-of-equations",
    },
    stubLesson({
      id: "exponents-and-radicals",
      stageId: "algebra-foundations",
      order: 3,
      title: "Exponents and Radicals",
      videoSource: "Khan Academy",
      difficulty: 1,
    }),
    stubLesson({
      id: "logarithms",
      stageId: "algebra-foundations",
      order: 4,
      title: "Logarithms",
      videoSource: "Khan Academy",
      difficulty: 2,
      estimatedMinutes: 60,
    }),
    stubLesson({
      id: "polynomial-functions",
      stageId: "algebra-foundations",
      order: 5,
      title: "Polynomial Functions",
      videoSource: "Professor Leonard",
      difficulty: 2,
    }),
    stubLesson({
      id: "rational-functions",
      stageId: "algebra-foundations",
      order: 6,
      title: "Rational Functions",
      videoSource: "Professor Leonard",
      difficulty: 2,
    }),
    {
      id: "functions-and-graphs",
      stageId: "algebra-foundations",
      order: 7,
      title: "Functions and Their Graphs",
      estimatedMinutes: 60,
      difficulty: 2,
      prerequisites: ["linear-equations"],
      whyItMatters:
        "A neural network is a composition of functions. Activation functions (ReLU, sigmoid, softmax) are functions in exactly the strict input-to-output sense from this lesson. Loss functions are functions. Even the training procedure is a function-finding problem. Get fluent with function notation now and you'll read deep learning papers with the brackets where they should be.",
      videoUrl: null,
      videoSource: "Khan Academy",
      practiceProblems: [
        {
          id: "functions-1",
          type: "numeric",
          prompt: "If $f(x) = 5x - 3$, what is $f(2)$?",
          correctAnswer: 7,
          tolerance: 0.001,
          hints: [
            "To evaluate $f(2)$, substitute $x = 2$ into the expression.",
            "$f(2) = 5(2) - 3$.",
            "$10 - 3 = 7$.",
          ],
          solution: "$f(2) = 5(2) - 3 = 10 - 3 = 7$.",
        },
        {
          id: "functions-2",
          type: "multiple-choice",
          prompt:
            "Which of these relations is NOT a function? (Hint: think about whether any input maps to more than one output.)",
          choices: [
            "$y = x^2$",
            "$y = 3x + 1$",
            "$x = y^2$ (so $y = \\pm \\sqrt{x}$)",
            "$y = |x|$",
          ],
          correctIndex: 2,
          hints: [
            "A function gives exactly one output per input.",
            "For $x = 4$ in option C, what values of $y$ work?",
            "$x = 4$ gives both $y = 2$ and $y = -2$ — two outputs for one input.",
          ],
          solution:
            "Option C fails the vertical line test: a single input $x = 4$ produces both $y = 2$ and $y = -2$. That violates the \"exactly one output\" rule. The others all give a single $y$ for each $x$.",
        },
        {
          id: "functions-3",
          type: "multiple-choice",
          prompt:
            "What is the domain of $f(x) = \\sqrt{x - 2}$?",
          choices: [
            "All real numbers",
            "$x \\geq 0$",
            "$x \\geq 2$",
            "$x > 2$",
          ],
          correctIndex: 2,
          hints: [
            "The square root of a negative real number is not a real number.",
            "We need $x - 2 \\geq 0$.",
            "Solving: $x \\geq 2$.",
          ],
          solution:
            "For the square root to produce a real number, we need $x - 2 \\geq 0$, i.e. $x \\geq 2$. Note: $x = 2$ is allowed because $\\sqrt{0} = 0$.",
        },
        {
          id: "functions-4",
          type: "multiple-choice",
          prompt:
            "What is the range of $f(x) = x^2 + 1$?",
          choices: [
            "All real numbers",
            "$y \\geq 0$",
            "$y \\geq 1$",
            "$y > 1$",
          ],
          correctIndex: 2,
          hints: [
            "Range = the set of outputs the function actually produces.",
            "$x^2$ is always $\\geq 0$, so $x^2 + 1$ is always $\\geq 1$.",
            "The minimum, $y = 1$, is reached at $x = 0$.",
          ],
          solution:
            "$x^2 \\geq 0$ for any real $x$, so $f(x) = x^2 + 1 \\geq 1$. The minimum value $1$ is reached at $x = 0$. Range: $y \\geq 1$.",
        },
        {
          id: "functions-5",
          type: "numeric",
          prompt:
            "Let $g(x) = 2x + 1$. Compute $g(g(2))$.",
          correctAnswer: 11,
          tolerance: 0.001,
          hints: [
            "Evaluate the inside first: $g(2)$.",
            "$g(2) = 2(2) + 1 = 5$. Now compute $g(5)$.",
            "$g(5) = 2(5) + 1 = 11$.",
          ],
          solution:
            "Function composition evaluates inside-out. $g(2) = 5$, then $g(5) = 11$. This is exactly the pattern of stacked layers in a neural network — each layer's output becomes the next layer's input.",
        },
      ],
      nextLessonHook:
        "Final lesson of Stage 1: function composition and inverses. We'll formalize the $(f \\circ g)(x)$ notation you just used and show how to undo a function with $f^{-1}$.",
      supplementary: [
        {
          title: "Functions — Khan Academy unit",
          url: "https://www.khanacademy.org/math/algebra/x2f8bb11595b61c86:functions",
          source: "Khan Academy",
        },
      ],
      mdxPath: "algebra-foundations/functions-and-graphs",
    },
    stubLesson({
      id: "function-composition",
      stageId: "algebra-foundations",
      order: 8,
      title: "Function Composition and Inverses",
      videoSource: "Khan Academy",
      difficulty: 3,
    }),
  ],
  masteryCheck: algebraFoundationsExam,
};

const precalcTrig: Stage = {
  id: "precalc-trig",
  order: 2,
  title: "Pre-Calculus and Trigonometry",
  description:
    "Function families, the unit circle, and a first encounter with limits. This is the stage that converts you from \"can do algebra\" to \"can think in functions.\"",
  estimatedWeeks: 5,
  lessons: [
    stubLesson({
      id: "function-families",
      stageId: "precalc-trig",
      order: 1,
      title: "Function Families and Transformations",
      videoSource: "Khan Academy",
      difficulty: 2,
    }),
    stubLesson({
      id: "exponential-functions",
      stageId: "precalc-trig",
      order: 2,
      title: "Exponential Functions in Depth",
      videoSource: "Khan Academy",
      difficulty: 2,
    }),
    stubLesson({
      id: "logarithmic-functions",
      stageId: "precalc-trig",
      order: 3,
      title: "Logarithmic Functions in Depth",
      videoSource: "Khan Academy",
      difficulty: 3,
    }),
    stubLesson({
      id: "unit-circle",
      stageId: "precalc-trig",
      order: 4,
      title: "The Unit Circle and Radians",
      videoSource: "Khan Academy",
      difficulty: 2,
    }),
    stubLesson({
      id: "trig-functions",
      stageId: "precalc-trig",
      order: 5,
      title: "Sine, Cosine, and Tangent",
      videoSource: "Khan Academy",
      difficulty: 3,
    }),
    stubLesson({
      id: "trig-identities",
      stageId: "precalc-trig",
      order: 6,
      title: "Trigonometric Identities",
      videoSource: "Professor Leonard",
      difficulty: 3,
    }),
    stubLesson({
      id: "intro-to-limits",
      stageId: "precalc-trig",
      order: 7,
      title: "Introduction to Limits",
      videoSource: "Professor Leonard",
      difficulty: 3,
      estimatedMinutes: 60,
    }),
  ],
  masteryCheck: null,
};

const calculus: Stage = {
  id: "calculus",
  order: 3,
  title: "Single-Variable Calculus",
  description:
    "Derivatives, the chain rule, and partial derivatives. The chain rule is backprop in disguise — this is where you start seeing the shape of deep learning math.",
  estimatedWeeks: 9,
  lessons: [
    stubLesson({
      id: "limits",
      stageId: "calculus",
      order: 1,
      title: "Limits Formally",
      videoSource: "Professor Leonard",
      difficulty: 3,
    }),
    stubLesson({
      id: "derivatives-from-first-principles",
      stageId: "calculus",
      order: 2,
      title: "Derivatives From First Principles",
      videoSource: "3Blue1Brown",
      difficulty: 3,
      estimatedMinutes: 60,
    }),
    stubLesson({
      id: "derivative-rules",
      stageId: "calculus",
      order: 3,
      title: "Derivative Rules",
      videoSource: "Professor Leonard",
      difficulty: 3,
    }),
    stubLesson({
      id: "chain-rule",
      stageId: "calculus",
      order: 4,
      title: "The Chain Rule (Drilled Hard — This Is Backprop)",
      videoSource: "3Blue1Brown",
      difficulty: 4,
      estimatedMinutes: 75,
    }),
    stubLesson({
      id: "implicit-differentiation",
      stageId: "calculus",
      order: 5,
      title: "Implicit Differentiation",
      videoSource: "Professor Leonard",
      difficulty: 4,
    }),
    stubLesson({
      id: "partial-derivatives",
      stageId: "calculus",
      order: 6,
      title: "Partial Derivatives",
      videoSource: "Khan Academy",
      difficulty: 4,
    }),
    stubLesson({
      id: "gradient-vector",
      stageId: "calculus",
      order: 7,
      title: "The Gradient as a Vector of Partials",
      videoSource: "3Blue1Brown",
      difficulty: 4,
    }),
    stubLesson({
      id: "definite-integrals",
      stageId: "calculus",
      order: 8,
      title: "Definite Integrals as Area",
      videoSource: "3Blue1Brown",
      difficulty: 3,
    }),
    stubLesson({
      id: "fundamental-theorem",
      stageId: "calculus",
      order: 9,
      title: "Fundamental Theorem of Calculus",
      videoSource: "Professor Leonard",
      difficulty: 4,
    }),
  ],
  masteryCheck: null,
};

const linearAlgebra: Stage = {
  id: "linear-algebra",
  order: 4,
  title: "Linear Algebra",
  description:
    "Vectors, matrices, transformations, eigenvalues, SVD, PCA. The single most leveraged stage for modern ML — almost every operation in a transformer is a matrix multiply.",
  estimatedWeeks: 14,
  lessons: [
    stubLesson({
      id: "vectors-in-rn",
      stageId: "linear-algebra",
      order: 1,
      title: "Vectors in R^n",
      videoSource: "3Blue1Brown",
      difficulty: 2,
    }),
    stubLesson({
      id: "vector-operations",
      stageId: "linear-algebra",
      order: 2,
      title: "Vector Operations",
      videoSource: "3Blue1Brown",
      difficulty: 3,
    }),
    stubLesson({
      id: "dot-product",
      stageId: "linear-algebra",
      order: 3,
      title: "The Dot Product and Cosine Similarity",
      videoSource: "3Blue1Brown",
      difficulty: 3,
    }),
    stubLesson({
      id: "matrices",
      stageId: "linear-algebra",
      order: 4,
      title: "Matrices",
      videoSource: "3Blue1Brown",
      difficulty: 3,
    }),
    stubLesson({
      id: "matrix-multiplication",
      stageId: "linear-algebra",
      order: 5,
      title: "Matrix Multiplication",
      videoSource: "3Blue1Brown",
      difficulty: 4,
    }),
    stubLesson({
      id: "linear-transformations",
      stageId: "linear-algebra",
      order: 6,
      title: "Linear Transformations",
      videoSource: "3Blue1Brown",
      difficulty: 4,
    }),
    stubLesson({
      id: "determinants",
      stageId: "linear-algebra",
      order: 7,
      title: "Determinants",
      videoSource: "3Blue1Brown",
      difficulty: 3,
    }),
    stubLesson({
      id: "eigenvalues-eigenvectors",
      stageId: "linear-algebra",
      order: 8,
      title: "Eigenvalues and Eigenvectors",
      videoSource: "3Blue1Brown",
      difficulty: 4,
      estimatedMinutes: 75,
    }),
    stubLesson({
      id: "diagonalization",
      stageId: "linear-algebra",
      order: 9,
      title: "Diagonalization",
      videoSource: "MIT OCW",
      difficulty: 4,
    }),
    stubLesson({
      id: "svd",
      stageId: "linear-algebra",
      order: 10,
      title: "Singular Value Decomposition",
      videoSource: "MIT OCW",
      difficulty: 5,
      estimatedMinutes: 90,
    }),
    stubLesson({
      id: "pca",
      stageId: "linear-algebra",
      order: 11,
      title: "Principal Component Analysis",
      videoSource: "StatQuest",
      difficulty: 4,
    }),
    stubLesson({
      id: "matrix-factorizations",
      stageId: "linear-algebra",
      order: 12,
      title: "Other Matrix Factorizations",
      videoSource: "MIT OCW",
      difficulty: 5,
    }),
  ],
  masteryCheck: null,
};

const probabilityStatistics: Stage = {
  id: "probability-statistics",
  order: 5,
  title: "Probability and Statistics",
  description:
    "Bayes' theorem, distributions, expectation, and maximum likelihood. ML training objectives are statistical estimators — this stage is where loss functions stop being magic.",
  estimatedWeeks: 7,
  lessons: [
    stubLesson({
      id: "sample-spaces",
      stageId: "probability-statistics",
      order: 1,
      title: "Sample Spaces and Events",
      videoSource: "StatQuest",
      difficulty: 2,
    }),
    stubLesson({
      id: "conditional-probability",
      stageId: "probability-statistics",
      order: 2,
      title: "Conditional Probability",
      videoSource: "StatQuest",
      difficulty: 3,
    }),
    stubLesson({
      id: "bayes-theorem",
      stageId: "probability-statistics",
      order: 3,
      title: "Bayes' Theorem",
      videoSource: "3Blue1Brown",
      difficulty: 3,
    }),
    stubLesson({
      id: "random-variables",
      stageId: "probability-statistics",
      order: 4,
      title: "Random Variables",
      videoSource: "StatQuest",
      difficulty: 3,
    }),
    stubLesson({
      id: "expectation-variance",
      stageId: "probability-statistics",
      order: 5,
      title: "Expectation and Variance",
      videoSource: "MIT OCW",
      difficulty: 3,
    }),
    stubLesson({
      id: "distributions",
      stageId: "probability-statistics",
      order: 6,
      title: "Common Distributions",
      videoSource: "StatQuest",
      difficulty: 3,
    }),
    stubLesson({
      id: "joint-distributions",
      stageId: "probability-statistics",
      order: 7,
      title: "Joint and Marginal Distributions",
      videoSource: "MIT OCW",
      difficulty: 4,
    }),
    stubLesson({
      id: "mle",
      stageId: "probability-statistics",
      order: 8,
      title: "Maximum Likelihood Estimation",
      videoSource: "StatQuest",
      difficulty: 4,
      estimatedMinutes: 75,
    }),
  ],
  masteryCheck: null,
};

const aiMath: Stage = {
  id: "ai-math",
  order: 6,
  title: "AI-Specific Math",
  description:
    "Softmax, cross-entropy, KL divergence, backprop derived end-to-end, the attention mechanism. The payoff stage — everything before this was building the muscles to read these papers without flinching.",
  estimatedWeeks: 7,
  lessons: [
    stubLesson({
      id: "softmax",
      stageId: "ai-math",
      order: 1,
      title: "The Softmax Function",
      videoSource: "Karpathy",
      difficulty: 4,
    }),
    stubLesson({
      id: "cross-entropy",
      stageId: "ai-math",
      order: 2,
      title: "Cross-Entropy Loss",
      videoSource: "StatQuest",
      difficulty: 4,
    }),
    stubLesson({
      id: "kl-divergence",
      stageId: "ai-math",
      order: 3,
      title: "KL Divergence and Entropy",
      videoSource: "Karpathy",
      difficulty: 5,
    }),
    stubLesson({
      id: "information-theory",
      stageId: "ai-math",
      order: 4,
      title: "Information Theory Primitives",
      videoSource: "DeepLearning.AI",
      difficulty: 5,
    }),
    stubLesson({
      id: "gradient-descent",
      stageId: "ai-math",
      order: 5,
      title: "Gradient Descent Variants",
      videoSource: "Karpathy",
      difficulty: 4,
    }),
    stubLesson({
      id: "backpropagation",
      stageId: "ai-math",
      order: 6,
      title: "Backpropagation Derived End-to-End",
      videoSource: "Karpathy",
      difficulty: 5,
      estimatedMinutes: 90,
    }),
    stubLesson({
      id: "attention-mechanism",
      stageId: "ai-math",
      order: 7,
      title: "The Attention Mechanism Math",
      videoSource: "3Blue1Brown",
      difficulty: 5,
      estimatedMinutes: 90,
    }),
    stubLesson({
      id: "positional-encodings",
      stageId: "ai-math",
      order: 8,
      title: "Positional Encodings",
      videoSource: "Karpathy",
      difficulty: 5,
    }),
    stubLesson({
      id: "scaling-laws",
      stageId: "ai-math",
      order: 9,
      title: "Why Scaling Laws Look Like They Do",
      videoSource: "DeepLearning.AI",
      difficulty: 5,
    }),
  ],
  masteryCheck: null,
};

export const CURRICULUM: Stage[] = [
  algebraFoundations,
  precalcTrig,
  calculus,
  linearAlgebra,
  probabilityStatistics,
  aiMath,
];

const STAGES_BY_ID = new Map<string, Stage>(
  CURRICULUM.map((stage) => [stage.id, stage]),
);

const LESSONS_BY_ID = new Map<string, Lesson>(
  CURRICULUM.flatMap((stage) => stage.lessons).map((lesson) => [
    lesson.id,
    lesson,
  ]),
);

export function getStage(stageId: string): Stage | undefined {
  return STAGES_BY_ID.get(stageId);
}

export function getLesson(lessonId: string): Lesson | undefined {
  return LESSONS_BY_ID.get(lessonId);
}

export function allLessons(): Lesson[] {
  return CURRICULUM.flatMap((stage) => stage.lessons);
}

export function nextLesson(lessonId: string): Lesson | undefined {
  const lessons = allLessons();
  const index = lessons.findIndex((l) => l.id === lessonId);
  if (index === -1) return undefined;
  return lessons[index + 1];
}

export function previousStage(stageId: string): Stage | undefined {
  const stage = getStage(stageId);
  if (!stage || stage.order === 1) return undefined;
  return CURRICULUM.find((s) => s.order === stage.order - 1);
}
