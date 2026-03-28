# My Tech Portfolio

## 🌐 Home (Markdown + Next.js)

- Intro, skills snapshot, timeline
- Acts as the hub linking to each language-specific page

---

## ⚡ C Page

- **Goal**: Showcase C fundamentals and logic
- **Implementation**:
  - Write a small C program (e.g., factorial, matrix operations, or cryptography demo).
  - Compile it and expose the output via Next.js API route.
- **Markdown Section**:

  ```c
  // factorial.c
  #include <stdio.h>

  int factorial(int n) {
      if (n == 0) return 1;
      return n * factorial(n - 1);
  }

  int main() {
      int num = 5;
      printf("Factorial of %d is %d\n", num, factorial(num));
      return 0;
  }
  ```
