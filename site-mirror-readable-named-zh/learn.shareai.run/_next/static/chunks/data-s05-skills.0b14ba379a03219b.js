/*
 * 这是原文件 `0b14ba379a03219b.js` 的可读重命名副本。
 * 类型：数据块（data chunk）。
 * 章节：s05 / Skills。
 * 用途：Agent loads external knowledge from SKILL.md files
 * 这类文件主要是页面内容数据，不是手写源码文件。
 */

(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  86464,
  (t) => {
    // 这里把课程章节的数据注册给前端查看器。
    // 里面通常包含章节元信息，以及页面要渲染的步骤内容。
    t.v({
      version: "s05",
      title: "Skills",
      description: "Agent loads external knowledge from SKILL.md files",
      steps: [
        {
          type: "user_message",
          content: "Set up a new Next.js project with TypeScript",
          annotation: "Task requires framework-specific knowledge",
        },
        {
          type: "system_event",
          content:
            "[SkillLoader] Scanning for SKILL.md files... Found: nextjs.SKILL.md",
          annotation:
            "SkillLoader finds a matching skill file before the loop runs",
        },
        {
          type: "system_event",
          content:
            "[Skill injected] nextjs.SKILL.md -> tool_result message appended",
          annotation:
            "Skill content is injected as a tool_result, not bloating the system prompt",
        },
        {
          type: "assistant_text",
          content:
            "I have knowledge about Next.js setup. Let me create the project structure.",
          annotation:
            "Model now has framework-specific knowledge from the skill file",
        },
        {
          type: "tool_call",
          content:
            "npx create-next-app@latest my-app --typescript --tailwind --eslint --app --src-dir",
          toolName: "bash",
          annotation: "Using skill-provided knowledge for correct flags",
        },
        {
          type: "tool_result",
          content: "Success! Created my-app at /workspace/my-app",
          toolName: "bash",
          annotation: "Project created with correct configuration",
        },
        {
          type: "assistant_text",
          content:
            "Next.js project created with TypeScript, Tailwind CSS, ESLint, App Router, and src/ directory.",
          annotation:
            "Skills inject via tool_result, not system prompt -- keeping context lean",
        },
      ],
    });
  },
]);
