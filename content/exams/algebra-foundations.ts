import type { Exam } from "@/types/exam";

export const algebraFoundationsExam: Exam = {
  id: "exam-algebra-foundations",
  stageId: "algebra-foundations",
  passThreshold: 0.8,
  timeLimit: null,
  questions: [
    {
      id: "exam-af-1",
      type: "numeric",
      prompt: "Solve $5x - 15 = 0$ for $x$.",
      correctAnswer: 3,
      tolerance: 0.001,
      points: 1,
      explanation:
        "Add 15: $5x = 15$. Divide by 5: $x = 3$. Verify: $5(3) - 15 = 0$. ✓",
    },
    {
      id: "exam-af-2",
      type: "numeric",
      prompt: "Solve $-2x + 8 = 0$ for $x$.",
      correctAnswer: 4,
      tolerance: 0.001,
      points: 1,
      explanation:
        "Subtract 8: $-2x = -8$. Divide by $-2$: $x = 4$.",
    },
    {
      id: "exam-af-3",
      type: "multiple-choice",
      prompt:
        "Which ordered pair satisfies both $x + y = 5$ and $x - y = 1$?",
      choices: ["$(1, 4)$", "$(3, 2)$", "$(4, 1)$", "$(2, 3)$"],
      correctIndex: 1,
      points: 1,
      explanation:
        "Add the equations: $2x = 6$, so $x = 3$. Then $y = 5 - 3 = 2$. Only $(3, 2)$ satisfies both.",
    },
    {
      id: "exam-af-4",
      type: "numeric",
      prompt: "Simplify $2^3 \\cdot 2^4$. Enter the numeric result.",
      correctAnswer: 128,
      tolerance: 0.001,
      points: 1,
      explanation:
        "When multiplying powers with the same base, add exponents: $2^{3+4} = 2^7 = 128$.",
    },
    {
      id: "exam-af-5",
      type: "multiple-choice",
      prompt: "Simplify $\\dfrac{x^5}{x^2}$.",
      choices: ["$x^7$", "$x^3$", "$x^{2.5}$", "$x^{10}$"],
      correctIndex: 1,
      points: 1,
      explanation:
        "Dividing powers with the same base subtracts exponents: $x^{5-2} = x^3$.",
    },
    {
      id: "exam-af-6",
      type: "numeric",
      prompt: "Evaluate $\\log_2 8$.",
      correctAnswer: 3,
      tolerance: 0.001,
      points: 1,
      explanation:
        "$\\log_2 8$ asks: \"2 to what power equals 8?\" Since $2^3 = 8$, the answer is 3.",
    },
    {
      id: "exam-af-7",
      type: "numeric",
      prompt: "Solve for $x$: $\\log_{10} x = 2$.",
      correctAnswer: 100,
      tolerance: 0.001,
      points: 1,
      explanation:
        "By definition of logarithm, $\\log_{10} x = 2$ means $10^2 = x$, so $x = 100$.",
    },
    {
      id: "exam-af-8",
      type: "numeric",
      prompt: "What is the degree of the polynomial $3x^4 + 2x - 1$?",
      correctAnswer: 4,
      tolerance: 0,
      points: 1,
      explanation:
        "The degree is the highest power of $x$ that appears, which is 4.",
    },
    {
      id: "exam-af-9",
      type: "multiple-choice",
      prompt:
        "Which value of $x$ is excluded from the domain of $f(x) = \\dfrac{1}{x - 3}$?",
      choices: ["$-3$", "$0$", "$3$", "$\\infty$"],
      correctIndex: 2,
      points: 1,
      explanation:
        "The denominator $x - 3$ is zero when $x = 3$, and division by zero is undefined. So $x = 3$ is excluded.",
    },
    {
      id: "exam-af-10",
      type: "numeric",
      prompt: "If $f(x) = 2x + 1$, what is $f(3)$?",
      correctAnswer: 7,
      tolerance: 0.001,
      points: 1,
      explanation:
        "Substitute $x = 3$: $f(3) = 2(3) + 1 = 7$.",
    },
    {
      id: "exam-af-11",
      type: "numeric",
      prompt:
        "Let $f(x) = x + 1$ and $g(x) = 2x$. Compute $(f \\circ g)(3)$.",
      correctAnswer: 7,
      tolerance: 0.001,
      points: 1,
      explanation:
        "$(f \\circ g)(x) = f(g(x))$. First $g(3) = 6$, then $f(6) = 6 + 1 = 7$.",
    },
    {
      id: "exam-af-12",
      type: "multiple-choice",
      prompt:
        "If $f(x) = 3x - 2$, which expression equals $f^{-1}(x)$ (the inverse function)?",
      choices: [
        "$\\dfrac{x + 2}{3}$",
        "$\\dfrac{x - 2}{3}$",
        "$3x + 2$",
        "$\\dfrac{1}{3x - 2}$",
      ],
      correctIndex: 0,
      points: 1,
      explanation:
        "Solve $y = 3x - 2$ for $x$: $x = \\dfrac{y + 2}{3}$. Swap the names: $f^{-1}(x) = \\dfrac{x + 2}{3}$. Note that the inverse is not the reciprocal — option D is a classic distractor.",
    },
  ],
};
