export type SupportedLanguage =
  | "javascript"
  | "typescript"
  | "python"
  | "java"
  | "sql"
  | "r"
  | "html"
  | "css"
  | "c"
  | "cpp"
  | "csharp"
  | "go"
  | "kotlin"
  | "swift"
  | "dsa"
  | "numpy"
  | "pandas"
  | "rust";

export type LanguageConfig = {
  label: string;
  shortLabel: string;
  icon: string;
  fileName: string;
  monacoLanguage: string;
  pistonRuntime: {
    language: string;
    version: string;
  };
  starterCode: string;
};

export const languageConfigs: Record<SupportedLanguage, LanguageConfig> = {
  javascript: {
    label: "JavaScript (Node)",
    shortLabel: "JS",
    icon: "JS",
    fileName: "main.js",
    monacoLanguage: "javascript",
    pistonRuntime: { language: "javascript", version: "*" },
    starterCode: "console.log('Hello from JavaScript');"
  },
  typescript: {
    label: "TypeScript",
    shortLabel: "TS",
    icon: "TS",
    fileName: "main.ts",
    monacoLanguage: "typescript",
    pistonRuntime: { language: "typescript", version: "*" },
    starterCode: "const message: string = 'Hello from TypeScript';\nconsole.log(message);"
  },
  python: {
    label: "Python",
    shortLabel: "PY",
    icon: "PY",
    fileName: "main.py",
    monacoLanguage: "python",
    pistonRuntime: { language: "python", version: "*" },
    starterCode: "print('Hello from Python')"
  },
  java: {
    label: "Java",
    shortLabel: "JV",
    icon: "JV",
    fileName: "Main.java",
    monacoLanguage: "java",
    pistonRuntime: { language: "java", version: "*" },
    starterCode:
      "public class Main {\n  public static void main(String[] args) {\n    System.out.println(\"Hello from Java\");\n  }\n}"
  },
  sql: {
    label: "SQL",
    shortLabel: "DB",
    icon: "DB",
    fileName: "query.sql",
    monacoLanguage: "sql",
    pistonRuntime: { language: "sqlite3", version: "*" },
    starterCode: "CREATE TABLE users(id INTEGER, name TEXT);\nINSERT INTO users VALUES (1, 'Neha');\nSELECT * FROM users;"
  },
  r: {
    label: "R",
    shortLabel: "R",
    icon: "R",
    fileName: "main.r",
    monacoLanguage: "r",
    pistonRuntime: { language: "r", version: "*" },
    starterCode: "x <- c(1,2,3)\nprint(mean(x))"
  },
  html: {
    label: "HTML",
    shortLabel: "HT",
    icon: "HT",
    fileName: "index.html",
    monacoLanguage: "html",
    pistonRuntime: { language: "javascript", version: "*" },
    starterCode: "console.log('HTML editor selected. Use preview for full rendering.');"
  },
  css: {
    label: "CSS",
    shortLabel: "CS",
    icon: "CS",
    fileName: "styles.css",
    monacoLanguage: "css",
    pistonRuntime: { language: "javascript", version: "*" },
    starterCode: "console.log('CSS editor selected. Use preview for visual output.');"
  },
  c: {
    label: "C",
    shortLabel: "C",
    icon: "C",
    fileName: "main.c",
    monacoLanguage: "c",
    pistonRuntime: { language: "c", version: "*" },
    starterCode: "#include <stdio.h>\nint main(){\n  printf(\"Hello from C\\n\");\n  return 0;\n}"
  },
  cpp: {
    label: "C++",
    shortLabel: "C++",
    icon: "C++",
    fileName: "main.cpp",
    monacoLanguage: "cpp",
    pistonRuntime: { language: "cpp", version: "*" },
    starterCode: "#include <iostream>\nusing namespace std;\nint main(){\n  cout << \"Hello from C++\" << endl;\n  return 0;\n}"
  },
  csharp: {
    label: "C#",
    shortLabel: "C#",
    icon: "C#",
    fileName: "Program.cs",
    monacoLanguage: "csharp",
    pistonRuntime: { language: "csharp", version: "*" },
    starterCode: "using System;\nclass Program {\n  static void Main() {\n    Console.WriteLine(\"Hello from C#\");\n  }\n}"
  },
  go: {
    label: "Go",
    shortLabel: "GO",
    icon: "GO",
    fileName: "main.go",
    monacoLanguage: "go",
    pistonRuntime: { language: "go", version: "*" },
    starterCode: "package main\nimport \"fmt\"\nfunc main(){\n  fmt.Println(\"Hello from Go\")\n}"
  },
  kotlin: {
    label: "Kotlin",
    shortLabel: "KT",
    icon: "KT",
    fileName: "Main.kt",
    monacoLanguage: "kotlin",
    pistonRuntime: { language: "kotlin", version: "*" },
    starterCode: "fun main() {\n  println(\"Hello from Kotlin\")\n}"
  },
  swift: {
    label: "Swift",
    shortLabel: "SW",
    icon: "SW",
    fileName: "main.swift",
    monacoLanguage: "swift",
    pistonRuntime: { language: "swift", version: "*" },
    starterCode: "print(\"Hello from Swift\")"
  },
  dsa: {
    label: "DSA",
    shortLabel: "DS",
    icon: "DS",
    fileName: "main.py",
    monacoLanguage: "python",
    pistonRuntime: { language: "python", version: "*" },
    starterCode: "arr = [5, 2, 9, 1]\narr.sort()\nprint(arr)"
  },
  numpy: {
    label: "NumPy",
    shortLabel: "NP",
    icon: "NP",
    fileName: "main.py",
    monacoLanguage: "python",
    pistonRuntime: { language: "python", version: "*" },
    starterCode: "import numpy as np\na = np.array([1,2,3])\nprint(a.mean())"
  },
  pandas: {
    label: "Pandas",
    shortLabel: "PD",
    icon: "PD",
    fileName: "main.py",
    monacoLanguage: "python",
    pistonRuntime: { language: "python", version: "*" },
    starterCode: "import pandas as pd\ndf = pd.DataFrame({'name':['Neha'], 'score':[99]})\nprint(df)"
  },
  rust: {
    label: "Rust",
    shortLabel: "RS",
    icon: "RS",
    fileName: "main.rs",
    monacoLanguage: "rust",
    pistonRuntime: { language: "rust", version: "*" },
    starterCode: "fn main() {\n    println!(\"Hello from Rust\");\n}"
  }
};

export const defaultLanguage: SupportedLanguage = "typescript";
