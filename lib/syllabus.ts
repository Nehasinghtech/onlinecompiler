import type { SupportedLanguage } from "@/lib/languages";

export type SyllabusSection = {
  title: string;
  topics: string[];
};

export type SyllabusEntry = {
  id: string;
  name: string;
  icon: string;
  description: string;
  compilerLanguage?: SupportedLanguage;
  sections: SyllabusSection[];
};

export const syllabusCatalog: SyllabusEntry[] = [
  {
    id: "python",
    name: "Python",
    icon: "PY",
    description: "Python programming from basics to projects.",
    compilerLanguage: "python",
    sections: [
      { title: "Python Basics", topics: ["Syntax", "Variables", "Data Types", "Input Output", "Type Casting"] },
      { title: "Control Flow", topics: ["If Else", "For Loop", "While Loop", "Break Continue", "Pass"] },
      { title: "Functions", topics: ["Function Definition", "Arguments", "Return", "Lambda", "Recursion"] },
      { title: "Core Data Structures", topics: ["List", "Tuple", "Set", "Dictionary", "Comprehensions"] },
      { title: "Files and Exceptions", topics: ["File Handling", "With Statement", "Try Except", "Finally", "Custom Errors"] },
      { title: "OOP", topics: ["Class Object", "Inheritance", "Polymorphism", "Encapsulation", "Dunder Methods"] },
      { title: "Modules", topics: ["Import", "Packages", "Standard Library", "Virtual Env", "Pip"] },
      { title: "Advanced Python", topics: ["Iterators", "Generators", "Decorators", "Context Manager", "Typing"] }
    ]
  },
  {
    id: "javascript",
    name: "JavaScript",
    icon: "JS",
    description: "Modern JavaScript for web and backend development.",
    compilerLanguage: "javascript",
    sections: [
      { title: "JS Fundamentals", topics: ["Variables", "Data Types", "Operators", "Type Coercion", "Strict Mode"] },
      { title: "Flow and Loops", topics: ["If Else", "Switch", "For", "While", "Error Handling"] },
      { title: "Functions", topics: ["Function Declaration", "Arrow Function", "Scope", "Closure", "Callbacks"] },
      { title: "Objects and Arrays", topics: ["Object", "Array Methods", "Destructuring", "Spread", "JSON"] },
      { title: "Async JS", topics: ["Promises", "Async Await", "Fetch API", "Event Loop", "Timers"] },
      { title: "DOM", topics: ["Selectors", "Events", "Manipulation", "Forms", "Storage"] },
      { title: "ES6+", topics: ["Modules", "Classes", "Template Literals", "Optional Chaining", "Map Set"] },
      { title: "Projects", topics: ["Todo App", "Counter", "API Integration", "Calculator", "Mini Game"] }
    ]
  },
  {
    id: "typescript",
    name: "TypeScript",
    icon: "TS",
    description: "Type-safe JavaScript for scalable applications.",
    compilerLanguage: "typescript",
    sections: [
      { title: "TypeScript Intro", topics: ["Setup", "Compiler", "Basic Types", "Any Unknown", "Type Inference"] },
      { title: "Functions and Objects", topics: ["Function Types", "Optional Params", "Interfaces", "Type Alias", "Readonly"] },
      { title: "Advanced Types", topics: ["Union", "Intersection", "Literal Types", "Narrowing", "Type Guards"] },
      { title: "Generics", topics: ["Generic Functions", "Generic Interfaces", "Constraints", "Utility Types", "Mapped Types"] },
      { title: "Classes", topics: ["Class", "Access Modifiers", "Inheritance", "Abstract Class", "Implements"] },
      { title: "Modules", topics: ["Import Export", "Namespace", "Declaration Files", "tsconfig", "Path Aliases"] },
      { title: "Async TS", topics: ["Promise Types", "Async Await", "Error Types", "API Typing", "Fetch Wrapper"] },
      { title: "TS in Projects", topics: ["React TS", "Node TS", "Express TS", "Testing", "Build"] }
    ]
  },
  {
    id: "java",
    name: "Java",
    icon: "JV",
    description: "Core Java to object-oriented programming and collections.",
    compilerLanguage: "java",
    sections: [
      { title: "Java Basics", topics: ["JDK Setup", "Syntax", "Variables", "Data Types", "Operators"] },
      { title: "Control Statements", topics: ["If Else", "Switch", "For", "While", "Do While"] },
      { title: "Methods", topics: ["Method Definition", "Parameters", "Return", "Overloading", "Varargs"] },
      { title: "OOP in Java", topics: ["Class Object", "Constructor", "Inheritance", "Polymorphism", "Abstraction"] },
      { title: "Encapsulation", topics: ["Access Modifiers", "Getters Setters", "Packages", "Static", "Final"] },
      { title: "Exception Handling", topics: ["Try Catch", "Throws", "Custom Exception", "Finally", "Checked Unchecked"] },
      { title: "Collections", topics: ["List", "Set", "Map", "Iterator", "Comparable Comparator"] },
      { title: "Java Advanced", topics: ["Streams", "Lambda", "File IO", "Multithreading", "JDBC"] }
    ]
  },
  {
    id: "sql",
    name: "SQL",
    icon: "DB",
    description: "Structured Query Language for relational databases.",
    sections: [
      { title: "SQL Basics", topics: ["SELECT", "WHERE", "ORDER BY", "LIMIT", "DISTINCT"] },
      { title: "Filtering", topics: ["AND OR", "IN", "BETWEEN", "LIKE", "NULL Handling"] },
      { title: "Aggregation", topics: ["COUNT", "SUM", "AVG", "GROUP BY", "HAVING"] },
      { title: "Joins", topics: ["INNER JOIN", "LEFT JOIN", "RIGHT JOIN", "FULL JOIN", "SELF JOIN"] },
      { title: "Subqueries", topics: ["Scalar", "Correlated", "Exists", "CTE", "Derived Tables"] },
      { title: "Data Modification", topics: ["INSERT", "UPDATE", "DELETE", "MERGE", "TRUNCATE"] },
      { title: "Database Design", topics: ["Keys", "Normalization", "Indexes", "Constraints", "Views"] },
      { title: "Transactions", topics: ["ACID", "COMMIT", "ROLLBACK", "Isolation", "Locks"] }
    ]
  },
  {
    id: "r",
    name: "R",
    icon: "R",
    description: "R for data analysis and statistics.",
    sections: [
      { title: "R Basics", topics: ["R Setup", "Variables", "Vectors", "Data Types", "Operators"] },
      { title: "Control Flow", topics: ["If Else", "For", "While", "Functions", "Apply Family"] },
      { title: "Data Structures", topics: ["Vectors", "Matrices", "Arrays", "Lists", "Data Frames"] },
      { title: "Data Wrangling", topics: ["dplyr", "tidyr", "Filtering", "Grouping", "Joining"] },
      { title: "Visualization", topics: ["Base Plot", "ggplot2", "Bar Chart", "Scatter Plot", "Themes"] },
      { title: "Statistics", topics: ["Mean Median", "Hypothesis", "Regression", "ANOVA", "Distribution"] },
      { title: "Files", topics: ["CSV", "Excel", "RDS", "Data Import", "Data Export"] },
      { title: "Projects", topics: ["EDA", "Dashboard", "Reporting", "Modeling", "Automation"] }
    ]
  },
  {
    id: "html",
    name: "HTML",
    icon: "HT",
    description: "Build web page structure with semantic HTML.",
    sections: [
      { title: "HTML Intro", topics: ["Tags", "Elements", "Attributes", "Head Body", "Comments"] },
      { title: "Text and Links", topics: ["Headings", "Paragraph", "Anchor", "Lists", "Formatting"] },
      { title: "Media", topics: ["Image", "Audio", "Video", "Figure", "Iframe"] },
      { title: "Tables and Forms", topics: ["Table", "Form", "Input", "Validation", "Labels"] },
      { title: "Semantic HTML", topics: ["Header", "Nav", "Section", "Article", "Footer"] },
      { title: "Accessibility", topics: ["ARIA", "Alt Text", "Landmarks", "Keyboard", "Meta"] },
      { title: "SEO Basics", topics: ["Meta Tags", "Canonical", "Structured Data", "Open Graph", "Sitemap"] },
      { title: "Mini Projects", topics: ["Portfolio", "Landing Page", "Form Page", "Blog", "Product Page"] }
    ]
  },
  {
    id: "css",
    name: "CSS",
    icon: "CS",
    description: "Style websites with modern CSS techniques.",
    sections: [
      { title: "CSS Basics", topics: ["Selectors", "Properties", "Colors", "Units", "Cascade"] },
      { title: "Box Model", topics: ["Margin", "Border", "Padding", "Width Height", "Overflow"] },
      { title: "Layout", topics: ["Display", "Position", "Flexbox", "Grid", "Z-index"] },
      { title: "Typography", topics: ["Fonts", "Text Styling", "Line Height", "Spacing", "Web Fonts"] },
      { title: "Responsive", topics: ["Media Queries", "Fluid Layout", "Breakpoints", "Mobile First", "Container Queries"] },
      { title: "Effects", topics: ["Transitions", "Transforms", "Animations", "Shadows", "Filters"] },
      { title: "Advanced CSS", topics: ["Variables", "Calc", "Pseudo Elements", "Combinators", "Specificity"] },
      { title: "Projects", topics: ["Card UI", "Navbar", "Gallery", "Dashboard", "Landing Page"] }
    ]
  },
  {
    id: "c",
    name: "C",
    icon: "C",
    description: "Foundational systems programming with C language.",
    sections: [
      { title: "C Basics", topics: ["Syntax", "Variables", "Data Types", "Operators", "Input Output"] },
      { title: "Control Flow", topics: ["If Else", "Switch", "Loops", "Break Continue", "Goto"] },
      { title: "Functions", topics: ["Declaration", "Definition", "Arguments", "Recursion", "Storage Classes"] },
      { title: "Arrays and Strings", topics: ["1D Array", "2D Array", "String Handling", "Character Arrays", "String Functions"] },
      { title: "Pointers", topics: ["Pointer Basics", "Pointer Arithmetic", "Pointers and Arrays", "Double Pointer", "Function Pointers"] },
      { title: "Structures", topics: ["Struct", "Union", "Enum", "Typedef", "Bit Fields"] },
      { title: "Memory and Files", topics: ["Dynamic Memory", "malloc free", "File IO", "Binary Files", "Error Handling"] },
      { title: "DS in C", topics: ["Linked List", "Stack", "Queue", "Tree", "Sorting"] }
    ]
  },
  {
    id: "cpp",
    name: "C++",
    icon: "C+",
    description: "C++ programming from fundamentals to STL and OOP.",
    sections: [
      { title: "C++ Basics", topics: ["Syntax", "Variables", "Data Types", "Operators", "Input Output"] },
      { title: "Control and Functions", topics: ["If Else", "Loops", "Functions", "Overloading", "Recursion"] },
      { title: "OOP", topics: ["Class Object", "Constructor", "Inheritance", "Polymorphism", "Encapsulation"] },
      { title: "Advanced OOP", topics: ["Abstraction", "Virtual Function", "Templates", "Friend", "Operator Overloading"] },
      { title: "Memory", topics: ["Pointers", "References", "new delete", "Smart Pointers", "RAII"] },
      { title: "STL", topics: ["Vector", "Map", "Set", "Algorithms", "Iterators"] },
      { title: "Exception and Files", topics: ["Try Catch", "Custom Exception", "File Streams", "Namespaces", "Preprocessor"] },
      { title: "Competitive C++", topics: ["Complexity", "Sorting", "Binary Search", "Graph Intro", "DP Intro"] }
    ]
  },
  {
    id: "csharp",
    name: "C#",
    icon: "C#",
    description: "C# for .NET applications and OOP development.",
    sections: [
      { title: "C# Basics", topics: ["Syntax", "Variables", "Data Types", "Operators", "Console IO"] },
      { title: "Control Flow", topics: ["If Else", "Switch", "Loops", "Jump Statements", "Pattern Matching"] },
      { title: "Methods", topics: ["Methods", "Optional Params", "Named Args", "Ref Out", "Recursion"] },
      { title: "OOP", topics: ["Class", "Constructor", "Inheritance", "Interfaces", "Polymorphism"] },
      { title: "Collections", topics: ["List", "Dictionary", "HashSet", "LINQ", "Generics"] },
      { title: "Exception and Files", topics: ["Try Catch", "Custom Exceptions", "File IO", "Streams", "Serialization"] },
      { title: "Async", topics: ["Task", "Async Await", "Parallel", "Cancellation", "Threading Basics"] },
      { title: ".NET Projects", topics: ["Web API", "MVC", "Entity Framework", "Testing", "Deployment"] }
    ]
  },
  {
    id: "go",
    name: "Go",
    icon: "GO",
    description: "Go language for backend and concurrent systems.",
    sections: [
      { title: "Go Basics", topics: ["Setup", "Packages", "Variables", "Data Types", "Functions"] },
      { title: "Control Flow", topics: ["If", "Switch", "For", "Range", "Defer"] },
      { title: "Collections", topics: ["Arrays", "Slices", "Maps", "Struct", "Pointers"] },
      { title: "Interfaces", topics: ["Methods", "Interface", "Embedding", "Type Assertions", "Error Interface"] },
      { title: "Concurrency", topics: ["Goroutines", "Channels", "Select", "WaitGroup", "Context"] },
      { title: "Error Handling", topics: ["Errors", "Panic Recover", "Custom Errors", "Wrapping", "Logging"] },
      { title: "Go Modules", topics: ["go mod", "Dependencies", "Testing", "Benchmark", "Build"] },
      { title: "Backend with Go", topics: ["HTTP Server", "Routing", "JSON", "Database", "Microservices Intro"] }
    ]
  },
  {
    id: "kotlin",
    name: "Kotlin",
    icon: "KT",
    description: "Kotlin for Android and backend development.",
    sections: [
      { title: "Kotlin Basics", topics: ["Syntax", "Variables", "Data Types", "Null Safety", "Strings"] },
      { title: "Control Flow", topics: ["If", "When", "Loops", "Ranges", "Exceptions"] },
      { title: "Functions", topics: ["Named Args", "Default Args", "Higher Order", "Lambda", "Extensions"] },
      { title: "OOP", topics: ["Classes", "Data Class", "Inheritance", "Interfaces", "Visibility"] },
      { title: "Collections", topics: ["List", "Set", "Map", "Filter", "Map Reduce"] },
      { title: "Advanced Kotlin", topics: ["Sealed Class", "Generics", "Object", "Companion", "Delegation"] },
      { title: "Coroutines", topics: ["Suspend", "Jobs", "Dispatchers", "Flow", "Error Handling"] },
      { title: "Projects", topics: ["Android Basics", "Ktor API", "Testing", "Architecture", "Deployment"] }
    ]
  },
  {
    id: "swift",
    name: "Swift",
    icon: "SW",
    description: "Swift language for iOS and Apple ecosystem.",
    sections: [
      { title: "Swift Basics", topics: ["Syntax", "Variables", "Constants", "Data Types", "Optionals"] },
      { title: "Control Flow", topics: ["If", "Switch", "Loops", "Guard", "Error Handling"] },
      { title: "Functions", topics: ["Parameters", "Return", "Inout", "Closure", "Higher Order"] },
      { title: "OOP and Protocol", topics: ["Class", "Struct", "Enum", "Inheritance", "Protocol"] },
      { title: "Collections", topics: ["Array", "Dictionary", "Set", "Collection Methods", "Generics"] },
      { title: "Memory", topics: ["ARC", "Strong Weak", "Capture Lists", "Mutability", "Ownership"] },
      { title: "Concurrency", topics: ["async await", "Task", "Actor", "MainActor", "Error Propagation"] },
      { title: "iOS Path", topics: ["UIKit", "SwiftUI", "Navigation", "Networking", "Persistence"] }
    ]
  },
  {
    id: "dsa",
    name: "DSA",
    icon: "DS",
    description: "Data structures and algorithms roadmap.",
    sections: [
      { title: "Complexity", topics: ["Big O", "Time vs Space", "Best Worst", "Amortized", "Recurrence"] },
      { title: "Linear DS", topics: ["Array", "String", "Linked List", "Stack", "Queue"] },
      { title: "Searching and Sorting", topics: ["Binary Search", "Merge Sort", "Quick Sort", "Heap Sort", "Counting Sort"] },
      { title: "Trees", topics: ["Binary Tree", "BST", "AVL", "Heap", "Trie"] },
      { title: "Graphs", topics: ["Representation", "BFS", "DFS", "Topological Sort", "Shortest Path"] },
      { title: "Greedy and DP", topics: ["Greedy Strategy", "Knapsack", "LCS", "DP on Grids", "State Design"] },
      { title: "Advanced Topics", topics: ["Backtracking", "Segment Tree", "Disjoint Set", "Bit Manipulation", "Sliding Window"] },
      { title: "Interview Practice", topics: ["Patterns", "Mock Problems", "Optimization", "Edge Cases", "Complexity Analysis"] }
    ]
  },
  {
    id: "numpy",
    name: "NumPy",
    icon: "NP",
    description: "Numerical computing with NumPy arrays.",
    sections: [
      { title: "NumPy Basics", topics: ["ndarray", "Array Creation", "Shape", "dtype", "Indexing"] },
      { title: "Operations", topics: ["Broadcasting", "Vectorization", "Arithmetic", "Aggregation", "Axis"] },
      { title: "Array Manipulation", topics: ["Reshape", "Transpose", "Concatenate", "Split", "Flatten"] },
      { title: "Math and Stats", topics: ["Linear Algebra", "Random", "Statistics", "Percentiles", "Correlation"] },
      { title: "Masking", topics: ["Boolean Indexing", "Filtering", "Where", "NaN Handling", "Replace"] },
      { title: "Performance", topics: ["Memory Layout", "Views vs Copies", "Optimization", "Profiling", "Best Practices"] },
      { title: "NumPy with Pandas", topics: ["Conversion", "Series Interop", "Data Cleaning", "Feature Arrays", "Pipeline"] },
      { title: "Projects", topics: ["Signal Processing", "Image Arrays", "Simulation", "Scientific Data", "ML Prep"] }
    ]
  },
  {
    id: "pandas",
    name: "Pandas",
    icon: "PD",
    description: "Data analysis and manipulation using Pandas.",
    sections: [
      { title: "Pandas Intro", topics: ["Series", "DataFrame", "Read CSV", "Head Tail", "Data Types"] },
      { title: "Selection", topics: ["loc", "iloc", "Filtering", "Sorting", "Query"] },
      { title: "Data Cleaning", topics: ["Missing Values", "Duplicates", "Type Conversion", "String Ops", "DateTime"] },
      { title: "Aggregation", topics: ["GroupBy", "Pivot Table", "Apply", "Transform", "Window"] },
      { title: "Merge and Join", topics: ["Concat", "Merge", "Join", "MultiIndex", "Reshape"] },
      { title: "Visualization", topics: ["Plot", "Histogram", "Box Plot", "Seaborn Link", "Style"] },
      { title: "Time Series", topics: ["Resample", "Rolling", "Shift", "Lag", "Forecast Basics"] },
      { title: "Projects", topics: ["Sales Analysis", "Data Report", "KPI Dashboard", "ETL", "Feature Engineering"] }
    ]
  },
  {
    id: "rust",
    name: "Rust",
    icon: "RS",
    description: "Rust for safe and high-performance systems.",
    sections: [
      { title: "Rust Basics", topics: ["Setup", "Variables", "Data Types", "Functions", "Control Flow"] },
      { title: "Ownership", topics: ["Ownership Rules", "Borrowing", "References", "Slices", "Lifetimes"] },
      { title: "Struct and Enum", topics: ["Struct", "Methods", "Enum", "Pattern Matching", "Option Result"] },
      { title: "Collections", topics: ["Vector", "String", "HashMap", "Iterators", "Closures"] },
      { title: "Error Handling", topics: ["Result", "Panic", "Propagating Errors", "Custom Errors", "Anyhow"] },
      { title: "Traits and Generics", topics: ["Traits", "Generic Types", "Bounds", "Derive", "Trait Objects"] },
      { title: "Concurrency", topics: ["Threads", "Channels", "Mutex", "Arc", "Async Basics"] },
      { title: "Rust Projects", topics: ["CLI App", "Web API", "File Parser", "Testing", "Cargo Workspace"] }
    ]
  }
];

