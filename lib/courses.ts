import type { SupportedLanguage } from "@/lib/languages";

export type TopicAnswer = {
  summary: string;
  example: string;
  syntax: string;
};

export type CourseTopic = {
  id: string;
  title: string;
  language: SupportedLanguage;
  starterCode: string;
  answer: TopicAnswer;
};

export type Course = {
  id: string;
  name: string;
  topics: CourseTopic[];
};

export const courses: Course[] = [
  {
    id: "javascript",
    name: "JavaScript Basics",
    topics: [
      {
        id: "js-variables",
        title: "Variables and Constants",
        language: "javascript",
        starterCode: "const name = 'Aman';\nlet score = 95;\nconsole.log(name, score);",
        answer: {
          summary:
            "In JavaScript, use const when the reference should not be reassigned and use let for values that may change. This keeps code predictable and avoids accidental reassignment.",
          example: "Store a fixed app name in const and an updatable counter in let.",
          syntax: "const appName = 'Compiler';\nlet runCount = 0;\nrunCount += 1;"
        }
      },
      {
        id: "js-loop",
        title: "For Loop",
        language: "javascript",
        starterCode: "for (let i = 1; i <= 5; i++) {\n  console.log(i);\n}",
        answer: {
          summary:
            "for loop is best when iteration count is known. It has three parts: initialization, condition, and increment. Keep loop body small and avoid heavy operations inside.",
          example: "Print first five natural numbers or build a sum from 1 to N.",
          syntax: "for (let i = 0; i < 5; i++) {\n  console.log(i);\n}"
        }
      },
      {
        id: "js-function",
        title: "Functions",
        language: "javascript",
        starterCode: "function add(a, b) {\n  return a + b;\n}\nconsole.log(add(4, 6));",
        answer: {
          summary:
            "Functions create reusable logic blocks. Prefer descriptive names and clear input-output behavior. Keep single responsibility per function for readability.",
          example: "Create validateEmail(), calculateTotal(), and formatDate() as separate functions.",
          syntax: "function add(a, b) {\n  return a + b;\n}\nconst result = add(2, 3);"
        }
      }
    ]
  },
  {
    id: "typescript",
    name: "TypeScript Fundamentals",
    topics: [
      {
        id: "ts-types",
        title: "Primitive Types",
        language: "typescript",
        starterCode: "const username: string = 'Ravi';\nconst age: number = 22;\nconsole.log(username, age);",
        answer: {
          summary:
            "TypeScript primitive types (string, number, boolean, etc.) catch mismatches at compile time. This reduces runtime bugs and improves IDE suggestions.",
          example: "User profile model where age must always be number and name must always be string.",
          syntax: "const username: string = 'Ravi';\nconst age: number = 22;\nconst isActive: boolean = true;"
        }
      },
      {
        id: "ts-interface",
        title: "Interface",
        language: "typescript",
        starterCode:
          "interface User {\n  name: string;\n  email: string;\n}\nconst u: User = { name: 'Ria', email: 'ria@mail.com' };\nconsole.log(u.name);",
        answer: {
          summary:
            "Interfaces define the shape of objects and enforce contracts. They are useful for API responses, component props, and domain models.",
          example: "Define Product interface once and use it across list page, detail page, and cart service.",
          syntax: "interface User {\n  name: string;\n  email: string;\n}\nconst user: User = { name: 'Ria', email: 'ria@mail.com' };"
        }
      },
      {
        id: "ts-array",
        title: "Typed Arrays",
        language: "typescript",
        starterCode: "const nums: number[] = [1, 2, 3, 4];\nconsole.log(nums.reduce((a, b) => a + b, 0));",
        answer: {
          summary:
            "Typed arrays enforce element types and prevent accidental mixed values. This makes collection operations safer and easier to refactor.",
          example: "Order IDs as number[] and role names as string[] to prevent wrong pushes.",
          syntax: "const nums: number[] = [1, 2, 3];\nnums.push(4);\n// nums.push('x') -> type error"
        }
      }
    ]
  },
  {
    id: "python",
    name: "Python Essentials",
    topics: [
      {
        id: "py-print",
        title: "Print and Input",
        language: "python",
        starterCode: "name = 'Asha'\nprint('Hello', name)",
        answer: {
          summary:
            "print() sends formatted output to console and input() reads user text. Convert input types explicitly when numeric operations are required.",
          example: "Take user age from input, convert to int, and print next year age.",
          syntax: "name = input('Enter name: ')\nage = int(input('Enter age: '))\nprint('Hello', name, 'next year:', age + 1)"
        }
      },
      {
        id: "py-if",
        title: "If Else",
        language: "python",
        starterCode: "n = 7\nif n % 2 == 0:\n    print('Even')\nelse:\n    print('Odd')",
        answer: {
          summary:
            "if-elif-else controls branching logic. Conditions should be simple and readable. Use indentation carefully since Python blocks depend on it.",
          example: "Check marks and assign grade categories with if-elif-else.",
          syntax: "marks = 74\nif marks >= 90:\n    print('A')\nelif marks >= 75:\n    print('B')\nelse:\n    print('C')"
        }
      },
      {
        id: "py-loop",
        title: "While Loop",
        language: "python",
        starterCode: "i = 1\nwhile i <= 3:\n    print(i)\n    i += 1",
        answer: {
          summary:
            "while loop repeats until condition turns false. Always update loop state to avoid infinite loops.",
          example: "Retry login at most three times using counter-based while loop.",
          syntax: "attempt = 1\nwhile attempt <= 3:\n    print('Try', attempt)\n    attempt += 1"
        }
      }
    ]
  },
  {
    id: "java",
    name: "Java Core",
    topics: [
      {
        id: "java-main",
        title: "Main Method",
        language: "java",
        starterCode:
          "public class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hello Java\");\n  }\n}",
        answer: {
          summary:
            "main() is the entry point of a Java application. JVM starts execution from this method, so signature must match exactly.",
          example: "Read command-line arguments from args and print them in main().",
          syntax:
            "public class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Program started\");\n  }\n}"
        }
      },
      {
        id: "java-class",
        title: "Class and Object",
        language: "java",
        starterCode:
          "class Car {\n  String name = \"Tesla\";\n}\npublic class Main {\n  public static void main(String[] args) {\n    Car c = new Car();\n    System.out.println(c.name);\n  }\n}",
        answer: {
          summary:
            "A class is a blueprint and an object is its runtime instance. Use classes to group data and behavior logically.",
          example: "Create Student class with fields name and rollNo, then print object values.",
          syntax:
            "class Student {\n  String name;\n  Student(String name) { this.name = name; }\n}\nStudent s = new Student(\"Aman\");"
        }
      },
      {
        id: "java-loop",
        title: "For Loop",
        language: "java",
        starterCode:
          "public class Main {\n  public static void main(String[] args) {\n    for (int i = 1; i <= 3; i++) {\n      System.out.println(i);\n    }\n  }\n}",
        answer: {
          summary:
            "for loop is ideal for counted iteration. Keep boundaries clear (`<` vs `<=`) to avoid off-by-one errors.",
          example: "Iterate over array indexes and print each element.",
          syntax: "for (int i = 0; i < arr.length; i++) {\n  System.out.println(arr[i]);\n}"
        }
      }
    ]
  }
];
