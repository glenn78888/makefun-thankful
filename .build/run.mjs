// Local test helper: sets MAKEFUN_OUTPUT_DIR the way the grader does, then runs main.ts.
process.env.MAKEFUN_OUTPUT_DIR = process.argv[2] ?? ".build/out";
await import("../main.ts");