export const getSyllabusById = (id: string) => syllabusCatalog.find((item) => item.id === id);

export type TopicAnswer = {
  summary: string;
  example: string;
  syntax: string;
  tip: string;
};

type TopicCategory = "fundamentals" | "condition" | "loop" | "function" | "oop" | "collection" | "error" | "io" | "query";

const detectCategory = (topic: string): TopicCategory => {
  const value = topic.toLowerCase();

  if (/select|join|group|where|insert|update|delete|query|cte|transaction/.test(value)) return "query";
  if (/if|switch|condition|ternary|guard|when|pattern/.test(value)) return "condition";
  if (/for|while|loop|iterate|range/.test(value)) return "loop";
  if (/function|method|lambda|closure|recursion|args|parameter/.test(value)) return "function";
  if (/class|object|oop|inheritance|interface|abstraction|encapsulation|enum|struct|trait|protocol/.test(value)) return "oop";
  if (/array|list|set|map|dictionary|vector|collection|tuple|dataframe|series|ndarray/.test(value)) return "collection";
  if (/error|exception|try|catch|panic|throws/.test(value)) return "error";
  if (/file|input|output|io|stream|print|read/.test(value)) return "io";

  return "fundamentals";
};

const syntaxByLanguage: Record<string, Record<TopicCategory, string>> = {
  python: {
    fundamentals: "name = 'Aman'\nprint(name)",
    condition: "age = 18\nif age >= 18:\n    print('Adult')\nelse:\n    print('Minor')",
    loop: "for i in range(1, 4):\n    print(i)",
    function: "def add(a, b):\n    return a + b\nprint(add(2, 3))",
    oop: "class User:\n    def __init__(self, name):\n        self.name = name",
    collection: "nums = [1, 2, 3]\nprint(nums[0])",
    error: "try:\n    x = 10 / 0\nexcept ZeroDivisionError:\n    print('Cannot divide by zero')",
    io: "with open('demo.txt', 'w') as f:\n    f.write('Hello')",
    query: "import sqlite3\ncon = sqlite3.connect('db.sqlite3')"
  },
  javascript: {
    fundamentals: "const name = 'Aman';\nconsole.log(name);",
    condition: "const age = 18;\nif (age >= 18) {\n  console.log('Adult');\n}",
    loop: "for (let i = 1; i <= 3; i++) {\n  console.log(i);\n}",
    function: "function add(a, b) {\n  return a + b;\n}\nconsole.log(add(2, 3));",
    oop: "class User {\n  constructor(name) {\n    this.name = name;\n  }\n}",
    collection: "const nums = [1, 2, 3];\nconsole.log(nums[0]);",
    error: "try {\n  JSON.parse('{');\n} catch (err) {\n  console.error(err.message);\n}",
    io: "fetch('/api/data').then((res) => res.json());",
    query: "const sql = 'SELECT * FROM users WHERE id = ?';"
  },
  typescript: {
    fundamentals: "const name: string = 'Aman';\nconsole.log(name);",
    condition: "const score: number = 88;\nif (score >= 40) {\n  console.log('Pass');\n}",
    loop: "for (let i: number = 0; i < 3; i++) {\n  console.log(i);\n}",
    function: "function add(a: number, b: number): number {\n  return a + b;\n}",
    oop: "interface User {\n  name: string;\n}\nconst user: User = { name: 'Ria' };",
    collection: "const ids: number[] = [1, 2, 3];",
    error: "try {\n  throw new Error('Oops');\n} catch (e) {\n  console.error(e);\n}",
    io: "type ApiResponse = { id: number; name: string };",
    query: "type Row = { id: number; name: string };"
  },
  java: {
    fundamentals: "int age = 20;\nSystem.out.println(age);",
    condition: "if (age >= 18) {\n  System.out.println(\"Adult\");\n}",
    loop: "for (int i = 1; i <= 3; i++) {\n  System.out.println(i);\n}",
    function: "static int add(int a, int b) {\n  return a + b;\n}",
    oop: "class User {\n  String name;\n  User(String name) { this.name = name; }\n}",
    collection: "List<Integer> nums = Arrays.asList(1, 2, 3);",
    error: "try {\n  int x = 10 / 0;\n} catch (ArithmeticException e) {\n  System.out.println(e.getMessage());\n}",
    io: "BufferedReader br = new BufferedReader(new FileReader(\"a.txt\"));",
    query: "String sql = \"SELECT * FROM users WHERE id = ?\";"
  },
  sql: {
    fundamentals: "SELECT column_name FROM table_name;",
    condition: "SELECT * FROM students WHERE marks >= 40;",
    loop: "-- loops are handled in procedural SQL dialects",
    function: "SELECT UPPER(name) FROM users;",
    oop: "-- SQL is not object-oriented",
    collection: "SELECT ARRAY[1,2,3]; -- (PostgreSQL)",
    error: "BEGIN;\n-- statements\nROLLBACK;",
    io: "\copy users FROM 'users.csv' CSV HEADER;",
    query: "SELECT u.name, o.total\nFROM users u\nJOIN orders o ON o.user_id = u.id;"
  }
};

const resolveLanguageSyntax = (languageId: string, category: TopicCategory) => {
  const normalized = languageId.toLowerCase();
  const fromMap = syntaxByLanguage[normalized]?.[category] ?? syntaxByLanguage[normalized]?.fundamentals;
  if (fromMap) return fromMap;
  return "// Practice syntax for this topic in your selected language.";
};

export const getTopicAnswer = (
  languageId: string,
  languageName: string,
  moduleTitle: string,
  topic: string
): TopicAnswer => {
  const category = detectCategory(topic);
  const syntax = resolveLanguageSyntax(languageId, category);

  return {
    summary: `${topic} in ${languageName} belongs to '${moduleTitle}'. Start by understanding the core rule, then practice by changing values and testing edge cases.`,
    example: `Example idea: Create a small program around '${topic}' and print the result for 2 different inputs so behavior is clear.`,
    syntax,
    tip: `Interview tip: explain why '${topic}' is useful, one real-world use case, and one common mistake to avoid.`
  };
};
