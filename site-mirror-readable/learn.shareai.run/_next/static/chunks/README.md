# Readable Chunks

This directory is a prettified copy of the mirrored `chunks` folder.
The original minified files remain unchanged in `site-mirror/.../chunks`.

## Notes

- `data chunk`: mostly chapter payload data and step content.
- `runtime chunk`: React/Next/Turbopack code used by the local viewer.
- File names stay the same so you can diff them against the original files.

## Files

- `0763bcedcd9d4f4f.js`: turbopack/runtime chunk, 32.3 KB
- `0859f19f14dfa1a8.js`: turbopack/runtime chunk, 29.0 KB
- `0b14ba379a03219b.js`: data chunk, 2.0 KB, `s05` / `Skills` - Agent loads external knowledge from SKILL.md files
- `0bd6498bda341889.js`: turbopack/runtime chunk, 49.2 KB
- `1132c61bb2ee285c.css`: stylesheet, 151.5 KB
- `16fe7cf0e3c1e975.js`: turbopack/runtime chunk, 18.8 KB
- `21272190aee7c554.js`: data chunk, 2.2 KB, `s04` / `Subagents` - Agent spawns a subagent for isolated subtask execution
- `265e91113d02a774.js`: turbopack/runtime chunk, 347.5 KB
- `30a59245afaedf7d.js`: turbopack/runtime chunk, 17.0 KB
- `333930199e66e35b.js`: data chunk, 1.7 KB, `s02` / `Tools` - Agent with read, write, edit, and bash tools
- `3a4cab98ef47fe3f.js`: turbopack/runtime chunk, 197.2 KB
- `43406edad89c542d.js`: data chunk, 1.9 KB, `s01` / `The Agent Loop` - A minimal agent that uses only bash to accomplish tasks
- `48de5105693aa8cf.js`: turbopack/runtime chunk, 10.8 KB
- `4fdcf7dcc9a3986b.js`: turbopack/runtime chunk, 29.2 KB
- `5245b2b2b1313c67.js`: data chunk, 2.5 KB, `s08` / `Background Tasks` - Agent executes long-running tasks in background threads
- `6436f0d936707045.js`: data chunk, 2.4 KB, `s09` / `Agent Teams` - Persistent teammates communicate via JSONL inboxes
- `65ff6e0ff9666127.js`: data chunk, 2.0 KB, `s10` / `Team Protocols` - Request-response protocols for shutdown and plan approval
- `691cf01433abfd12.js`: data chunk, 2.4 KB, `s03` / `TodoWrite` - Agent creates a visible plan before executing
- `6943b6a282301a29.js`: turbopack/runtime chunk, 60.8 KB
- `7929848b102609e2.js`: turbopack/runtime chunk, 22.3 KB
- `7de9141b1af425c3.js`: turbopack/runtime chunk, 435.4 KB
- `80390f65220cbd42.js`: turbopack/runtime chunk, 23.5 KB
- `80acb8e3c5699fcb.js`: data chunk, 90.6 KB, `s01` / `Why Bash Alone Is Enough` - Bash can read files, write files, run arbitrary programs, pipe data between processes, and manage the filesystem. Any additional tool (read_file, write_file, etc.) would be a strict subset of what bash already provides. Adding more tools doesn't unlock new capabilities -- it just adds surface area for confusion. The model has to learn fewer tool schemas, and the implementation stays under 100 lines. This is the minimal viable agent: one tool, one loop.
- `81fddda247f10c0b.js`: data chunk, 3.2 KB, `s12` / `Worktree + Task Isolation` - Use a shared task board with optional worktree lanes for clean parallel execution
- `82abf2d65f5428ae.js`: turbopack/runtime chunk, 48.1 KB
- `849135f92d50d47a.js`: data chunk, 2.3 KB, `s06` / `Compact` - Agent compresses context when tokens exceed threshold
- `93aaef4060a6fb39.js`: data chunk, 2.5 KB, `s11` / `Autonomous Agents` - Teammates self-govern with idle cycles and auto-claiming
- `a466ee804d77ac70.js`: turbopack/runtime chunk, 13.3 KB
- `a6dad97d9634a72d.js`: chunk, 203.6 KB
- `b83cc68866ce3b57.js`: turbopack/runtime chunk, 12.9 KB
- `bbb0d0a417ec68cb.js`: turbopack/runtime chunk, 35.9 KB
- `c7e62f0a6a905c0f.js`: data chunk, 403.7 KB, `s07` / `Permission Is a Gate Before Execution` - The model should not call tools directly as if intent were already trusted execution. Normalize the requested action first, then run it through a shared policy gate that returns allow, deny, or ask. This keeps safety rules consistent across every tool.
- `c8087e2ca7e81046.js`: turbopack/runtime chunk, 101.3 KB
- `d1e380e53588e373.js`: turbopack/runtime chunk, 218.6 KB
- `d34d6fc94ca39b6a.js`: data chunk, 2.4 KB, `s07` / `Tasks` - Agent uses persistent file-based tasks with dependencies
- `eb4f9cf9e8e1eeed.js`: turbopack/runtime chunk, 197.2 KB
- `ebdd4a05bae8c7c8.js`: turbopack/runtime chunk, 894.2 KB
- `f6ad38f350e71591.js`: turbopack/runtime chunk, 930.7 KB
- `fd5b7d8b38581d08.js`: turbopack/runtime chunk, 212.3 KB
- `ff1a16fafef87110.js`: turbopack/runtime chunk, 0.4 KB
- `turbopack-2db482a496885df6.js`: turbopack/runtime chunk, 17.9 KB
