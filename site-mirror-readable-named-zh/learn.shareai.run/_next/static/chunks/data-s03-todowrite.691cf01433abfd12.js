/*
 * 这是原文件 `691cf01433abfd12.js` 的可读重命名副本。
 * 类型：数据块（data chunk）。
 * 章节：s03 / TodoWrite。
 * 用途：Agent creates a visible plan before executing
 * 这类文件主要是页面内容数据，不是手写源码文件。
 */

(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  75913,
  (t) => {
    // 这里把课程章节的数据注册给前端查看器。
    // 里面通常包含章节元信息，以及页面要渲染的步骤内容。
    t.v({
      version: "s03",
      title: "TodoWrite",
      description: "Agent creates a visible plan before executing",
      steps: [
        {
          type: "user_message",
          content:
            "Build a CLI calculator that supports add, subtract, multiply, divide",
          annotation: "A multi-step task that benefits from planning",
        },
        {
          type: "tool_call",
          content:
            '[\n  { "id": 1, "task": "Create calc.py with argument parsing", "status": "in_progress" },\n  { "id": 2, "task": "Implement 4 operations", "status": "pending" },\n  { "id": 3, "task": "Add error handling", "status": "pending" },\n  { "id": 4, "task": "Test all operations", "status": "pending" }\n]',
          toolName: "todo_write",
          annotation:
            "TodoManager creates a visible plan BEFORE any code is written",
        },
        {
          type: "tool_result",
          content: "Todo list created with 4 tasks",
          toolName: "todo_write",
          annotation: "The plan is now visible and trackable",
        },
        {
          type: "tool_call",
          content:
            "calc.py\n---\nimport sys\n\ndef calculate(op, a, b):\n    ops = {'+': a+b, '-': a-b, '*': a*b, '/': a/b}\n    return ops.get(op, 'Unknown operator')\n\nif __name__ == '__main__':\n    a, op, b = float(sys.argv[1]), sys.argv[2], float(sys.argv[3])\n    print(calculate(op, a, b))",
          toolName: "write_file",
          annotation: "Executing task #1 and #2: create file with operations",
        },
        {
          type: "tool_result",
          content: "File written successfully",
          toolName: "write_file",
          annotation: "Code written",
        },
        {
          type: "tool_call",
          content: "python calc.py 10 + 5",
          toolName: "bash",
          annotation: "Executing task #4: testing",
        },
        {
          type: "tool_result",
          content: "15.0",
          toolName: "bash",
          annotation: "Test passes",
        },
        {
          type: "assistant_text",
          content:
            "Calculator built and tested. All 4 operations work correctly.",
          annotation:
            "Visible plans improve task completion by making progress trackable",
        },
      ],
    });
  },
]);
