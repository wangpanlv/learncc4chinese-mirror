/*
 * Readable renamed copy of `c7e62f0a6a905c0f.js`.
 * Type: data chunk.
 * Chapter: s07 / Permission Is a Gate Before Execution.
 * Purpose: The model should not call tools directly as if intent were already trusted execution. Normalize the requested action first, then run it through a shared policy gate that returns allow, deny, or ask. This keeps safety rules consistent across every tool.
 * Safe to read as content data; this file is not handwritten source code.
 */

(globalThis.TURBOPACK || (globalThis.TURBOPACK = [])).push([
  "object" == typeof document ? document.currentScript : void 0,
  3167,
  (e) => {
    "use strict";
    var t = e.i(18050),
      o = e.i(22016),
      a = e.i(86401),
      s = e.i(46932),
      n = e.i(33499),
      i = e.i(15288);
    function r({ diff: e }) {
      let o = (0, n.useTranslations)("version"),
        a = (0, n.useTranslations)("diff");
      return e &&
        (e.newClasses.length > 0 ||
          e.newTools.length > 0 ||
          e.newFunctions.length > 0 ||
          0 !== e.locDelta)
        ? (0, t.jsxs)("div", {
            className: "space-y-4",
            children: [
              (0, t.jsx)("h2", {
                className: "text-xl font-semibold",
                children: o("whats_new"),
              }),
              (0, t.jsxs)("div", {
                className: "grid gap-4 sm:grid-cols-2",
                children: [
                  e.newClasses.length > 0 &&
                    (0, t.jsx)(s.motion.div, {
                      initial: { opacity: 0, y: 12 },
                      animate: { opacity: 1, y: 0 },
                      transition: { delay: 0.1 },
                      children: (0, t.jsxs)(i.Card, {
                        className: "h-full",
                        children: [
                          (0, t.jsx)("h3", {
                            className:
                              "mb-2 text-sm font-medium text-zinc-500 dark:text-zinc-400",
                            children: a("new_classes"),
                          }),
                          (0, t.jsx)("div", {
                            className: "space-y-1.5",
                            children: e.newClasses.map((e) =>
                              (0, t.jsx)(
                                "div",
                                {
                                  className:
                                    "rounded-md bg-emerald-50 px-3 py-1.5 font-mono text-sm font-medium text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-300",
                                  children: e,
                                },
                                e,
                              ),
                            ),
                          }),
                        ],
                      }),
                    }),
                  e.newTools.length > 0 &&
                    (0, t.jsx)(s.motion.div, {
                      initial: { opacity: 0, y: 12 },
                      animate: { opacity: 1, y: 0 },
                      transition: { delay: 0.15 },
                      children: (0, t.jsxs)(i.Card, {
                        className: "h-full",
                        children: [
                          (0, t.jsx)("h3", {
                            className:
                              "mb-2 text-sm font-medium text-zinc-500 dark:text-zinc-400",
                            children: a("new_tools"),
                          }),
                          (0, t.jsx)("div", {
                            className: "flex flex-wrap gap-1.5",
                            children: e.newTools.map((e) =>
                              (0, t.jsx)(
                                "span",
                                {
                                  className:
                                    "rounded-full bg-blue-50 px-3 py-1 font-mono text-xs font-medium text-blue-700 dark:bg-blue-900/20 dark:text-blue-300",
                                  children: e,
                                },
                                e,
                              ),
                            ),
                          }),
                        ],
                      }),
                    }),
                  e.newFunctions.length > 0 &&
                    (0, t.jsx)(s.motion.div, {
                      initial: { opacity: 0, y: 12 },
                      animate: { opacity: 1, y: 0 },
                      transition: { delay: 0.2 },
                      children: (0, t.jsxs)(i.Card, {
                        className: "h-full",
                        children: [
                          (0, t.jsx)("h3", {
                            className:
                              "mb-2 text-sm font-medium text-zinc-500 dark:text-zinc-400",
                            children: a("new_functions"),
                          }),
                          (0, t.jsx)("ul", {
                            className:
                              "space-y-1 text-sm text-zinc-700 dark:text-zinc-300",
                            children: e.newFunctions.map((e) =>
                              (0, t.jsxs)(
                                "li",
                                {
                                  className: "font-mono",
                                  children: [
                                    (0, t.jsxs)("span", {
                                      className:
                                        "text-zinc-400 dark:text-zinc-500",
                                      children: ["def", " "],
                                    }),
                                    e,
                                    "()",
                                  ],
                                },
                                e,
                              ),
                            ),
                          }),
                        ],
                      }),
                    }),
                  0 !== e.locDelta &&
                    (0, t.jsx)(s.motion.div, {
                      initial: { opacity: 0, y: 12 },
                      animate: { opacity: 1, y: 0 },
                      transition: { delay: 0.25 },
                      children: (0, t.jsx)(i.Card, {
                        className: "flex h-full items-center",
                        children: (0, t.jsxs)("div", {
                          children: [
                            (0, t.jsx)("h3", {
                              className:
                                "mb-1 text-sm font-medium text-zinc-500 dark:text-zinc-400",
                              children: a("loc_delta"),
                            }),
                            (0, t.jsxs)("p", {
                              className:
                                "text-2xl font-bold text-emerald-600 dark:text-emerald-400",
                              children: ["+", e.locDelta, " lines"],
                            }),
                          ],
                        }),
                      }),
                    }),
                ],
              }),
            ],
          })
        : null;
    }
    var l = e.i(71645),
      c = e.i(88653),
      d = e.i(75254);
    let m = (0, d.default)("chevron-down", [
      ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }],
    ]);
    var u = e.i(75157);
    let p = new Set([
        "s07",
        "s08",
        "s09",
        "s10",
        "s11",
        "s12",
        "s13",
        "s14",
        "s15",
        "s16",
        "s17",
        "s18",
        "s19",
      ]),
      h = new Set(p),
      b = new Set(p);
    var y = e.i(74508),
      k = e.i(8725),
      g = e.i(83374),
      x = e.i(55113),
      f = e.i(2491),
      v = e.i(25009),
      w = e.i(81561),
      _ = e.i(36076),
      N = e.i(58580),
      T = e.i(42511),
      j = e.i(49179),
      R = e.i(46183);
    let z = {
        s01: y.default,
        s02: k.default,
        s03: g.default,
        s04: x.default,
        s05: f.default,
        s06: v.default,
        s07: w.default,
        s08: _.default,
        s09: N.default,
        s10: T.default,
        s11: j.default,
        s12: R.default,
      },
      C = {
        s07: {
          version: "s07",
          decisions: [
            {
              id: "permission-before-execution",
              title: "Permission Is a Gate Before Execution",
              description:
                "The model should not call tools directly as if intent were already trusted execution. Normalize the requested action first, then run it through a shared policy gate that returns allow, deny, or ask. This keeps safety rules consistent across every tool.",
              alternatives:
                "Tool-local safety checks are simpler at first, but they scatter policy into every handler and make behavior inconsistent. A single permission plane adds one more layer, but it is the only place where global execution policy can stay coherent.",
              zh: {
                title: "权限必须是执行前闸门",
                description:
                  "模型不应该把 tool call 直接当成可信执行。先把请求规范化成统一意图，再送进共享权限层，返回 allow / deny / ask。这样所有工具都遵循同一套安全语义。",
                alternatives:
                  "把安全判断散落到每个工具里实现起来更快，但策略会碎片化。独立权限层虽然多一层，却能让全局执行规则保持一致。",
              },
              ja: {
                title: "権限は実行前のゲートでなければならない",
                description:
                  "model は tool call をそのまま信頼済みの実行として扱ってはいけません。まず要求を統一された intent に正規化し、共有 permission layer に通して allow / deny / ask を返します。これで全 tool が同じ安全意味論に従います。",
                alternatives:
                  "安全判定を各 tool に分散すると最初は速く作れますが、policy がばらけます。独立した permission layer は一段増えますが、全体の実行方針を一貫して保てます。",
              },
            },
            {
              id: "structured-permission-result",
              title: "Permission Results Must Be Structured and Visible",
              description:
                "A deny or ask outcome is not an implementation detail. The agent must append that result back into the loop so the model can re-plan from it. Otherwise the system silently blocks execution and the model loses the reason why.",
              alternatives:
                "Throwing an exception or returning a plain string is easy, but it hides the decision semantics. A structured permission result makes the next model step explainable and recoverable.",
              zh: {
                title: "权限结果必须结构化且可见",
                description:
                  "deny 或 ask 不是内部细节。它们必须回写到主循环，让模型知道为什么没执行、接下来该怎么重规划。否则系统只是静默阻止执行，模型却看不到原因。",
                alternatives:
                  "直接抛异常或回一段普通字符串最省事，但会把决策语义藏起来。结构化权限结果能让后续一步更可解释、更可恢复。",
              },
              ja: {
                title: "権限結果は構造化され、見える形で戻るべきだ",
                description:
                  "deny や ask は内部実装の細部ではありません。main loop へ書き戻し、model が「なぜ実行されなかったか」「次にどう再計画するか」を見えるようにする必要があります。そうしないと system は黙って止め、model だけが理由を失います。",
                alternatives:
                  "例外や単なる文字列で返す方が楽ですが、判断の意味が隠れます。構造化された permission result の方が、次の一手を説明可能で回復可能にします。",
              },
            },
          ],
        },
        s08: {
          version: "s08",
          decisions: [
            {
              id: "hooks-observe-lifecycle",
              title: "Hooks Extend Lifecycle, Not Core State Progression",
              description:
                "Hooks should attach around stable lifecycle boundaries such as pre_tool, post_tool, and on_error. The core loop still owns messages, tool execution, and stop conditions. That separation keeps the system teachable and prevents hidden control flow.",
              alternatives:
                "Letting hooks mutate core loop control directly feels flexible, but it makes execution order harder to reason about. Stable lifecycle boundaries keep extension power without dissolving the mainline.",
              zh: {
                title: "Hook 扩展生命周期，不接管主状态推进",
                description:
                  "Hook 应该挂在 pre_tool、post_tool、on_error 这类稳定边界上。messages、工具执行和停止条件仍由主循环掌控。这样系统心智才清晰，不会出现隐藏控制流。",
                alternatives:
                  "让 Hook 直接改主循环状态看似灵活，但执行顺序会越来越难推理。稳定生命周期边界能保留扩展力，又不破坏主线。",
              },
              ja: {
                title: "Hook はライフサイクルを拡張し、主状態の進行は奪わない",
                description:
                  "Hook は pre_tool、post_tool、on_error のような安定境界に付けるべきです。messages、tool 実行、停止条件は main loop が持ち続けます。これで system の心智が崩れず、隠れた制御フローも生まれません。",
                alternatives:
                  "Hook が main loop 制御を直接書き換えると柔軟そうに見えますが、実行順はどんどん読みにくくなります。安定した lifecycle 境界が、拡張力と主線の明瞭さを両立させます。",
              },
            },
            {
              id: "normalized-hook-event-shape",
              title: "Hooks Need a Normalized Event Shape",
              description:
                "Each hook should receive the same event envelope: tool name, input, result, error, timing, and session identifiers. This lets audit, tracing, metrics, and policy hooks share one mental model instead of inventing custom payloads.",
              alternatives:
                "Passing ad hoc strings to each hook is fast, but every new hook then needs custom parsing and drifts from the rest of the system. A normalized event contract costs a little upfront and pays for itself quickly.",
              zh: {
                title: "Hook 必须共享统一事件结构",
                description:
                  "每个 Hook 都应该收到同样的事件封包，例如 tool name、input、result、error、耗时、session id。这样审计、追踪、指标和策略 Hook 才共享同一心智模型。",
                alternatives:
                  "给每个 Hook 传临时拼接的字符串最省事，但新 Hook 都得自己解析，系统会越来越散。统一事件结构前期多一点设计，后面会省很多心智成本。",
              },
              ja: {
                title: "Hook は正規化されたイベント形を共有する必要がある",
                description:
                  "各 Hook は tool name、input、result、error、所要時間、session id のような同じ event envelope を受け取るべきです。これで audit、trace、metrics、policy hook が同じ心智モデルを共有できます。",
                alternatives:
                  "その場しのぎの文字列を各 Hook に渡すのは楽ですが、新しい Hook のたびに独自解析が必要になり、system は散らかります。統一イベント契約は最初に少し設計が必要でも、すぐ元が取れます。",
              },
            },
          ],
        },
        s09: {
          version: "s09",
          decisions: [
            {
              id: "memory-keeps-only-durable-facts",
              title: "Memory Stores Durable Facts, Not Full History",
              description:
                "Long-term memory should hold cross-session facts such as user preferences, durable project constraints, and other information that cannot be cheaply re-derived. That keeps memory small, legible, and useful.",
              alternatives:
                "Saving every conversation turn feels safe, but it turns memory into an unbounded log and makes retrieval noisy. Selective durable memory is harder to teach at first, but it is the right system boundary.",
              zh: {
                title: "Memory 只保存长期有效事实",
                description:
                  "长期记忆应该保存跨会话事实，例如用户偏好、稳定项目约束、无法轻易重新推导的信息。这样 memory 才会小而清晰，真正有用。",
                alternatives:
                  "把整段历史全存进去看起来更稳，但长期会变成无边界日志，检索也会很脏。选择性保存长期事实更符合正确边界。",
              },
              ja: {
                title: "Memory は長く有効な事実だけを保存する",
                description:
                  "long-term memory には、ユーザー設定、安定した project 制約、簡単には再導出できない情報のような、会話をまたいで有効な事実だけを置くべきです。そうすると memory は小さく、読みやすく、役に立つ状態を保てます。",
                alternatives:
                  "会話履歴を全部保存すると安全そうですが、やがて無制限ログになり、検索も濁ります。長期事実だけを選んで残す方が正しい境界です。",
              },
            },
            {
              id: "memory-read-write-phases",
              title: "Memory Needs Clear Read and Write Phases",
              description:
                "Load relevant memory before prompt assembly, then extract and persist new durable facts after the work turn completes. This keeps memory flow visible and prevents the loop from mutating long-term state at arbitrary moments.",
              alternatives:
                "Writing memory opportunistically at random tool boundaries is possible, but it makes memory updates hard to explain. Clear read and write phases keep the lifecycle teachable.",
              zh: {
                title: "Memory 需要明确读写阶段",
                description:
                  "在 prompt 装配前读取相关 memory，在任务轮次结束后提炼并写回新的长期事实。这样读写边界清楚，也避免主循环在任意时刻偷偷修改长期状态。",
                alternatives:
                  "在随机工具边界随手写 memory 虽然也能跑，但很难解释系统到底何时更新长期知识。清晰阶段更适合教学和实现。",
              },
              ja: {
                title: "Memory には明確な読取段階と書込段階が必要だ",
                description:
                  "prompt 組み立て前に関連 memory を読み込み、作業ターンの後で新しい durable fact を抽出して書き戻します。こうすると読書き境界が見え、main loop が任意の瞬間に長期状態をこっそり変えることも防げます。",
                alternatives:
                  "適当な tool 境界で memory を書くこともできますが、いつ長期知識が更新されたのか説明しにくくなります。明確な read/write phase の方が、学習にも実装にも向いています。",
              },
            },
          ],
        },
        s10: {
          version: "s10",
          decisions: [
            {
              id: "prompt-is-a-pipeline",
              title: "The System Prompt Should Be Built as a Pipeline",
              description:
                "Role policy, workspace state, tool catalog, memory, and task focus should be assembled as explicit prompt sections in a visible order. This makes model input auditable and keeps the control plane understandable.",
              alternatives:
                "A single giant string looks simpler in code, but no one can explain which part came from where or why its order matters. A pipeline adds structure where the system actually needs it.",
              zh: {
                title: "系统提示词应被实现成装配流水线",
                description:
                  "角色策略、工作区状态、工具目录、memory、任务焦点都应该作为显式片段按顺序装配。这样模型输入才可审计，控制平面也才讲得清楚。",
                alternatives:
                  "一整段大字符串在代码里看起来更省事，但没人能说清每部分从哪来、顺序为什么这样。Prompt pipeline 才符合真实系统结构。",
              },
              ja: {
                title: "System prompt は組み立てパイプラインとして作るべきだ",
                description:
                  "role policy、workspace state、tool catalog、memory、task focus は、見える順序を持つ prompt section として明示的に組み立てるべきです。これで model input が監査可能になり、control plane も説明しやすくなります。",
                alternatives:
                  "巨大な 1 本の文字列にすると実装は簡単に見えますが、どこから来た指示なのか、なぜその順番なのかを誰も説明できません。pipeline の方が実際の構造に合っています。",
              },
            },
            {
              id: "stable-policy-separated-from-runtime-state",
              title: "Stable Policy Must Stay Separate from Runtime State",
              description:
                "Instruction hierarchy becomes clearer when stable rules live separately from volatile runtime data. That separation reduces accidental prompt drift and makes each prompt section easier to test.",
              alternatives:
                "Mixing durable policy with per-turn runtime details works for tiny demos, but it breaks down quickly once memory, tasks, and recovery hints all need to join the input.",
              zh: {
                title: "稳定策略与运行时状态必须分开",
                description:
                  "当稳定规则和每轮运行时数据分离后，指令层级会清晰很多，也更不容易出现提示词结构漂移。每一段输入都更容易单独测试。",
                alternatives:
                  "小 demo 里把所有东西揉在一起还能跑，但一旦 memory、任务状态、恢复提示都要加入输入，混写方式很快就失控。",
              },
              ja: {
                title: "安定した policy と runtime state は分けて保つべきだ",
                description:
                  "変わりにくい規則と毎ターン変わる runtime data を分けると、指示の階層がずっと明確になります。prompt drift も起きにくくなり、各 section を個別にテストしやすくなります。",
                alternatives:
                  "小さな demo では全部混ぜても動きますが、memory、task state、recovery hint まで入れ始めるとすぐ破綻します。分離が必要です。",
              },
            },
          ],
        },
        s11: {
          version: "s11",
          decisions: [
            {
              id: "explicit-continuation-reasons",
              title: "Recovery Needs Explicit Continuation Reasons",
              description:
                "After a failure, the agent should record whether it is retrying, degrading, requesting confirmation, or stopping. That reason becomes part of the visible state and lets the next model step act intentionally.",
              alternatives:
                "A blind retry loop is easy to implement, but neither the user nor the model can explain what branch the system is on. Explicit continuation reasons make recovery legible.",
              zh: {
                title: "恢复分支必须显式写出继续原因",
                description:
                  "失败后，系统应该明确记录当前是在 retry、fallback、请求确认还是停止。这个原因本身也是可见状态，让下一步模型推理更有依据。",
                alternatives:
                  "盲重试最容易写，但用户和模型都不知道系统现在处在哪条恢复分支。显式 continuation reason 才能让恢复过程可解释。",
              },
              ja: {
                title: "回復分岐は継続理由を明示して残すべきだ",
                description:
                  "失敗後、system は retry・fallback・確認要求・停止のどれにいるのかを明示して記録すべきです。この理由自体が visible state になり、次の model step の判断材料になります。",
                alternatives:
                  "盲目的な retry loop は実装しやすいですが、user も model も今どの回復分岐にいるのか説明できません。explicit continuation reason が回復を読めるものにします。",
              },
            },
            {
              id: "bounded-retry-branches",
              title: "Retry Paths Must Be Bounded",
              description:
                "Recovery branches need caps, stop conditions, and alternative strategies. Otherwise the system only hides failure behind repetition instead of turning it into progress.",
              alternatives:
                "Infinite retries can appear robust in early demos, but they produce loops with no insight. Bounded branches force the design to define when the system should pivot or stop.",
              zh: {
                title: "重试分支必须有上限和转向条件",
                description:
                  "恢复分支必须有次数上限、停止条件和降级路径。否则系统只是把失败藏进重复执行，并没有真正把失败转成进展。",
                alternatives:
                  "无限重试在早期 demo 里看起来像“更稳”，但其实只是在制造无洞察的循环。明确边界能逼迫系统定义何时转向或停止。",
              },
              ja: {
                title: "Retry 分岐には上限と転向条件が必要だ",
                description:
                  "回復分岐には試行回数の上限、停止条件、別戦略への切替経路が必要です。そうしないと system は失敗を繰り返しの中へ隠すだけで、進展に変えられません。",
                alternatives:
                  "無限 retry は初期 demo では頑丈に見えますが、実際は洞察のないループを作るだけです。境界を定めることで、いつ pivot し、いつ止まるかを設計できます。",
              },
            },
          ],
        },
        s12: {
          version: "s12",
          decisions: [
            {
              id: "task-records-are-durable-work-nodes",
              title: "Task Records Should Describe Durable Work Nodes",
              description:
                "A task record should represent work that can survive across turns, not a temporary note for one model call. That means keeping explicit identifiers, states, and dependency edges on disk or in another durable store.",
              alternatives:
                "Session-local todo text is cheaper to explain at first, but it cannot coordinate larger work once the loop moves on. Durable records add structure where the runtime actually needs it.",
              zh: {
                title: "任务记录必须是可持久的工作节点",
                description:
                  "Task record 应该表示一项能跨轮次继续推进的工作，而不是某一轮模型调用里的临时备注。这要求它拥有明确 id、status 和依赖边，并被持久化保存。",
                alternatives:
                  "会话级 todo 文本一开始更容易讲，但主循环一旦继续往前，它就无法协调更大的工作。Durable record 才是正确的系统边界。",
              },
              ja: {
                title: "Task record は持続する作業ノードを表すべきだ",
                description:
                  "task record は、複数ターンにまたがって進む work を表すべきで、1 回の model call のメモではありません。そのために明示的な id、status、dependency edge を持ち、永続化される必要があります。",
                alternatives:
                  "session 内 todo text は最初は説明しやすいですが、loop が先へ進むと大きな仕事を調整できません。durable record の方が正しい境界です。",
              },
            },
            {
              id: "unlock-logic-belongs-to-the-board",
              title: "Dependency Unlock Logic Belongs to the Task Board",
              description:
                "Completing one task should update the board, check dependency satisfaction, and unlock the next nodes. That logic belongs to the task system, not to whatever worker happened to finish the task.",
              alternatives:
                "Letting each worker manually decide what becomes available next is flexible, but it scatters dependency semantics across the codebase. Central board logic keeps the graph teachable.",
              zh: {
                title: "依赖解锁逻辑必须属于任务板",
                description:
                  "完成一个任务以后，应该由任务板统一更新状态、检查依赖是否满足，并解锁后续节点。这段逻辑属于 task system，而不该散落到各个执行者手里。",
                alternatives:
                  "让每个执行者自己判断后续任务是否解锁看似灵活，但依赖语义会散落到整个代码库。集中在任务板里才讲得清楚。",
              },
              ja: {
                title: "依存の解放ロジックは task board が持つべきだ",
                description:
                  "1 つの task が完了したら、board が状態更新、依存充足の確認、次ノードの解放をまとめて行うべきです。このロジックは task system に属し、たまたま作業した worker に散らしてはいけません。",
                alternatives:
                  "各 worker が次に何を解放するかを個別判断すると柔軟そうですが、dependency semantics がコード全体へ散ります。board に集中させる方が教えやすく、壊れにくいです。",
              },
            },
          ],
        },
        s13: {
          version: "s13",
          decisions: [
            {
              id: "runtime-records-separate-goal-from-execution",
              title:
                "Runtime Records Should Separate Goal from One Execution Attempt",
              description:
                "Background execution needs a record that describes the current run itself: status, timestamps, preview, and output location. That keeps the durable task goal separate from one live execution slot.",
              alternatives:
                "Reusing the same task record for both goal state and execution state saves one structure, but it blurs what is planned versus what is actively running right now.",
              zh: {
                title: "运行记录必须把目标和单次执行分开",
                description:
                  "后台执行需要一份专门描述这次运行本身的记录，例如 status、时间戳、preview、output 位置。这样 durable task goal 和 live execution slot 才不会混在一起。",
                alternatives:
                  "把 goal state 和 execution state 强行塞进同一条 task record 虽然省结构，但会模糊“计划中的工作”和“当前正在跑的这一趟执行”之间的边界。",
              },
              ja: {
                title: "Runtime record は goal と単発実行を分けて持つべきだ",
                description:
                  "background execution には、その実行自身を表す record が必要です。status、timestamp、preview、output location を持たせることで、durable task goal と live execution slot が混ざらなくなります。",
                alternatives:
                  "goal state と execution state を 1 つの task record へ押し込むと構造は減りますが、「計画された仕事」と「今走っている 1 回の実行」の境界が曖昧になります。",
              },
            },
            {
              id: "notifications-carry-preview-not-full-output",
              title: "Notifications Should Carry a Preview, Not the Full Log",
              description:
                "Large command output should be written to durable storage, while the notification only carries a compact preview. That preserves the return path into the main loop without flooding the active context window.",
              alternatives:
                "Injecting the full background log back into prompt space looks convenient, but it burns context and hides the difference between alerting the loop and storing the artifact.",
              zh: {
                title: "通知只带摘要，不直接带全文日志",
                description:
                  "大输出应该写入持久存储，notification 只带一段 compact preview。这样既保住回到主循环的 return path，又不会把活跃上下文塞满。",
                alternatives:
                  "把整份后台日志直接塞回 prompt 看起来省事，但会快速吃掉上下文，还会模糊“提醒主循环”和“保存原始产物”这两层职责。",
              },
              ja: {
                title: "通知は全文ログではなく preview だけを運ぶべきだ",
                description:
                  "大きな出力は durable storage に書き、notification には compact preview だけを載せるべきです。これで main loop へ戻る経路を保ちつつ、活性 context を膨らませずに済みます。",
                alternatives:
                  "background log 全文を prompt へ戻すのは手軽ですが、context を急速に消費し、「loop への通知」と「artifact の保存」という 2 つの責務も混ざります。",
              },
            },
          ],
        },
        s14: {
          version: "s14",
          decisions: [
            {
              id: "cron-only-triggers-runtime-work",
              title: "Cron Should Trigger Runtime Work, Not Own Execution",
              description:
                "The scheduler's job is to decide when a rule matches. Once it does, it should create runtime work and hand execution off to the runtime layer. This preserves a clean boundary between time and work.",
              alternatives:
                "Letting cron directly execute task logic is tempting for small systems, but it mixes rule-matching with execution state and makes both harder to teach and debug.",
              zh: {
                title: "Cron 只负责触发，不直接承担执行",
                description:
                  "调度器的职责是判断时间规则何时命中。命中后应创建 runtime work，再把执行交给运行时层。这样“时间”和“工作”两类职责边界才干净。",
                alternatives:
                  "小系统里让 cron 直接执行业务逻辑很诱人，但会把规则匹配和执行状态搅在一起，教学和调试都会变难。",
              },
              ja: {
                title: "Cron は発火だけを担当し、実行を抱え込まない",
                description:
                  "scheduler の役割は時間規則がいつ一致するかを判断することです。一致したら runtime work を生成し、実行は runtime layer へ渡すべきです。これで「時間」と「仕事」の境界がきれいに保てます。",
                alternatives:
                  "小さな system では cron がそのまま仕事を実行したくなりますが、rule matching と execution state が混ざり、学習にもデバッグにも不利です。",
              },
            },
            {
              id: "schedule-records-separate-from-runtime-records",
              title: "Schedule Records Must Stay Separate from Runtime Records",
              description:
                "A schedule says what should trigger and when. A runtime record says what is currently running, queued, retried, or completed. Keeping them separate makes both time semantics and execution semantics clearer.",
              alternatives:
                "A single merged record reduces file count, but it blurs whether the system is reasoning about recurring policy or one concrete execution instance.",
              zh: {
                title: "调度记录与运行时记录必须分离",
                description:
                  "schedule 记录的是“何时触发什么”，runtime record 记录的是“当前运行、排队、重试或完成到哪一步”。分开后，时间语义和执行语义都更清楚。",
                alternatives:
                  "把两者合成一条记录看似省事，但会混淆系统此刻究竟在描述长期规则，还是某次具体执行实例。",
              },
              ja: {
                title: "Schedule record と runtime record は分離すべきだ",
                description:
                  "schedule は「いつ何を起動するか」を記録し、runtime record は「今どの実行が走り、待ち、再試行し、完了したか」を記録します。分けることで時間意味論と実行意味論の両方が明確になります。",
                alternatives:
                  "両者を 1 レコードにまとめると楽そうですが、system が長期ルールを語っているのか、単発の実行インスタンスを語っているのかが分からなくなります。",
              },
            },
          ],
        },
        s15: {
          version: "s15",
          decisions: [
            {
              id: "teammates-need-persistent-identity",
              title:
                "Teammates Need Persistent Identity, Not One-Shot Delegation",
              description:
                "A teammate should keep a name, role, inbox, and status across multiple rounds of work. That persistence is what lets the platform assign responsibility instead of recreating a fresh subagent every time.",
              alternatives:
                "Disposable delegated workers are easier to implement, but they cannot carry stable responsibility or mailbox-based coordination over time.",
              zh: {
                title: "队友必须拥有长期身份，而不是一次性委派",
                description:
                  "Teammate 应该在多轮工作之间保留名字、角色、inbox 和状态。只有这样，平台才能分配长期责任，而不是每次都重新创建一个临时 subagent。",
                alternatives:
                  "一次性委派更容易实现，但它承载不了长期职责，也无法自然地进入 mailbox-based 协作。",
              },
              ja: {
                title: "チームメイトには使い捨てではない継続的な身元が必要だ",
                description:
                  "teammate は複数ラウンドにわたり、名前、役割、inbox、状態を保つべきです。そうして初めて platform は長期責任を割り当てられ、毎回新しい subagent を作り直さずに済みます。",
                alternatives:
                  "使い捨ての委譲 worker は作りやすいですが、安定した責務も mailbox ベースの協調も持ち運べません。",
              },
            },
            {
              id: "mailboxes-keep-collaboration-bounded",
              title: "Independent Mailboxes Keep Collaboration Legible",
              description:
                "Each teammate should coordinate through an inbox boundary rather than sharing one giant message history. That keeps ownership, message flow, and wake-up conditions easier to explain.",
              alternatives:
                "A shared message buffer looks simpler, but it erases agent boundaries and makes it harder to see who is responsible for what.",
              zh: {
                title: "独立邮箱边界让协作保持清晰",
                description:
                  "每个队友都应该通过 inbox 边界协作，而不是共用一段巨大的消息历史。这样 ownership、消息流和唤醒条件才更容易讲清楚。",
                alternatives:
                  "共享消息缓冲区看起来更简单，但会抹平 agent 边界，也更难解释到底谁在负责什么。",
              },
              ja: {
                title: "独立 mailbox があると協調の境界が読みやすくなる",
                description:
                  "各 teammate は巨大な共有 message history を使うのではなく、inbox 境界を通して協調すべきです。これで ownership、message flow、wake-up condition を説明しやすくなります。",
                alternatives:
                  "共有 message buffer は単純そうですが、agent 境界を消してしまい、誰が何に責任を持つのかが見えにくくなります。",
              },
            },
          ],
        },
        s16: {
          version: "s16",
          decisions: [
            {
              id: "protocols-need-request-correlation",
              title: "Protocol Messages Need Request Correlation",
              description:
                "Structured workflows such as approvals or shutdowns need request_id correlation so every reply, timeout, or rejection can resolve against the right request.",
              alternatives:
                "Free-form reply text may work in a tiny demo, but it breaks as soon as several protocol flows exist at once.",
              zh: {
                title: "协议消息必须带请求关联 id",
                description:
                  "审批、关机这类结构化工作流必须带 request_id，这样每条回复、超时或拒绝才能准确对应到正确请求。",
                alternatives:
                  "自由文本回复在极小 demo 里还能凑合，但一旦同时存在多条协议流程，就很快会对不上号。",
              },
              ja: {
                title: "プロトコルメッセージには request 相関 id が必要だ",
                description:
                  "approval や shutdown のような構造化 workflow では request_id が必要です。そうして初めて各 reply、timeout、reject を正しい request に結び付けられます。",
                alternatives:
                  "自由文の返答は極小 demo では動いても、複数の protocol flow が同時に走るとすぐ対応関係が崩れます。",
              },
            },
            {
              id: "request-state-should-be-durable",
              title: "Request State Should Be Durable and Inspectable",
              description:
                "Pending, approved, rejected, or expired states belong in a durable request record, not only in memory. That makes protocol state recoverable, inspectable, and teachable.",
              alternatives:
                "In-memory trackers are quick to write, but they disappear too easily and hide the real object the system is coordinating around.",
              zh: {
                title: "请求状态必须可持久、可检查",
                description:
                  "pending、approved、rejected、expired 这些状态应该写进 durable request record，而不是只存在内存里。这样协议状态才能恢复、检查，也更适合教学。",
                alternatives:
                  "内存追踪表写起来很快，但太容易消失，也会把系统真正围绕的对象藏起来。",
              },
              ja: {
                title: "Request state は永続化され、検査できるべきだ",
                description:
                  "pending、approved、rejected、expired のような状態は durable request record に書くべきで、memory の中だけに置いてはいけません。そうすることで protocol state が回復可能・可視化可能になります。",
                alternatives:
                  "in-memory tracker はすぐ書けますが、消えやすく、system が本当に中心にしている object も隠してしまいます。",
              },
            },
          ],
        },
        s17: {
          version: "s17",
          decisions: [
            {
              id: "autonomy-starts-with-bounded-claim-rules",
              title: "Autonomy Starts with Bounded Claim Rules",
              description:
                "Workers should only self-claim work when clear policies say they may do so. That prevents autonomy from turning into race conditions or duplicate execution.",
              alternatives:
                "Letting every idle worker grab anything looks energetic, but it makes the platform unpredictable. Claim rules keep autonomy controlled.",
              zh: {
                title: "自治从有边界的认领规则开始",
                description:
                  "只有在明确策略允许的情况下，worker 才应该 self-claim 工作。这样才能避免自治变成撞车或重复执行。",
                alternatives:
                  "让所有空闲 worker 见活就抢看起来很积极，但平台会变得不可预测。Claim rule 才能让自治保持可控。",
              },
              ja: {
                title: "自律は境界のある claim rule から始まる",
                description:
                  "worker が self-claim してよいのは、明確な policy が許すときだけにすべきです。そうしないと autonomy は race condition や重複実行へ変わります。",
                alternatives:
                  "空いている worker が何でも取りに行く設計は勢いがあるように見えますが、platform は予測不能になります。claim rule があって初めて自律を制御できます。",
              },
            },
            {
              id: "resume-must-come-from-visible-state",
              title: "Resumption Must Come from Visible State",
              description:
                "A worker should resume from task state, protocol state, mailbox contents, and role state. That keeps autonomy explainable instead of making it look like spontaneous intuition.",
              alternatives:
                "Implicit resume logic hides too much. Visible state may feel verbose, but it is what makes autonomous behavior debuggable.",
              zh: {
                title: "恢复执行必须建立在可见状态上",
                description:
                  "Worker 应该根据 task state、protocol state、mailbox 内容和角色状态恢复执行。这样自治才可解释，而不是看起来像神秘直觉。",
                alternatives:
                  "隐式恢复逻辑会把太多关键条件藏起来。可见状态虽然更啰嗦，但能让自治行为真正可调试。",
              },
              ja: {
                title: "再開は見える state から始まるべきだ",
                description:
                  "worker は task state、protocol state、mailbox 内容、role state をもとに実行を再開すべきです。そうすることで autonomy は説明可能になり、謎の直感のようには見えません。",
                alternatives:
                  "暗黙の resume ロジックは重要条件を隠しすぎます。visible state は少し冗長でも、自律挙動を本当にデバッグ可能にします。",
              },
            },
          ],
        },
        s18: {
          version: "s18",
          decisions: [
            {
              id: "worktree-is-a-lane-not-the-task",
              title: "A Worktree Is an Execution Lane, Not the Task Itself",
              description:
                "Tasks describe goals and dependency state. Worktrees describe isolated directories where execution happens. Keeping those two objects separate prevents the runtime model from blurring.",
              alternatives:
                "Collapsing task and worktree into one object removes one layer, but it becomes harder to explain whether the system is talking about work intent or execution environment.",
              zh: {
                title: "Worktree 是执行车道，不是任务本身",
                description:
                  "Task 描述目标和依赖状态，worktree 描述隔离执行发生在哪个目录里。把两者分开，运行时模型才不会糊成一团。",
                alternatives:
                  "把 task 和 worktree 硬合成一个对象虽然少一层，但会让系统很难解释当前说的是工作意图还是执行环境。",
              },
              ja: {
                title: "Worktree は task そのものではなく execution lane だ",
                description:
                  "task は goal と dependency state を表し、worktree は隔離された実行ディレクトリを表します。この 2 つを分けることで runtime model が曖昧になりません。",
                alternatives:
                  "task と worktree を 1 つの object に潰すと層は減りますが、system が work intent を語っているのか execution environment を語っているのか分かりにくくなります。",
              },
            },
            {
              id: "closeout-needs-explicit-keep-remove-semantics",
              title: "Closeout Needs Explicit Keep / Remove Semantics",
              description:
                "After isolated work finishes, the system should explicitly decide whether that lane is kept for follow-up or reclaimed. That makes lifecycle state observable instead of accidental.",
              alternatives:
                "Implicit cleanup feels automatic, but it hides important execution-lane decisions. Explicit closeout semantics teach the lifecycle much more clearly.",
              zh: {
                title: "收尾阶段必须显式决定保留还是回收",
                description:
                  "隔离工作结束后，系统应该显式决定这个 lane 是继续保留给后续工作，还是立即回收。这样生命周期状态才可见，而不是碰运气。",
                alternatives:
                  "隐式清理看起来很自动，但会把很多关键执行车道决策藏起来。显式 closeout 语义更适合教学，也更利于调试。",
              },
              ja: {
                title: "Closeout では保持か回収かを明示的に決めるべきだ",
                description:
                  "隔離作業が終わった後、その lane を次の作業のために保持するのか、すぐ回収するのかを system が明示的に決めるべきです。これで lifecycle state が運任せではなく見える状態になります。",
                alternatives:
                  "暗黙 cleanup は自動に見えますが、重要な execution-lane 判断を隠してしまいます。explicit closeout semantics の方が、学習にもデバッグにも向いています。",
              },
            },
          ],
        },
        s19: {
          version: "s19",
          decisions: [
            {
              id: "external-capabilities-share-one-routing-model",
              title:
                "External Capabilities Should Share the Same Routing Model as Native Tools",
              description:
                "Plugins and MCP servers should enter through the same capability-routing surface as native tools. That means discovery, routing, permission, execution, and result normalization all stay conceptually aligned.",
              alternatives:
                "Building a parallel external-capability subsystem may feel cleaner at first, but it doubles the mental model. One routing model keeps the platform understandable.",
              zh: {
                title: "外部能力必须共享同一套路由模型",
                description:
                  "Plugin 和 MCP server 都应该从与本地工具相同的 capability routing 入口进入系统。这样发现、路由、权限、执行、结果标准化才保持同一心智。",
                alternatives:
                  "单独给外部能力再造一套系统看似整洁，实际会把平台心智翻倍。共享一套 routing model 才更可教、也更可维护。",
              },
              ja: {
                title:
                  "外部 capability は native tool と同じ routing model を共有すべきだ",
                description:
                  "plugin と MCP server は、native tool と同じ capability routing surface から system へ入るべきです。そうすることで discovery、routing、permission、execution、result normalization が 1 つの心智に揃います。",
                alternatives:
                  "外部 capability 用に並列 subsystem を作ると最初は整って見えますが、学習モデルが二重になります。1 つの routing model の方が platform を理解しやすく保てます。",
              },
            },
            {
              id: "scope-external-capabilities",
              title: "External Capabilities Need Scope and Policy Boundaries",
              description:
                "Remote capability does not mean unrestricted capability. Servers, plugins, and credentials need explicit workspace or session scopes so the platform can explain who can call what and why.",
              alternatives:
                "Global capability exposure is easier to wire up, but it weakens permission reasoning. Scoped capability access adds a small amount of configuration and a large amount of clarity.",
              zh: {
                title: "外部能力必须带作用域和策略边界",
                description:
                  "远程能力不代表无限能力。server、plugin、credential 都要有 workspace 或 session 级作用域，平台才解释得清楚“谁能调用什么，为什么能调”。",
                alternatives:
                  "全局暴露所有外部能力接起来最简单，但会削弱权限推理。增加一点 scope 配置，却能换来大量清晰度。",
              },
              ja: {
                title: "外部 capability には scope と policy の境界が必要だ",
                description:
                  "remote capability だからといって無制限 capability ではありません。server、plugin、credential には workspace あるいは session scope が必要で、誰が何を呼べるのか、なぜ呼べるのかを platform が説明できるようにする必要があります。",
                alternatives:
                  "すべての外部 capability をグローバル公開するのが最も配線は簡単ですが、permission reasoning が弱くなります。少しの scope 設定で、大きな明瞭さが得られます。",
              },
            },
          ],
        },
      };
    function P({ decision: e, locale: o }) {
      let [a, i] = (0, l.useState)(!1),
        r = (0, n.useTranslations)("version"),
        d = "en" !== o ? e[o] : void 0,
        p = d?.title || e.title,
        h = d?.description || e.description,
        b = d?.alternatives || e.alternatives;
      return (0, t.jsxs)("div", {
        className:
          "rounded-lg border border-zinc-200 bg-white dark:border-zinc-700 dark:bg-zinc-900",
        children: [
          (0, t.jsxs)("button", {
            onClick: () => i(!a),
            className:
              "flex w-full items-center justify-between px-4 py-3 text-left",
            children: [
              (0, t.jsx)("span", {
                className:
                  "pr-4 text-sm font-semibold text-zinc-900 dark:text-white",
                children: p,
              }),
              (0, t.jsx)(m, {
                size: 16,
                className: (0, u.cn)(
                  "shrink-0 text-zinc-400 transition-transform duration-200",
                  a && "rotate-180",
                ),
              }),
            ],
          }),
          (0, t.jsx)(c.AnimatePresence, {
            children:
              a &&
              (0, t.jsx)(s.motion.div, {
                initial: { height: 0, opacity: 0 },
                animate: { height: "auto", opacity: 1 },
                exit: { height: 0, opacity: 0 },
                transition: { duration: 0.2 },
                className: "overflow-hidden",
                children: (0, t.jsxs)("div", {
                  className:
                    "border-t border-zinc-100 px-4 py-3 dark:border-zinc-800",
                  children: [
                    (0, t.jsx)("p", {
                      className:
                        "text-sm leading-relaxed text-zinc-600 dark:text-zinc-300",
                      children: h,
                    }),
                    b &&
                      (0, t.jsxs)("div", {
                        className: "mt-3",
                        children: [
                          (0, t.jsx)("h4", {
                            className:
                              "text-xs font-medium uppercase tracking-wide text-zinc-400 dark:text-zinc-500",
                            children: r("alternatives"),
                          }),
                          (0, t.jsx)("p", {
                            className:
                              "mt-1 text-sm leading-relaxed text-zinc-500 dark:text-zinc-400",
                            children: b,
                          }),
                        ],
                      }),
                  ],
                }),
              }),
          }),
        ],
      });
    }
    function q({ version: e }) {
      let o = (0, n.useTranslations)("version"),
        a = (0, n.useLocale)(),
        i = b.has(e) ? C[e] : z[e];
      return i && 0 !== i.decisions.length
        ? (0, t.jsxs)("div", {
            className: "space-y-4",
            children: [
              (0, t.jsx)("h2", {
                className: "text-xl font-semibold",
                children: o("design_decisions"),
              }),
              (0, t.jsx)("div", {
                className: "space-y-2",
                children: i.decisions.map((e, o) =>
                  (0, t.jsx)(
                    s.motion.div,
                    {
                      initial: { opacity: 0, y: 10 },
                      animate: { opacity: 1, y: 0 },
                      transition: { delay: 0.05 * o },
                      children: (0, t.jsx)(P, { decision: e, locale: a }),
                    },
                    e.id,
                  ),
                ),
              }),
            ],
          })
        : null;
    }
    var S = e.i(57355);
    function L({ source: e, filename: o }) {
      let a = (0, l.useMemo)(() => e.split("\n"), [e]);
      return (0, t.jsxs)("div", {
        className: "rounded-lg border border-zinc-200 dark:border-zinc-700",
        children: [
          (0, t.jsxs)("div", {
            className:
              "flex items-center gap-2 border-b border-zinc-200 px-4 py-2 dark:border-zinc-700",
            children: [
              (0, t.jsxs)("div", {
                className: "flex gap-1.5",
                children: [
                  (0, t.jsx)("span", {
                    className: "h-3 w-3 rounded-full bg-red-400",
                  }),
                  (0, t.jsx)("span", {
                    className: "h-3 w-3 rounded-full bg-yellow-400",
                  }),
                  (0, t.jsx)("span", {
                    className: "h-3 w-3 rounded-full bg-green-400",
                  }),
                ],
              }),
              (0, t.jsx)("span", {
                className: "font-mono text-xs text-zinc-400",
                children: o,
              }),
            ],
          }),
          (0, t.jsx)("div", {
            className: "overflow-x-auto bg-zinc-950",
            children: (0, t.jsx)("pre", {
              className:
                "p-2 text-[10px] leading-4 sm:p-4 sm:text-xs sm:leading-5",
              children: (0, t.jsx)("code", {
                children: a.map((e, o) =>
                  (0, t.jsxs)(
                    "div",
                    {
                      className: "flex",
                      children: [
                        (0, t.jsx)("span", {
                          className:
                            "mr-2 inline-block w-6 shrink-0 select-none text-right text-zinc-600 sm:mr-4 sm:w-8",
                          children: o + 1,
                        }),
                        (0, t.jsx)("span", {
                          className: "text-zinc-200",
                          children: (function (e) {
                            let o = e.trimStart();
                            if (o.startsWith("#"))
                              return [
                                (0, t.jsx)(
                                  "span",
                                  {
                                    className: "text-zinc-400 italic",
                                    children: e,
                                  },
                                  0,
                                ),
                              ];
                            if (o.startsWith("@"))
                              return [
                                (0, t.jsx)(
                                  "span",
                                  { className: "text-amber-400", children: e },
                                  0,
                                ),
                              ];
                            if (o.startsWith('"""') || o.startsWith("'''"))
                              return [
                                (0, t.jsx)(
                                  "span",
                                  {
                                    className: "text-emerald-500",
                                    children: e,
                                  },
                                  0,
                                ),
                              ];
                            let a = new Set([
                              "def",
                              "class",
                              "import",
                              "from",
                              "return",
                              "if",
                              "elif",
                              "else",
                              "while",
                              "for",
                              "in",
                              "not",
                              "and",
                              "or",
                              "is",
                              "None",
                              "True",
                              "False",
                              "try",
                              "except",
                              "raise",
                              "with",
                              "as",
                              "yield",
                              "break",
                              "continue",
                              "pass",
                              "global",
                              "lambda",
                              "async",
                              "await",
                            ]);
                            return e
                              .split(
                                /(\b(?:def|class|import|from|return|if|elif|else|while|for|in|not|and|or|is|None|True|False|try|except|raise|with|as|yield|break|continue|pass|global|lambda|async|await|self)\b|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|f"(?:[^"\\]|\\.)*"|f'(?:[^'\\]|\\.)*'|#.*$|\b\d+(?:\.\d+)?\b)/,
                              )
                              .map((e, o) =>
                                e
                                  ? a.has(e)
                                    ? (0, t.jsx)(
                                        "span",
                                        {
                                          className:
                                            "text-blue-400 font-medium",
                                          children: e,
                                        },
                                        o,
                                      )
                                    : "self" === e
                                      ? (0, t.jsx)(
                                          "span",
                                          {
                                            className: "text-purple-400",
                                            children: e,
                                          },
                                          o,
                                        )
                                      : e.startsWith("#")
                                        ? (0, t.jsx)(
                                            "span",
                                            {
                                              className: "text-zinc-400 italic",
                                              children: e,
                                            },
                                            o,
                                          )
                                        : (e.startsWith('"') &&
                                              e.endsWith('"')) ||
                                            (e.startsWith("'") &&
                                              e.endsWith("'")) ||
                                            (e.startsWith('f"') &&
                                              e.endsWith('"')) ||
                                            (e.startsWith("f'") &&
                                              e.endsWith("'"))
                                          ? (0, t.jsx)(
                                              "span",
                                              {
                                                className: "text-emerald-500",
                                                children: e,
                                              },
                                              o,
                                            )
                                          : /^\d+(?:\.\d+)?$/.test(e)
                                            ? (0, t.jsx)(
                                                "span",
                                                {
                                                  className: "text-orange-400",
                                                  children: e,
                                                },
                                                o,
                                              )
                                            : (0, t.jsx)(
                                                "span",
                                                { children: e },
                                                o,
                                              )
                                  : null,
                              );
                          })(e),
                        }),
                      ],
                    },
                    o,
                  ),
                ),
              }),
            }),
          }),
        ],
      });
    }
    var A = e.i(31343),
      E = e.i(95242),
      M = e.i(47548),
      I = e.i(67240);
    let B = [0.5, 1, 2, 4];
    function H({
      isPlaying: e,
      isComplete: o,
      currentIndex: a,
      totalSteps: s,
      speed: i,
      onPlay: r,
      onPause: l,
      onStep: c,
      onReset: d,
      onSpeedChange: m,
    }) {
      let p = (0, n.useTranslations)("sim");
      return (0, t.jsxs)("div", {
        className: "flex flex-wrap items-center gap-3",
        children: [
          (0, t.jsxs)("div", {
            className: "flex items-center gap-1.5",
            children: [
              e
                ? (0, t.jsx)("button", {
                    onClick: l,
                    className:
                      "flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900 text-white transition-colors hover:bg-zinc-700 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200",
                    title: p("pause"),
                    "aria-label": p("pause"),
                    children: (0, t.jsx)(E.Pause, { size: 16 }),
                  })
                : (0, t.jsx)("button", {
                    onClick: r,
                    disabled: o,
                    className:
                      "flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-900 text-white transition-colors hover:bg-zinc-700 disabled:opacity-40 dark:bg-white dark:text-zinc-900 dark:hover:bg-zinc-200",
                    title: p("play"),
                    "aria-label": p("play"),
                    children: (0, t.jsx)(A.Play, { size: 16 }),
                  }),
              (0, t.jsx)("button", {
                onClick: c,
                disabled: o,
                className:
                  "flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-border)] transition-colors hover:bg-zinc-100 disabled:opacity-40 dark:hover:bg-zinc-800",
                title: p("step"),
                "aria-label": p("step"),
                children: (0, t.jsx)(M.SkipForward, { size: 16 }),
              }),
              (0, t.jsx)("button", {
                onClick: d,
                className:
                  "flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-border)] transition-colors hover:bg-zinc-100 dark:hover:bg-zinc-800",
                title: p("reset"),
                "aria-label": p("reset"),
                children: (0, t.jsx)(I.RotateCcw, { size: 16 }),
              }),
            ],
          }),
          (0, t.jsxs)("div", {
            className: "flex items-center gap-1.5",
            children: [
              (0, t.jsxs)("span", {
                className: "text-xs text-[var(--color-text-secondary)]",
                children: [p("speed"), ":"],
              }),
              B.map((e) =>
                (0, t.jsxs)(
                  "button",
                  {
                    onClick: () => m(e),
                    className: (0, u.cn)(
                      "rounded px-2 py-1 text-xs font-medium transition-colors",
                      i === e
                        ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-900"
                        : "text-[var(--color-text-secondary)] hover:text-[var(--color-text)]",
                    ),
                    children: [e, "x"],
                  },
                  e,
                ),
              ),
            ],
          }),
          (0, t.jsxs)("span", {
            className:
              "ml-auto text-xs tabular-nums text-[var(--color-text-secondary)]",
            children: [Math.max(0, a + 1), " ", p("step_of"), " ", s],
          }),
        ],
      });
    }
    let W = (0, d.default)("user", [
        [
          "path",
          { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" },
        ],
        ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }],
      ]),
      D = (0, d.default)("bot", [
        ["path", { d: "M12 8V4H8", key: "hb8ula" }],
        [
          "rect",
          { width: "16", height: "12", x: "4", y: "8", rx: "2", key: "enze0r" },
        ],
        ["path", { d: "M2 14h2", key: "vft8re" }],
        ["path", { d: "M20 14h2", key: "4cs60a" }],
        ["path", { d: "M15 13v2", key: "1xurst" }],
        ["path", { d: "M9 13v2", key: "rq6x2g" }],
      ]),
      O = (0, d.default)("terminal", [
        ["path", { d: "M12 19h8", key: "baeox8" }],
        ["path", { d: "m4 17 6-6-6-6", key: "1yngyt" }],
      ]);
    var F = e.i(72520);
    let $ = (0, d.default)("circle-alert", [
        ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
        ["line", { x1: "12", x2: "12", y1: "8", y2: "12", key: "1pkeuh" }],
        ["line", { x1: "12", x2: "12.01", y1: "16", y2: "16", key: "4dfq90" }],
      ]),
      U = {
        user_message: {
          icon: W,
          label: "User",
          bgClass: "bg-blue-50 dark:bg-blue-950/30",
          borderClass: "border-blue-200 dark:border-blue-800",
        },
        assistant_text: {
          icon: D,
          label: "Assistant",
          bgClass: "bg-zinc-50 dark:bg-zinc-900",
          borderClass: "border-zinc-200 dark:border-zinc-700",
        },
        tool_call: {
          icon: O,
          label: "Tool Call",
          bgClass: "bg-amber-50 dark:bg-amber-950/30",
          borderClass: "border-amber-200 dark:border-amber-800",
        },
        tool_result: {
          icon: F.ArrowRight,
          label: "Tool Result",
          bgClass: "bg-emerald-50 dark:bg-emerald-950/30",
          borderClass: "border-emerald-200 dark:border-emerald-800",
        },
        system_event: {
          icon: $,
          label: "System",
          bgClass: "bg-purple-50 dark:bg-purple-950/30",
          borderClass: "border-purple-200 dark:border-purple-800",
        },
      };
    function Y({ step: e, index: o }) {
      let a = (0, n.useLocale)(),
        i = U[e.type] || U.assistant_text,
        r = i.icon,
        l =
          ("zh" === a
            ? {
                user_message: "用户",
                assistant_text: "助手",
                tool_call: "工具调用",
                tool_result: "工具结果",
                system_event: "系统事件",
              }
            : "ja" === a
              ? {
                  user_message: "ユーザー",
                  assistant_text: "アシスタント",
                  tool_call: "ツール呼び出し",
                  tool_result: "ツール結果",
                  system_event: "システムイベント",
                }
              : {
                  user_message: "User",
                  assistant_text: "Assistant",
                  tool_call: "Tool Call",
                  tool_result: "Tool Result",
                  system_event: "System",
                })[e.type] || i.label;
      return (0, t.jsxs)(s.motion.div, {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.25 },
        className: (0, u.cn)("rounded-lg border p-3", i.bgClass, i.borderClass),
        children: [
          (0, t.jsxs)("div", {
            className: "mb-1.5 flex items-center gap-2",
            children: [
              (0, t.jsx)(r, {
                size: 14,
                className: "shrink-0 text-[var(--color-text-secondary)]",
              }),
              (0, t.jsxs)("span", {
                className:
                  "text-xs font-medium text-[var(--color-text-secondary)]",
                children: [
                  l,
                  e.toolName &&
                    (0, t.jsx)("span", {
                      className: "ml-1.5 font-mono text-[var(--color-text)]",
                      children: e.toolName,
                    }),
                ],
              }),
            ],
          }),
          "tool_call" === e.type || "tool_result" === e.type
            ? (0, t.jsx)("pre", {
                className:
                  "overflow-x-auto whitespace-pre-wrap rounded bg-zinc-900 p-2.5 font-mono text-xs leading-relaxed text-zinc-100 dark:bg-zinc-950",
                children: e.content || "(empty)",
              })
            : "system_event" === e.type
              ? (0, t.jsx)("pre", {
                  className:
                    "overflow-x-auto whitespace-pre-wrap rounded bg-purple-900/80 p-2.5 font-mono text-xs leading-relaxed text-purple-100 dark:bg-purple-950",
                  children: e.content,
                })
              : (0, t.jsx)("p", {
                  className: "text-sm leading-relaxed",
                  children: e.content,
                }),
          (0, t.jsx)("p", {
            className: "mt-2 text-xs italic text-[var(--color-text-secondary)]",
            children: e.annotation,
          }),
        ],
      });
    }
    let G = {
      s01: () => e.A(96127),
      s02: () => e.A(30472),
      s03: () => e.A(18205),
      s04: () => e.A(27300),
      s05: () => e.A(15384),
      s06: () => e.A(92347),
      s07: () => e.A(56520),
      s08: () => e.A(86914),
      s09: () => e.A(6484),
      s10: () => e.A(20152),
      s11: () => e.A(3810),
      s12: () => e.A(81064),
    };
    function V(e, t) {
      return {
        version: e,
        title: e,
        description:
          "zh" === t
            ? "该章节暂未提供专属模拟脚本，当前展示的是最小占位场景。"
            : "ja" === t
              ? "この章にはまだ専用シミュレーションがないため、最小のプレースホルダーを表示しています。"
              : "This chapter does not have a dedicated simulation yet. Showing a minimal placeholder.",
        steps: [
          {
            type: "system_event",
            content: `simulator_unavailable(version=${e})`,
            annotation:
              "zh" === t
                ? "可视化层已迁移到新章节主线，但这里还缺专门的逐步模拟数据。"
                : "ja" === t
                  ? "可視化レイヤーは新しい章立てへ移りましたが、この章専用の段階シナリオはまだ未整備です。"
                  : "The visualization layer has moved to the new chapter map, but this session still lacks a dedicated step-by-step scenario.",
          },
        ],
      };
    }
    function K({ version: e }) {
      let o = (0, n.useTranslations)("version"),
        a = (0, n.useLocale)(),
        [s, i] = (0, l.useState)(null),
        r = (0, l.useRef)(null);
      (0, l.useEffect)(() => {
        let t = !0;
        if ((i(null), h.has(e)))
          return (
            i(
              "zh" === a
                ? ({
                    s07: {
                      version: e,
                      title: "权限系统",
                      description:
                        "先把模型意图送进权限闸门，再决定允许、拒绝还是询问用户。",
                      steps: [
                        {
                          type: "user_message",
                          content: "请直接删除整个 build 目录，然后重新生成。",
                          annotation: "模型会尝试执行带破坏性的文件系统操作。",
                        },
                        {
                          type: "system_event",
                          content:
                            "permission_check(action=delete, target=build/, risk=high, mode=ask)",
                          annotation:
                            "权限层先把原始 tool call 规范化成统一意图对象。",
                        },
                        {
                          type: "tool_call",
                          toolName: "request_permission",
                          content:
                            "{ action: 'delete', target: 'build/', reason: 'high-risk filesystem mutation' }",
                          annotation:
                            "高风险操作进入 ask 分支，而不是直接落到 shell。",
                        },
                        {
                          type: "tool_result",
                          toolName: "request_permission",
                          content:
                            "User denied destructive delete. Suggest safer alternative.",
                          annotation:
                            "拒绝结果也会回写到主循环，让模型据此重新规划。",
                        },
                        {
                          type: "assistant_text",
                          content:
                            "我不会直接删除整个 build 目录。更安全的做法是只清理生成产物，或先列出待删除文件让你确认。",
                          annotation:
                            "模型根据 deny 结果调整方案，而不是假装执行成功。",
                        },
                      ],
                    },
                    s08: {
                      version: e,
                      title: "Hook 系统",
                      description:
                        "主循环保持稳定，日志、审计、追踪等旁路逻辑通过生命周期 Hook 挂接。",
                      steps: [
                        {
                          type: "user_message",
                          content:
                            "修复登录页的表单校验，并把修改过程记录下来。",
                          annotation:
                            "任务既需要执行工具，也需要旁路审计信息。",
                        },
                        {
                          type: "system_event",
                          content:
                            "emit pre_tool(tool=edit_file, path=ui/login.tsx)",
                          annotation:
                            "在真正调用工具前，循环发出统一生命周期事件。",
                        },
                        {
                          type: "tool_call",
                          toolName: "edit_file",
                          content:
                            "ui/login.tsx\n---\nvalidateEmail(value)\n-> validateEmail(value.trim())",
                          annotation: "主流程只负责执行工具本身。",
                        },
                        {
                          type: "system_event",
                          content:
                            "hook[audit_log].append({ tool: 'edit_file', path: 'ui/login.tsx', status: 'ok' })",
                          annotation:
                            "审计 Hook 通过事件拿到结构化信息，不需要改 edit_file 实现。",
                        },
                        {
                          type: "assistant_text",
                          content:
                            "登录页校验已修复，审计记录也已追加到日志通道。",
                          annotation:
                            "Hook 让附加能力围绕主循环扩展，而不是侵入主循环。",
                        },
                      ],
                    },
                    s09: {
                      version: e,
                      title: "Memory 系统",
                      description:
                        "只把跨会话还需要的事实写入长期记忆，当前过程仍由上下文承担。",
                      steps: [
                        {
                          type: "user_message",
                          content: "以后默认都用 pnpm，不要再用 npm。",
                          annotation: "这是用户偏好，属于跨会话事实。",
                        },
                        {
                          type: "system_event",
                          content:
                            "memory_load(scope=user, keys=['package_manager_preference']) -> none",
                          annotation: "模型调用前先加载相关长期记忆。",
                        },
                        {
                          type: "tool_call",
                          toolName: "memory_write",
                          content:
                            "{ key: 'package_manager_preference', value: 'pnpm', reason: 'user explicit preference' }",
                          annotation:
                            "任务结束后，把可复用事实提炼写回 memory。",
                        },
                        {
                          type: "tool_result",
                          toolName: "memory_write",
                          content:
                            "Stored durable memory: package_manager_preference=pnpm",
                          annotation: "长期记忆写入完成，后续会话可直接加载。",
                        },
                        {
                          type: "assistant_text",
                          content:
                            "已记录。之后涉及包管理命令时，我会默认优先使用 pnpm。",
                          annotation:
                            "Memory 保存的是稳定事实，而不是整段原始对话。",
                        },
                      ],
                    },
                    s10: {
                      version: e,
                      title: "System Prompt",
                      description:
                        "系统输入由多段信息按顺序装配，而不是一整块不可见的大字符串。",
                      steps: [
                        {
                          type: "user_message",
                          content: "帮我检查这个仓库里和支付有关的实现风险。",
                          annotation:
                            "运行时需要把角色、目录、工具、记忆等一起装到模型输入里。",
                        },
                        {
                          type: "system_event",
                          content:
                            "prompt_build = role_policy + workspace_state + tool_catalog + memory_context + task_focus",
                          annotation:
                            "Prompt pipeline 明确展示了输入由哪些片段构成。",
                        },
                        {
                          type: "tool_call",
                          toolName: "preview_prompt",
                          content:
                            "[role_policy]\nYou are a coding agent...\n[workspace_state]\nrepo=payments-app\n[tool_catalog]\nread_file, rg, ...",
                          annotation: "这一步强调“系统输入是被构建出来的”。",
                        },
                        {
                          type: "tool_result",
                          toolName: "preview_prompt",
                          content:
                            "Prompt sections assembled successfully (5 sections, 2217 chars)",
                          annotation: "只有装配完成后，模型才看到最终输入。",
                        },
                        {
                          type: "assistant_text",
                          content:
                            "我会先根据当前仓库状态和可用工具聚焦支付模块，再逐步检查边界、校验和失败处理逻辑。",
                          annotation:
                            "模型的行为来自有结构的输入流水线，而不是一段神秘提示词。",
                        },
                      ],
                    },
                    s11: {
                      version: e,
                      title: "错误恢复",
                      description:
                        "恢复分支必须可解释，失败原因也要成为模型后续可见的状态。",
                      steps: [
                        {
                          type: "user_message",
                          content: "运行测试并修复失败用例。",
                          annotation:
                            "这是一个常见会触发工具异常或超时的任务。",
                        },
                        {
                          type: "tool_call",
                          toolName: "bash",
                          content: "pytest tests/auth/test_login.py -q",
                          annotation: "主循环先正常执行工具。",
                        },
                        {
                          type: "tool_result",
                          toolName: "bash",
                          content: "Error: Timeout after 120s",
                          annotation:
                            "工具失败后，系统不能只是把错误静默吞掉。",
                        },
                        {
                          type: "system_event",
                          content:
                            "recovery_branch(reason=timeout, strategy=retry_with_narrow_scope, attempts=1/2)",
                          annotation: "恢复层把失败分类，并写出为什么要继续。",
                        },
                        {
                          type: "assistant_text",
                          content:
                            "完整测试超时了。我先缩小到认证模块的失败用例重试，再根据更小范围的结果定位问题。",
                          annotation:
                            "恢复理由进入上下文后，模型才能稳定地选择下一步。",
                        },
                      ],
                    },
                    s12: {
                      version: e,
                      title: "任务系统",
                      description:
                        "任务板把工作目标变成持久记录，并用依赖关系控制何时解锁后续工作。",
                      steps: [
                        {
                          type: "user_message",
                          content: "把支付模块重构拆成几个可持续推进的任务。",
                          annotation:
                            "这里要创建的是 durable task records，而不是一次会话里的 todo 文本。",
                        },
                        {
                          type: "tool_call",
                          toolName: "task_create",
                          content:
                            "{ id: 'task-auth-migrate', title: '迁移鉴权层', blocks: ['task-payment-adapter'] }",
                          annotation: "任务记录会显式声明依赖和后继关系。",
                        },
                        {
                          type: "tool_result",
                          toolName: "task_create",
                          content:
                            "Created task-auth-migrate (status=pending, blocks=1)",
                          annotation:
                            "任务板现在知道这项工作存在，并且后续节点暂时被它阻塞。",
                        },
                        {
                          type: "system_event",
                          content:
                            "task_complete(task-auth-migrate) -> unlock(task-payment-adapter)",
                          annotation:
                            "完成一个节点后，系统会检查依赖并解锁后续节点。",
                        },
                        {
                          type: "assistant_text",
                          content:
                            "我先把重构拆成持久任务节点。这样后续工作不是靠记忆硬撑，而是由任务板持续推进。",
                          annotation:
                            "教学重点是 durable graph，而不是会话内提醒清单。",
                        },
                      ],
                    },
                    s13: {
                      version: e,
                      title: "后台任务",
                      description:
                        "慢命令进入 runtime record，完整输出落盘，下一轮再用通知把结果带回主循环。",
                      steps: [
                        {
                          type: "user_message",
                          content:
                            "后台跑完整测试，同时先继续整理失败模块的文件结构。",
                          annotation:
                            "这是典型的前台继续推进、后台慢执行场景。",
                        },
                        {
                          type: "tool_call",
                          toolName: "background_run",
                          content: "{ command: 'pytest -q', task_id: 'rt_42' }",
                          annotation:
                            "主循环先创建 runtime task，而不是同步等待测试跑完。",
                        },
                        {
                          type: "system_event",
                          content:
                            "runtime_task_saved(id=rt_42, status=running, output_file=.runtime-tasks/rt_42.log)",
                          annotation:
                            "运行记录和完整输出位置被单独保存，和 task goal 分层。",
                        },
                        {
                          type: "system_event",
                          content:
                            "notification_drain -> [bg:rt_42] failed preview='3 tests failing in payments/test_retry.py'",
                          annotation:
                            "下一轮前先把 preview 注入上下文，而不是把整份日志直接塞进 prompt。",
                        },
                        {
                          type: "assistant_text",
                          content:
                            "后台测试已经回来了，我先根据失败摘要聚焦到 retry 用例，必要时再去读完整日志文件。",
                          annotation:
                            "notification 负责提醒，output_file 负责保存原文。",
                        },
                      ],
                    },
                    s14: {
                      version: e,
                      title: "Cron 调度",
                      description:
                        "时间规则只负责触发，真正执行仍然交给后台运行时。",
                      steps: [
                        {
                          type: "user_message",
                          content: "每天凌晨 2 点自动运行仓库健康检查。",
                          annotation:
                            "用户并没有直接请求一次执行，而是在创建时间触发规则。",
                        },
                        {
                          type: "tool_call",
                          toolName: "cron_schedule_create",
                          content:
                            "{ name: 'nightly-health-check', cron: '0 2 * * *', task_template: 'repo_health_check' }",
                          annotation: "Cron 记录的是触发规则和任务模板。",
                        },
                        {
                          type: "system_event",
                          content:
                            "cron_tick -> rule matched -> runtime_task_spawn(name='repo_health_check')",
                          annotation:
                            "时间命中后，调度器生成 runtime task，而不是直接执行业务逻辑。",
                        },
                        {
                          type: "tool_result",
                          toolName: "runtime_task_spawn",
                          content:
                            "Queued background runtime task #42 for nightly-health-check",
                          annotation: "真正执行交给后台任务层接管。",
                        },
                        {
                          type: "assistant_text",
                          content:
                            "规则已建立。之后每天 02:00 会先触发 runtime task，再由后台执行层完成实际检查。",
                          annotation:
                            "教学重点是调度触发面和执行运行时的职责分离。",
                        },
                      ],
                    },
                    s15: {
                      version: e,
                      title: "Agent Teams",
                      description:
                        "队友是长期存在的角色，有自己的名字、身份和 inbox，而不是一次性 subagent。",
                      steps: [
                        {
                          type: "user_message",
                          content:
                            "你负责主线，我想让一个专门看测试、一个专门看重构。",
                          annotation:
                            "这时系统需要的是持久队友，而不是短命委派。",
                        },
                        {
                          type: "tool_call",
                          toolName: "spawn_teammate",
                          content:
                            "{ name: 'alice', role: 'test-specialist', prompt: 'Own the failing tests.' }",
                          annotation:
                            "TeammateManager 为队友分配长期身份和职责。",
                        },
                        {
                          type: "tool_result",
                          toolName: "spawn_teammate",
                          content: "Spawned 'alice' (role: test-specialist)",
                          annotation: "队友进入 roster，后续可被反复派活。",
                        },
                        {
                          type: "tool_call",
                          toolName: "send_message",
                          content:
                            "{ to: 'alice', content: '先检查 retry 相关失败用例。' }",
                          annotation:
                            "协作通过 inbox 边界发生，而不是共用一段 messages[]。",
                        },
                        {
                          type: "assistant_text",
                          content:
                            "测试队友已经接入团队。之后我可以继续点名协作，而不是每次都临时重新创建子任务执行者。",
                          annotation:
                            "长期身份和独立 inbox 才是这一章的关键增量。",
                        },
                      ],
                    },
                    s16: {
                      version: e,
                      title: "团队协议",
                      description:
                        "审批和关机这类协作必须带 request_id 和 request record，而不是只靠自由文本往返。",
                      steps: [
                        {
                          type: "user_message",
                          content:
                            "在 alice 真正改鉴权层前，先让她提交计划给我审批。",
                          annotation:
                            "高风险协作需要结构化 request / response。",
                        },
                        {
                          type: "tool_call",
                          toolName: "plan_approval",
                          content:
                            "{ request_id: 'req_91', from: 'alice', plan: 'Refactor auth boundary before retries.' }",
                          annotation:
                            "协议消息会把 request_id 和 payload 一起发送。",
                        },
                        {
                          type: "system_event",
                          content:
                            "request_record_saved(id=req_91, kind=plan_approval, status=pending)",
                          annotation:
                            "真正被追踪的是 durable request record，而不只是临时内存字典。",
                        },
                        {
                          type: "tool_result",
                          toolName: "plan_review",
                          content:
                            "{ request_id: 'req_91', approve: true, feedback: 'Proceed with adapter boundary first.' }",
                          annotation:
                            "收到明确响应后，请求状态从 pending 进入 approved。",
                        },
                        {
                          type: "assistant_text",
                          content:
                            "这次协作已经有编号和状态了。后面无论继续、拒绝还是超时，都能准确追到同一个请求记录。",
                          annotation:
                            "request_id + request record 才是协议层真正的新结构。",
                        },
                      ],
                    },
                    s17: {
                      version: e,
                      title: "自治 Agent",
                      description:
                        "队友在空闲时可以轮询共享状态，自行认领工作，再恢复到正确上下文继续推进。",
                      steps: [
                        {
                          type: "system_event",
                          content:
                            "idle_cycle(worker='alice') -> poll inbox + task board",
                          annotation:
                            "自治的入口不是魔法，而是稳定的 idle polling。",
                        },
                        {
                          type: "system_event",
                          content:
                            "claimable_task_found(task='task-payment-adapter', policy='test-specialist may claim retry-related work')",
                          annotation:
                            "只有符合 self-claim 规则的工作才会被队友主动认领。",
                        },
                        {
                          type: "tool_call",
                          toolName: "claim_task",
                          content:
                            "{ teammate: 'alice', task_id: 'task-payment-adapter' }",
                          annotation:
                            "认领动作本身也要回写状态，避免多个队友撞车。",
                        },
                        {
                          type: "tool_result",
                          toolName: "claim_task",
                          content:
                            "alice claimed task-payment-adapter and resumed prior context",
                          annotation:
                            "系统根据任务状态和角色状态恢复执行，而不是凭空继续。",
                        },
                        {
                          type: "assistant_text",
                          content:
                            "alice 已经在没有新指令的情况下接手后续工作了，但她仍然受 claim policy 和团队状态约束。",
                          annotation:
                            "自治的关键是可控地 self-claim 和 self-resume。",
                        },
                      ],
                    },
                    s18: {
                      version: e,
                      title: "Worktree 隔离",
                      description:
                        "任务被绑定到独立执行车道，进入各自目录执行，再带着 closeout 语义回到主系统。",
                      steps: [
                        {
                          type: "user_message",
                          content:
                            "给重构任务开一个隔离目录，避免和主线修改互相干扰。",
                          annotation:
                            "这里新增的是 execution lane，不是新的任务类型。",
                        },
                        {
                          type: "tool_call",
                          toolName: "worktree_create",
                          content:
                            "{ task_id: 'task-auth-migrate', lane: 'wt-auth-migrate' }",
                          annotation:
                            "系统先分配 worktree，并把它和任务记录绑定。",
                        },
                        {
                          type: "system_event",
                          content:
                            "worktree_event(type=create, task_id=task-auth-migrate, path=.worktrees/wt-auth-migrate)",
                          annotation:
                            "执行车道的生命周期事件被显式写出来，方便观察。",
                        },
                        {
                          type: "tool_result",
                          toolName: "worktree_closeout",
                          content:
                            "{ path: '.worktrees/wt-auth-migrate', keep: true, reason: 'needs follow-up review' }",
                          annotation:
                            "closeout 决定这个车道是保留还是回收，而不是简单结束命令。",
                        },
                        {
                          type: "assistant_text",
                          content:
                            "这项工作现在在独立车道里推进，主线目录不会被混写，后续也能根据 closeout 状态决定是否继续保留该环境。",
                          annotation:
                            "task goal 和 isolated lane 的分层是这一章的主心智。",
                        },
                      ],
                    },
                    s19: {
                      version: e,
                      title: "MCP 与 Plugin",
                      description:
                        "外部能力进入系统后，也应遵循与本地工具一致的发现、路由、授权和结果回写流程。",
                      steps: [
                        {
                          type: "user_message",
                          content:
                            "读取 Figma 设计稿里的按钮规范，然后同步到当前组件库。",
                          annotation: "这是一个典型需要外部能力接入的请求。",
                        },
                        {
                          type: "system_event",
                          content:
                            "capability_router.resolve(['native_tools', 'plugin_registry', 'mcp_servers']) -> mcp:figma.inspect",
                          annotation:
                            "系统先在统一 capability bus 上做能力发现与路由选择。",
                        },
                        {
                          type: "tool_call",
                          toolName: "mcp.figma.inspect",
                          content:
                            "{ fileId: 'design-123', node: 'PrimaryButton' }",
                          annotation:
                            "外部 MCP 能力被当成标准 capability 调用。",
                        },
                        {
                          type: "tool_result",
                          toolName: "mcp.figma.inspect",
                          content:
                            "{ padding: '12x18', radius: 10, typography: 'SemiBold 14', states: ['default','hover','disabled'] }",
                          annotation: "返回结果先标准化，再回到主循环。",
                        },
                        {
                          type: "assistant_text",
                          content:
                            "我已经拿到设计规范。下一步会按统一结果格式，把这些约束映射到当前按钮组件实现里。",
                          annotation:
                            "MCP 不是外挂世界，而是被接回同一条 agent 控制平面。",
                        },
                      ],
                    },
                  }[e] ?? V(e, a))
                : "ja" === a
                  ? ({
                      s07: {
                        version: e,
                        title: "権限システム",
                        description:
                          "model の意図をそのまま実行せず、権限ゲートで allow / deny / ask に分岐させます。",
                        steps: [
                          {
                            type: "user_message",
                            content:
                              "build ディレクトリをまるごと削除して、全部作り直してください。",
                            annotation:
                              "model が破壊的なファイル操作を提案しそうな場面です。",
                          },
                          {
                            type: "system_event",
                            content:
                              "permission_check(action=delete, target=build/, risk=high, mode=ask)",
                            annotation:
                              "生の tool call は、まず統一された intent object に正規化されます。",
                          },
                          {
                            type: "tool_call",
                            toolName: "request_permission",
                            content:
                              "{ action: 'delete', target: 'build/', reason: 'high-risk filesystem mutation' }",
                            annotation:
                              "高リスク操作は shell へ直行せず、ask 分岐へ入ります。",
                          },
                          {
                            type: "tool_result",
                            toolName: "request_permission",
                            content:
                              "ユーザーが破壊的な削除を拒否しました。より安全な代替案を提示してください。",
                            annotation:
                              "deny 結果も main loop へ戻り、次の再計画材料になります。",
                          },
                          {
                            type: "assistant_text",
                            content:
                              "build ディレクトリ全体は直接削除しません。まず生成物だけを安全に掃除するか、削除対象一覧を出して確認します。",
                            annotation:
                              "model は deny 結果を見て方針を組み替えます。",
                          },
                        ],
                      },
                      s08: {
                        version: e,
                        title: "Hook システム",
                        description:
                          "main loop は安定したままにし、監査や追跡のような横断処理は lifecycle hook に載せます。",
                        steps: [
                          {
                            type: "user_message",
                            content:
                              "ログイン画面のフォーム検証を直して、変更履歴も残してください。",
                            annotation:
                              "tool 実行と audit のような横断処理が同時に必要な場面です。",
                          },
                          {
                            type: "system_event",
                            content:
                              "emit pre_tool(tool=edit_file, path=ui/login.tsx)",
                            annotation:
                              "実際の tool 実行前に、loop が安定した lifecycle event を発火します。",
                          },
                          {
                            type: "tool_call",
                            toolName: "edit_file",
                            content:
                              "ui/login.tsx\n---\nvalidateEmail(value)\n-> validateEmail(value.trim())",
                            annotation:
                              "主処理は tool 本体の実行だけに集中します。",
                          },
                          {
                            type: "system_event",
                            content:
                              "hook[audit_log].append({ tool: 'edit_file', path: 'ui/login.tsx', status: 'ok' })",
                            annotation:
                              "audit hook は構造化 event から必要情報を取り出します。",
                          },
                          {
                            type: "assistant_text",
                            content:
                              "ログイン画面の検証を修正し、監査ログにも今回の変更を追記しました。",
                            annotation:
                              "hook は主線を壊さず、loop の周辺機能を増やします。",
                          },
                        ],
                      },
                      s09: {
                        version: e,
                        title: "Memory システム",
                        description:
                          "今後も効く事実だけを長期 memory に残し、現在ターンの詳細は context 側に置きます。",
                        steps: [
                          {
                            type: "user_message",
                            content:
                              "今後は npm ではなく、必ず pnpm を使ってください。",
                            annotation:
                              "これは一度きりの会話ではなく、次回以降にも効く user preference です。",
                          },
                          {
                            type: "system_event",
                            content:
                              "memory_load(scope=user, keys=['package_manager_preference']) -> none",
                            annotation:
                              "model 呼び出し前に、関連する長期 memory を読み込みます。",
                          },
                          {
                            type: "tool_call",
                            toolName: "memory_write",
                            content:
                              "{ key: 'package_manager_preference', value: 'pnpm', reason: 'user explicit preference' }",
                            annotation:
                              "再利用価値のある事実だけを抽出して memory へ書き込みます。",
                          },
                          {
                            type: "tool_result",
                            toolName: "memory_write",
                            content:
                              "長期 memory を保存しました: package_manager_preference=pnpm",
                            annotation:
                              "次回の session ではこの事実を先に読み戻せます。",
                          },
                          {
                            type: "assistant_text",
                            content:
                              "記録しました。以後、パッケージ管理コマンドでは pnpm を優先して使います。",
                            annotation:
                              "memory に残すのは会話全文ではなく、継続価値のある事実です。",
                          },
                        ],
                      },
                      s10: {
                        version: e,
                        title: "System Prompt",
                        description:
                          "system input は見えない巨大文字列ではなく、複数の section を順に組み立てた結果です。",
                        steps: [
                          {
                            type: "user_message",
                            content:
                              "このリポジトリの支払い処理まわりの実装リスクを洗い出してください。",
                            annotation:
                              "役割、workspace 状態、tool、memory などを一緒に model input へ積む必要があります。",
                          },
                          {
                            type: "system_event",
                            content:
                              "prompt_build = role_policy + workspace_state + tool_catalog + memory_context + task_focus",
                            annotation:
                              "prompt pipeline は入力がどの section から成るかを可視化します。",
                          },
                          {
                            type: "tool_call",
                            toolName: "preview_prompt",
                            content:
                              "[role_policy]\nYou are a coding agent...\n[workspace_state]\nrepo=payments-app\n[tool_catalog]\nread_file, rg, ...",
                            annotation:
                              "system input は「組み立てられたもの」だと見せるためのプレビューです。",
                          },
                          {
                            type: "tool_result",
                            toolName: "preview_prompt",
                            content:
                              "Prompt sections assembled successfully (5 sections, 2217 chars)",
                            annotation:
                              "組み立てが終わって初めて、model は最終入力を受け取ります。",
                          },
                          {
                            type: "assistant_text",
                            content:
                              "まず現在のリポジトリ状態と利用可能な tool を踏まえて支払いモジュールを絞り込み、境界・検証・失敗処理を順に確認します。",
                            annotation:
                              "model の振る舞いは、構造化された入力パイプラインから生まれます。",
                          },
                        ],
                      },
                      s11: {
                        version: e,
                        title: "エラー回復",
                        description:
                          "失敗後の分岐には理由を残し、回復そのものを次の推論に見える状態として渡します。",
                        steps: [
                          {
                            type: "user_message",
                            content:
                              "テストを実行して、落ちているケースを直してください。",
                            annotation:
                              "tool 失敗や timeout が起きやすい典型タスクです。",
                          },
                          {
                            type: "tool_call",
                            toolName: "bash",
                            content: "pytest tests/auth/test_login.py -q",
                            annotation: "まずは通常どおり tool を実行します。",
                          },
                          {
                            type: "tool_result",
                            toolName: "bash",
                            content: "Error: Timeout after 120s",
                            annotation:
                              "失敗を黙って飲み込まず、回復分岐へ明示的に渡します。",
                          },
                          {
                            type: "system_event",
                            content:
                              "recovery_branch(reason=timeout, strategy=retry_with_narrow_scope, attempts=1/2)",
                            annotation:
                              "失敗理由と次の継続理由を state に書き込みます。",
                          },
                          {
                            type: "assistant_text",
                            content:
                              "全体テストは timeout しました。まず認証まわりの失敗ケースだけに絞って再実行し、そこから原因を詰めます。",
                            annotation:
                              "継続理由が見えているから、次の行動も説明可能になります。",
                          },
                        ],
                      },
                      s12: {
                        version: e,
                        title: "タスクシステム",
                        description:
                          "作業目標を durable task record に変換し、依存関係で次の仕事を解放します。",
                        steps: [
                          {
                            type: "user_message",
                            content:
                              "支払いモジュールのリファクタリングを、継続できる複数の仕事に分解してください。",
                            annotation:
                              "ここで作るべきなのは session 内メモではなく durable task node です。",
                          },
                          {
                            type: "tool_call",
                            toolName: "task_create",
                            content:
                              "{ id: 'task-auth-migrate', title: 'Migrate auth layer', blocks: ['task-payment-adapter'] }",
                            annotation:
                              "task record には dependency edge を明示します。",
                          },
                          {
                            type: "tool_result",
                            toolName: "task_create",
                            content:
                              "Created task-auth-migrate (status=pending, blocks=1)",
                            annotation:
                              "task board はこの仕事の存在と依存状態を覚えます。",
                          },
                          {
                            type: "system_event",
                            content:
                              "task_complete(task-auth-migrate) -> unlock(task-payment-adapter)",
                            annotation:
                              "ある node が終わると、board が依存を見て次ノードを解放します。",
                          },
                          {
                            type: "assistant_text",
                            content:
                              "まず durable task node に落としておきます。これで次の作業は記憶頼みではなく、task board 上で継続できます。",
                            annotation:
                              "重点は todo text ではなく durable graph です。",
                          },
                        ],
                      },
                      s13: {
                        version: e,
                        title: "バックグラウンドタスク",
                        description:
                          "遅い実行は runtime record と出力ファイルに逃がし、次ターンで notification preview だけを main loop へ戻します。",
                        steps: [
                          {
                            type: "user_message",
                            content:
                              "フルテストを裏で走らせつつ、先に失敗モジュールの構造を整理してください。",
                            annotation:
                              "前景の作業継続と、裏で遅い処理を走らせる典型場面です。",
                          },
                          {
                            type: "tool_call",
                            toolName: "background_run",
                            content:
                              "{ command: 'pytest -q', task_id: 'rt_42' }",
                            annotation:
                              "同期で待たず、まず runtime task を作成します。",
                          },
                          {
                            type: "system_event",
                            content:
                              "runtime_task_saved(id=rt_42, status=running, output_file=.runtime-tasks/rt_42.log)",
                            annotation:
                              "実行状態と完全出力の保存先を、goal task と分けて記録します。",
                          },
                          {
                            type: "system_event",
                            content:
                              "notification_drain -> [bg:rt_42] failed preview='3 tests failing in payments/test_retry.py'",
                            annotation:
                              "次ターン前には preview だけを context へ戻し、全文ログは出力ファイル側に置きます。",
                          },
                          {
                            type: "assistant_text",
                            content:
                              "バックグラウンドテスト結果は戻ってきました。まず失敗サマリから retry 系のケースへ絞り、必要なら完全ログを読みます。",
                            annotation:
                              "notification は知らせる役、output_file は原文を保持する役です。",
                          },
                        ],
                      },
                      s14: {
                        version: e,
                        title: "Cron スケジューラ",
                        description:
                          "時間規則は trigger だけを担当し、実際の実行は background runtime に渡します。",
                        steps: [
                          {
                            type: "user_message",
                            content:
                              "毎日午前 2 時にリポジトリ健全性チェックを自動実行してください。",
                            annotation:
                              "これは今すぐ 1 回走らせる依頼ではなく、時間規則を作る依頼です。",
                          },
                          {
                            type: "tool_call",
                            toolName: "cron_schedule_create",
                            content:
                              "{ name: 'nightly-health-check', cron: '0 2 * * *', task_template: 'repo_health_check' }",
                            annotation:
                              "cron record は trigger rule と task template を保存します。",
                          },
                          {
                            type: "system_event",
                            content:
                              "cron_tick -> rule matched -> runtime_task_spawn(name='repo_health_check')",
                            annotation:
                              "時間条件が一致すると、scheduler は runtime task を生成します。",
                          },
                          {
                            type: "tool_result",
                            toolName: "runtime_task_spawn",
                            content:
                              "Queued background runtime task #42 for nightly-health-check",
                            annotation:
                              "実際の作業は background task layer が引き継ぎます。",
                          },
                          {
                            type: "assistant_text",
                            content:
                              "ルールを登録しました。今後は毎日 02:00 に runtime task を起こし、その後の実行は background layer が担当します。",
                            annotation:
                              "教えるべき要点は、trigger 面と execution 面の責務分離です。",
                          },
                        ],
                      },
                      s15: {
                        version: e,
                        title: "Agent Teams",
                        description:
                          "チームメイトは長く存在する役割であり、毎回作り直す一時 subagent ではありません。",
                        steps: [
                          {
                            type: "user_message",
                            content:
                              "主線はあなたが担当して、テスト専任とリファクタ専任の 2 人を置きたいです。",
                            annotation:
                              "必要なのは一回きりの委譲ではなく、継続的に残る teammate です。",
                          },
                          {
                            type: "tool_call",
                            toolName: "spawn_teammate",
                            content:
                              "{ name: 'alice', role: 'test-specialist', prompt: 'Own the failing tests.' }",
                            annotation:
                              "TeammateManager は名前・役割・状態を持つ長期メンバーを作ります。",
                          },
                          {
                            type: "tool_result",
                            toolName: "spawn_teammate",
                            content: "Spawned 'alice' (role: test-specialist)",
                            annotation:
                              "新しい teammate は roster に入り、後続ラウンドでも再利用できます。",
                          },
                          {
                            type: "tool_call",
                            toolName: "send_message",
                            content:
                              "{ to: 'alice', content: '先に retry 系の失敗ケースを確認してください。' }",
                            annotation:
                              "協調は inbox 境界を通して行い、1 本の messages[] を共有しません。",
                          },
                          {
                            type: "assistant_text",
                            content:
                              "テスト担当の teammate をチームへ追加しました。以後は毎回作り直さず、このメンバーへ継続して仕事を振れます。",
                            annotation:
                              "この章の増分は、長期 identity と独立 inbox です。",
                          },
                        ],
                      },
                      s16: {
                        version: e,
                        title: "チームプロトコル",
                        description:
                          "承認や停止のような協調は、自由文ではなく request_id と request record を伴う構造化プロトコルで扱います。",
                        steps: [
                          {
                            type: "user_message",
                            content:
                              "alice が認証境界を本当に触る前に、まず作業計画を私に承認依頼してください。",
                            annotation:
                              "高リスク協調では request / response を構造化する必要があります。",
                          },
                          {
                            type: "tool_call",
                            toolName: "plan_approval",
                            content:
                              "{ request_id: 'req_91', from: 'alice', plan: 'Refactor auth boundary before retries.' }",
                            annotation:
                              "protocol message は request_id と payload を一緒に送ります。",
                          },
                          {
                            type: "system_event",
                            content:
                              "request_record_saved(id=req_91, kind=plan_approval, status=pending)",
                            annotation:
                              "追跡対象は durable request record であり、単なる一時メモではありません。",
                          },
                          {
                            type: "tool_result",
                            toolName: "plan_review",
                            content:
                              "{ request_id: 'req_91', approve: true, feedback: 'Proceed with adapter boundary first.' }",
                            annotation:
                              "response が返ると request 状態が pending から approved へ進みます。",
                          },
                          {
                            type: "assistant_text",
                            content:
                              "この協調には番号と状態が付いたので、承認・拒否・タイムアウトのどれになっても同じ request を追跡できます。",
                            annotation:
                              "protocol 層の新しい中核は request_id と request record です。",
                          },
                        ],
                      },
                      s17: {
                        version: e,
                        title: "自律 Agent",
                        description:
                          "idle な teammate は共有状態を見て自分で仕事を claim し、必要な state を復元してから再開します。",
                        steps: [
                          {
                            type: "system_event",
                            content:
                              "idle_cycle(worker='alice') -> poll inbox + task board",
                            annotation:
                              "自律の入口は魔法ではなく、安定した idle polling です。",
                          },
                          {
                            type: "system_event",
                            content:
                              "claimable_task_found(task='task-payment-adapter', policy='test-specialist may claim retry-related work')",
                            annotation:
                              "self-claim は常に policy 境界の内側でのみ起こります。",
                          },
                          {
                            type: "tool_call",
                            toolName: "claim_task",
                            content:
                              "{ teammate: 'alice', task_id: 'task-payment-adapter' }",
                            annotation:
                              "claim 動作自体を state に残し、複数 worker の衝突を防ぎます。",
                          },
                          {
                            type: "tool_result",
                            toolName: "claim_task",
                            content:
                              "alice claimed task-payment-adapter and resumed prior context",
                            annotation:
                              "再開は task / role / mailbox state を見える形で復元してから行います。",
                          },
                          {
                            type: "assistant_text",
                            content:
                              "alice は新しい指示がなくても後続作業を引き取りましたが、claim policy と team state の範囲内でのみ動いています。",
                            annotation:
                              "この章の本質は、制御された self-claim と self-resume です。",
                          },
                        ],
                      },
                      s18: {
                        version: e,
                        title: "Worktree 分離",
                        description:
                          "task は goal を持ち、worktree はその task が走る execution lane を持ちます。",
                        steps: [
                          {
                            type: "user_message",
                            content:
                              "リファクタ作業は隔離ディレクトリで進めて、主線の変更と混ざらないようにしてください。",
                            annotation:
                              "増えるのは新しい task 種別ではなく、独立した execution lane です。",
                          },
                          {
                            type: "tool_call",
                            toolName: "worktree_create",
                            content:
                              "{ task_id: 'task-auth-migrate', lane: 'wt-auth-migrate' }",
                            annotation:
                              "system は worktree を作り、task あるいは runtime slot と結び付けます。",
                          },
                          {
                            type: "system_event",
                            content:
                              "worktree_event(type=create, task_id=task-auth-migrate, path=.worktrees/wt-auth-migrate)",
                            annotation:
                              "lane の lifecycle event を見える形で残します。",
                          },
                          {
                            type: "tool_result",
                            toolName: "worktree_closeout",
                            content:
                              "{ path: '.worktrees/wt-auth-migrate', keep: true, reason: 'needs follow-up review' }",
                            annotation:
                              "closeout は keep / remove の意味を明示し、単なる終了にしません。",
                          },
                          {
                            type: "assistant_text",
                            content:
                              "この作業は独立した lane に入りました。主線ディレクトリを汚さず進められ、あとで保持するか回収するかも closeout で判断できます。",
                            annotation:
                              "この章の心智は、goal task と isolated lane を分けることです。",
                          },
                        ],
                      },
                      s19: {
                        version: e,
                        title: "MCP と Plugin",
                        description:
                          "外部 capability も native tool と同じく、発見・ルーティング・権限・結果正規化の主線へ戻します。",
                        steps: [
                          {
                            type: "user_message",
                            content:
                              "Figma のデザイン稿からボタン仕様を読んで、今のコンポーネントへ反映してください。",
                            annotation:
                              "外部 capability 接続が必要な典型リクエストです。",
                          },
                          {
                            type: "system_event",
                            content:
                              "capability_router.resolve(['native_tools', 'plugin_registry', 'mcp_servers']) -> mcp:figma.inspect",
                            annotation:
                              "system は統一 capability bus 上で discovery と routing を行います。",
                          },
                          {
                            type: "tool_call",
                            toolName: "mcp.figma.inspect",
                            content:
                              "{ fileId: 'design-123', node: 'PrimaryButton' }",
                            annotation:
                              "外部 MCP capability も標準 capability として呼び出されます。",
                          },
                          {
                            type: "tool_result",
                            toolName: "mcp.figma.inspect",
                            content:
                              "{ padding: '12x18', radius: 10, typography: 'SemiBold 14', states: ['default','hover','disabled'] }",
                            annotation:
                              "remote response は正規化されてから main loop に戻ります。",
                          },
                          {
                            type: "assistant_text",
                            content:
                              "デザイン仕様を取得しました。次はこの制約を現在のボタン実装へマッピングし、既存 UI と整合させます。",
                            annotation:
                              "MCP は外の別世界ではなく、同じ control plane へ接続される能力層です。",
                          },
                        ],
                      },
                    }[e] ?? V(e, a))
                  : ({
                      s07: {
                        version: e,
                        title: "Permission System",
                        description:
                          "Intent passes through a permission gate before it becomes execution.",
                        steps: [
                          {
                            type: "user_message",
                            content:
                              "Delete the whole build directory and regenerate everything.",
                            annotation:
                              "The model is about to propose a destructive action.",
                          },
                          {
                            type: "system_event",
                            content:
                              "permission_check(action=delete, target=build/, risk=high, mode=ask)",
                            annotation:
                              "The raw tool request is normalized into a structured intent first.",
                          },
                          {
                            type: "tool_call",
                            toolName: "request_permission",
                            content:
                              "{ action: 'delete', target: 'build/', reason: 'high-risk filesystem mutation' }",
                            annotation:
                              "High-risk work goes to ask-mode instead of executing immediately.",
                          },
                          {
                            type: "tool_result",
                            toolName: "request_permission",
                            content:
                              "User denied destructive delete. Suggest safer alternative.",
                            annotation:
                              "The denial is written back into the loop as visible state.",
                          },
                          {
                            type: "assistant_text",
                            content:
                              "I will not delete the entire build directory directly. A safer option is to clear generated artifacts or show the exact files first.",
                            annotation:
                              "The model replans from the deny result instead of pretending it succeeded.",
                          },
                        ],
                      },
                      s08: {
                        version: e,
                        title: "Hook System",
                        description:
                          "Lifecycle hooks add side effects around the loop without rewriting the loop.",
                        steps: [
                          {
                            type: "user_message",
                            content:
                              "Fix login-form validation and keep an audit trail of the change.",
                            annotation:
                              "The task needs both execution and side-channel bookkeeping.",
                          },
                          {
                            type: "system_event",
                            content:
                              "emit pre_tool(tool=edit_file, path=ui/login.tsx)",
                            annotation:
                              "The loop emits a normalized lifecycle event before the tool runs.",
                          },
                          {
                            type: "tool_call",
                            toolName: "edit_file",
                            content:
                              "ui/login.tsx\n---\nvalidateEmail(value)\n-> validateEmail(value.trim())",
                            annotation:
                              "The core path still only executes the requested tool.",
                          },
                          {
                            type: "system_event",
                            content:
                              "hook[audit_log].append({ tool: 'edit_file', path: 'ui/login.tsx', status: 'ok' })",
                            annotation:
                              "The audit hook consumes the event without modifying tool code.",
                          },
                          {
                            type: "assistant_text",
                            content:
                              "The validation fix is in place, and the audit channel now contains the change record.",
                            annotation:
                              "Hooks grow the system around the loop instead of invading the loop.",
                          },
                        ],
                      },
                      s09: {
                        version: e,
                        title: "Memory System",
                        description:
                          "Only durable cross-session facts belong in memory.",
                        steps: [
                          {
                            type: "user_message",
                            content: "From now on, prefer pnpm instead of npm.",
                            annotation:
                              "This is durable user preference, not temporary task state.",
                          },
                          {
                            type: "system_event",
                            content:
                              "memory_load(scope=user, keys=['package_manager_preference']) -> none",
                            annotation:
                              "Relevant long-term memory is loaded before prompt assembly.",
                          },
                          {
                            type: "tool_call",
                            toolName: "memory_write",
                            content:
                              "{ key: 'package_manager_preference', value: 'pnpm', reason: 'user explicit preference' }",
                            annotation:
                              "After the task, durable facts are extracted and written back.",
                          },
                          {
                            type: "tool_result",
                            toolName: "memory_write",
                            content:
                              "Stored durable memory: package_manager_preference=pnpm",
                            annotation:
                              "The fact is now available to future sessions.",
                          },
                          {
                            type: "assistant_text",
                            content:
                              "Recorded. I will default to pnpm for future package-manager commands.",
                            annotation:
                              "Memory stores stable facts, not whole conversations.",
                          },
                        ],
                      },
                      s10: {
                        version: e,
                        title: "System Prompt",
                        description:
                          "The system input is assembled from ordered sections instead of one giant hidden string.",
                        steps: [
                          {
                            type: "user_message",
                            content:
                              "Review the implementation risks around payments in this repo.",
                            annotation:
                              "The model needs role policy, workspace state, tools, and memory together.",
                          },
                          {
                            type: "system_event",
                            content:
                              "prompt_build = role_policy + workspace_state + tool_catalog + memory_context + task_focus",
                            annotation:
                              "The prompt pipeline shows which sections make up the final model input.",
                          },
                          {
                            type: "tool_call",
                            toolName: "preview_prompt",
                            content:
                              "[role_policy]\nYou are a coding agent...\n[workspace_state]\nrepo=payments-app\n[tool_catalog]\nread_file, rg, ...",
                            annotation:
                              "This makes the assembled structure visible to the learner.",
                          },
                          {
                            type: "tool_result",
                            toolName: "preview_prompt",
                            content:
                              "Prompt sections assembled successfully (5 sections, 2217 chars)",
                            annotation:
                              "Only after assembly is the final input ready for the model.",
                          },
                          {
                            type: "assistant_text",
                            content:
                              "I will inspect payment boundaries, validation, and failure handling based on the current repo state and tool context.",
                            annotation:
                              "The model behavior comes from a structured input pipeline.",
                          },
                        ],
                      },
                      s11: {
                        version: e,
                        title: "Error Recovery",
                        description:
                          "Recovery branches stay explicit so failures can turn into continued work instead of silent loops.",
                        steps: [
                          {
                            type: "user_message",
                            content: "Run the tests and fix the failing cases.",
                            annotation:
                              "This task commonly triggers tool failures or timeouts.",
                          },
                          {
                            type: "tool_call",
                            toolName: "bash",
                            content: "pytest tests/auth/test_login.py -q",
                            annotation: "The tool runs normally first.",
                          },
                          {
                            type: "tool_result",
                            toolName: "bash",
                            content: "Error: Timeout after 120s",
                            annotation:
                              "The system cannot just swallow the failure.",
                          },
                          {
                            type: "system_event",
                            content:
                              "recovery_branch(reason=timeout, strategy=retry_with_narrow_scope, attempts=1/2)",
                            annotation:
                              "Recovery classifies the reason and records why execution will continue.",
                          },
                          {
                            type: "assistant_text",
                            content:
                              "The full test run timed out. I will retry on the narrower auth subset and use that result to localize the issue.",
                            annotation:
                              "The recovery reason becomes visible state for the next step.",
                          },
                        ],
                      },
                      s12: {
                        version: e,
                        title: "Task System",
                        description:
                          "The task board turns work goals into durable records and uses dependency edges to unlock later work.",
                        steps: [
                          {
                            type: "user_message",
                            content:
                              "Break the payment refactor into a few durable tasks we can keep advancing.",
                            annotation:
                              "This creates durable task records, not just a per-session todo list.",
                          },
                          {
                            type: "tool_call",
                            toolName: "task_create",
                            content:
                              "{ id: 'task-auth-migrate', title: 'Migrate auth layer', blocks: ['task-payment-adapter'] }",
                            annotation:
                              "The task record explicitly declares dependency and unlock edges.",
                          },
                          {
                            type: "tool_result",
                            toolName: "task_create",
                            content:
                              "Created task-auth-migrate (status=pending, blocks=1)",
                            annotation:
                              "The board now knows the work exists and what it is blocking.",
                          },
                          {
                            type: "system_event",
                            content:
                              "task_complete(task-auth-migrate) -> unlock(task-payment-adapter)",
                            annotation:
                              "Completing one node checks dependencies and unlocks downstream work.",
                          },
                          {
                            type: "assistant_text",
                            content:
                              "I am turning the refactor into durable task nodes so the system can keep progressing without relying on conversational memory alone.",
                            annotation:
                              "The teaching focus is the durable graph, not a temporary reminder list.",
                          },
                        ],
                      },
                      s13: {
                        version: e,
                        title: "Background Tasks",
                        description:
                          "Slow commands get a runtime record, full output goes to disk, and notifications carry a preview back on a later turn.",
                        steps: [
                          {
                            type: "user_message",
                            content:
                              "Run the full test suite in the background while we keep organizing the failing module.",
                            annotation:
                              "This is the classic foreground-progress plus background-execution case.",
                          },
                          {
                            type: "tool_call",
                            toolName: "background_run",
                            content:
                              "{ command: 'pytest -q', task_id: 'rt_42' }",
                            annotation:
                              "The loop creates runtime work instead of blocking on the full command.",
                          },
                          {
                            type: "system_event",
                            content:
                              "runtime_task_saved(id=rt_42, status=running, output_file=.runtime-tasks/rt_42.log)",
                            annotation:
                              "The runtime record and full output path are persisted separately from the task goal.",
                          },
                          {
                            type: "system_event",
                            content:
                              "notification_drain -> [bg:rt_42] failed preview='3 tests failing in payments/test_retry.py'",
                            annotation:
                              "Only a preview returns to context; the full log stays on disk.",
                          },
                          {
                            type: "assistant_text",
                            content:
                              "The background run has reported back. I will use the preview to focus the next step and read the full log only if needed.",
                            annotation:
                              "Notifications alert the loop; output files keep the heavy detail.",
                          },
                        ],
                      },
                      s14: {
                        version: e,
                        title: "Cron Scheduler",
                        description:
                          "Time rules trigger runtime work; execution still belongs to the runtime layer.",
                        steps: [
                          {
                            type: "user_message",
                            content:
                              "Run a repo health check every day at 2:00 AM.",
                            annotation:
                              "The user is creating a time trigger, not directly starting one execution.",
                          },
                          {
                            type: "tool_call",
                            toolName: "cron_schedule_create",
                            content:
                              "{ name: 'nightly-health-check', cron: '0 2 * * *', task_template: 'repo_health_check' }",
                            annotation:
                              "Cron stores a rule and a task template.",
                          },
                          {
                            type: "system_event",
                            content:
                              "cron_tick -> rule matched -> runtime_task_spawn(name='repo_health_check')",
                            annotation:
                              "A time hit creates runtime work instead of running the business logic directly.",
                          },
                          {
                            type: "tool_result",
                            toolName: "runtime_task_spawn",
                            content:
                              "Queued background runtime task #42 for nightly-health-check",
                            annotation:
                              "The background runtime takes over the actual execution.",
                          },
                          {
                            type: "assistant_text",
                            content:
                              "The schedule is active. Every day at 02:00 it will spawn a runtime task and let the background layer execute it.",
                            annotation:
                              "The teaching boundary is trigger-time vs execution-time responsibility.",
                          },
                        ],
                      },
                      s15: {
                        version: e,
                        title: "Agent Teams",
                        description:
                          "Teammates are long-lived workers with names, roles, and inboxes, not disposable subagents.",
                        steps: [
                          {
                            type: "user_message",
                            content:
                              "Keep me on the mainline and add one specialist for tests and one for refactors.",
                            annotation:
                              "This requires persistent teammates rather than one-shot delegation.",
                          },
                          {
                            type: "tool_call",
                            toolName: "spawn_teammate",
                            content:
                              "{ name: 'alice', role: 'test-specialist', prompt: 'Own the failing tests.' }",
                            annotation:
                              "The team manager assigns a durable identity and role.",
                          },
                          {
                            type: "tool_result",
                            toolName: "spawn_teammate",
                            content: "Spawned 'alice' (role: test-specialist)",
                            annotation:
                              "The teammate joins the roster and can be reused later.",
                          },
                          {
                            type: "tool_call",
                            toolName: "send_message",
                            content:
                              "{ to: 'alice', content: 'Start with the retry-related failures.' }",
                            annotation:
                              "Coordination travels through inbox boundaries instead of one shared messages[] buffer.",
                          },
                          {
                            type: "assistant_text",
                            content:
                              "The test specialist is now part of the standing team, so I can keep assigning work without recreating a child worker each time.",
                            annotation:
                              "Persistent identity and inboxes are the key chapter boundary.",
                          },
                        ],
                      },
                      s16: {
                        version: e,
                        title: "Team Protocols",
                        description:
                          "Approvals and shutdown flows need request IDs and durable request records, not only free-form messages.",
                        steps: [
                          {
                            type: "user_message",
                            content:
                              "Before alice changes the auth boundary, make her submit a plan for approval.",
                            annotation:
                              "Risky coordination needs a structured request / response flow.",
                          },
                          {
                            type: "tool_call",
                            toolName: "plan_approval",
                            content:
                              "{ request_id: 'req_91', from: 'alice', plan: 'Refactor auth boundary before retries.' }",
                            annotation:
                              "The protocol envelope carries a request_id and payload together.",
                          },
                          {
                            type: "system_event",
                            content:
                              "request_record_saved(id=req_91, kind=plan_approval, status=pending)",
                            annotation:
                              "The durable request record is the real thing being tracked.",
                          },
                          {
                            type: "tool_result",
                            toolName: "plan_review",
                            content:
                              "{ request_id: 'req_91', approve: true, feedback: 'Proceed with adapter boundary first.' }",
                            annotation:
                              "The explicit response moves state from pending to approved.",
                          },
                          {
                            type: "assistant_text",
                            content:
                              "This collaboration now has a stable request record. Future approval, rejection, or timeout can all resolve against the same ID.",
                            annotation:
                              "request_id plus durable state is the actual protocol upgrade.",
                          },
                        ],
                      },
                      s17: {
                        version: e,
                        title: "Autonomous Agents",
                        description:
                          "Workers become autonomous when they can poll for eligible work, claim it, and resume with the right state.",
                        steps: [
                          {
                            type: "system_event",
                            content:
                              "idle_cycle(worker='alice') -> poll inbox + task board",
                            annotation:
                              "Autonomy begins with stable idle polling, not with magic.",
                          },
                          {
                            type: "system_event",
                            content:
                              "claimable_task_found(task='task-payment-adapter', policy='test-specialist may claim retry-related work')",
                            annotation:
                              "Only work allowed by the self-claim policy becomes eligible.",
                          },
                          {
                            type: "tool_call",
                            toolName: "claim_task",
                            content:
                              "{ teammate: 'alice', task_id: 'task-payment-adapter' }",
                            annotation:
                              "The claim action itself writes state so multiple workers do not collide.",
                          },
                          {
                            type: "tool_result",
                            toolName: "claim_task",
                            content:
                              "alice claimed task-payment-adapter and resumed prior context",
                            annotation:
                              "The worker resumes from visible task and role state, not from nowhere.",
                          },
                          {
                            type: "assistant_text",
                            content:
                              "alice has picked up the next step without a new user turn, but still remains bounded by claim rules and team state.",
                            annotation:
                              "Controlled self-claim and self-resume are the important autonomy mechanics.",
                          },
                        ],
                      },
                      s18: {
                        version: e,
                        title: "Worktree Isolation",
                        description:
                          "Tasks get their own execution lanes, run in isolated directories, and return through explicit closeout semantics.",
                        steps: [
                          {
                            type: "user_message",
                            content:
                              "Give the refactor task its own isolated directory so it does not interfere with the mainline.",
                            annotation:
                              "The new object here is an execution lane, not a new task type.",
                          },
                          {
                            type: "tool_call",
                            toolName: "worktree_create",
                            content:
                              "{ task_id: 'task-auth-migrate', lane: 'wt-auth-migrate' }",
                            annotation:
                              "The system allocates a worktree and binds it to the task record.",
                          },
                          {
                            type: "system_event",
                            content:
                              "worktree_event(type=create, task_id=task-auth-migrate, path=.worktrees/wt-auth-migrate)",
                            annotation:
                              "Execution-lane lifecycle events are emitted explicitly.",
                          },
                          {
                            type: "tool_result",
                            toolName: "worktree_closeout",
                            content:
                              "{ path: '.worktrees/wt-auth-migrate', keep: true, reason: 'needs follow-up review' }",
                            annotation:
                              "Closeout decides whether the lane is preserved or reclaimed.",
                          },
                          {
                            type: "assistant_text",
                            content:
                              "That refactor is now running in its own lane, and the closeout record will decide whether the environment stays around for follow-up work.",
                            annotation:
                              "The chapter boundary is task goal vs isolated execution lane.",
                          },
                        ],
                      },
                      s19: {
                        version: e,
                        title: "MCP & Plugin",
                        description:
                          "External capability still follows the same discovery, routing, policy, and write-back path as native tools.",
                        steps: [
                          {
                            type: "user_message",
                            content:
                              "Inspect the button spec from Figma and sync it into the current component library.",
                            annotation:
                              "This requires external capability instead of only local tools.",
                          },
                          {
                            type: "system_event",
                            content:
                              "capability_router.resolve(['native_tools', 'plugin_registry', 'mcp_servers']) -> mcp:figma.inspect",
                            annotation:
                              "The system resolves the request on one shared capability bus.",
                          },
                          {
                            type: "tool_call",
                            toolName: "mcp.figma.inspect",
                            content:
                              "{ fileId: 'design-123', node: 'PrimaryButton' }",
                            annotation:
                              "The external MCP capability is called through the same routing model.",
                          },
                          {
                            type: "tool_result",
                            toolName: "mcp.figma.inspect",
                            content:
                              "{ padding: '12x18', radius: 10, typography: 'SemiBold 14', states: ['default','hover','disabled'] }",
                            annotation:
                              "The remote response is normalized before returning to the loop.",
                          },
                          {
                            type: "assistant_text",
                            content:
                              "I have the design spec. Next I will map those constraints into the current button component implementation.",
                            annotation:
                              "MCP is not a separate universe. It plugs back into the same control plane.",
                          },
                        ],
                      },
                    }[e] ?? V(e, a)),
            ),
            () => {
              t = !1;
            }
          );
        let o = G[e];
        return o
          ? (o().then((o) => {
              t && i({ ...o.default, version: e });
            }),
            () => {
              t = !1;
            })
          : (i(V(e, a)),
            () => {
              t = !1;
            });
      }, [a, e]);
      let d = (function (e) {
        let [t, o] = (0, l.useState)({
            currentIndex: -1,
            isPlaying: !1,
            speed: 1,
          }),
          a = (0, l.useRef)(null),
          s = (0, l.useCallback)(() => {
            a.current && (clearTimeout(a.current), (a.current = null));
          }, []),
          n = (0, l.useCallback)(() => {
            o((t) =>
              t.currentIndex >= e.length - 1
                ? { ...t, isPlaying: !1 }
                : { ...t, currentIndex: t.currentIndex + 1 },
            );
          }, [e.length]),
          i = (0, l.useCallback)(() => {
            o((t) =>
              t.currentIndex >= e.length - 1 ? t : { ...t, isPlaying: !0 },
            );
          }, [e.length]),
          r = (0, l.useCallback)(() => {
            (s(), o((e) => ({ ...e, isPlaying: !1 })));
          }, [s]),
          c = (0, l.useCallback)(() => {
            (s(), o({ currentIndex: -1, isPlaying: !1, speed: t.speed }));
          }, [s, t.speed]),
          d = (0, l.useCallback)((e) => {
            o((t) => ({ ...t, speed: e }));
          }, []);
        return (
          (0, l.useEffect)(
            () => (
              t.isPlaying && t.currentIndex < e.length - 1
                ? (a.current = setTimeout(() => {
                    n();
                  }, 1200 / t.speed))
                : t.isPlaying &&
                  t.currentIndex >= e.length - 1 &&
                  o((e) => ({ ...e, isPlaying: !1 })),
              () => s()
            ),
            [t.isPlaying, t.currentIndex, t.speed, e.length, n, s],
          ),
          {
            currentIndex: t.currentIndex,
            isPlaying: t.isPlaying,
            speed: t.speed,
            visibleSteps: e.slice(0, t.currentIndex + 1),
            totalSteps: e.length,
            isComplete: t.currentIndex >= e.length - 1,
            play: i,
            pause: r,
            stepForward: n,
            reset: c,
            setSpeed: d,
          }
        );
      })(s?.steps ?? []);
      if (
        ((0, l.useEffect)(() => {
          r.current &&
            r.current.scrollTo({
              top: r.current.scrollHeight,
              behavior: "smooth",
            });
        }, [d.visibleSteps.length]),
        !s)
      )
        return (0, t.jsxs)("section", {
          children: [
            (0, t.jsx)("h2", {
              className: "mb-2 text-xl font-semibold",
              children: o("simulator"),
            }),
            (0, t.jsx)("div", {
              className:
                "rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-6 text-sm text-[var(--color-text-secondary)]",
              children:
                "zh" === a
                  ? "正在加载当前章节的模拟场景..."
                  : "ja" === a
                    ? "この章のシミュレーションを読み込んでいます..."
                    : "Loading the simulation scenario for this chapter...",
            }),
          ],
        });
      let m =
        "zh" === a
          ? "点击播放或单步开始"
          : "ja" === a
            ? "再生またはステップで開始"
            : "Press Play or Step to begin";
      return (0, t.jsxs)("section", {
        children: [
          (0, t.jsx)("h2", {
            className: "mb-2 text-xl font-semibold",
            children: o("simulator"),
          }),
          (0, t.jsx)("p", {
            className: "mb-4 text-sm text-[var(--color-text-secondary)]",
            children: s.description,
          }),
          (0, t.jsxs)("div", {
            className:
              "overflow-hidden rounded-xl border border-[var(--color-border)]",
            children: [
              (0, t.jsx)("div", {
                className:
                  "border-b border-[var(--color-border)] bg-zinc-50 px-4 py-3 dark:bg-zinc-900",
                children: (0, t.jsx)(H, {
                  isPlaying: d.isPlaying,
                  isComplete: d.isComplete,
                  currentIndex: d.currentIndex,
                  totalSteps: d.totalSteps,
                  speed: d.speed,
                  onPlay: d.play,
                  onPause: d.pause,
                  onStep: d.stepForward,
                  onReset: d.reset,
                  onSpeedChange: d.setSpeed,
                }),
              }),
              (0, t.jsxs)("div", {
                ref: r,
                className:
                  "flex max-h-[500px] min-h-[200px] flex-col gap-3 overflow-y-auto p-4",
                children: [
                  0 === d.visibleSteps.length &&
                    (0, t.jsx)("div", {
                      className:
                        "flex flex-1 items-center justify-center text-sm text-[var(--color-text-secondary)]",
                      children: m,
                    }),
                  (0, t.jsx)(c.AnimatePresence, {
                    mode: "popLayout",
                    children: d.visibleSteps.map((e, o) =>
                      (0, t.jsx)(Y, { step: e, index: o }, o),
                    ),
                  }),
                ],
              }),
            ],
          }),
        ],
      });
    }
    var Q = e.i(60310),
      J = e.i(85149),
      X = e.i(15754),
      Z = e.i(35648),
      ee = e.i(87486),
      et = e.i(66248),
      eo = e.i(10370);
    let ea = {
        zh: "机制演示",
        en: "Mechanism Walkthrough",
        ja: "メカニズムの実演",
      },
      es = {
        zh: "把这一章真正新增的车道、记录和回流顺序分开看",
        en: "Separate the new lanes, records, and write-back order introduced by this chapter",
        ja: "この章で増えたレーン、レコード、回流順を切り分けて見る",
      },
      en = {
        zh: "中后段最容易拧巴的点，不是名词多，而是多个层同时动起来。先看这张演示图，再进正文，能更快守住“谁在决策、谁在执行、谁在记录、最后怎么回到主循环”。",
        en: "The middle and late chapters become confusing not because they use more terms, but because several layers move at once. Read this walkthrough first to keep straight who decides, who executes, who records state, and how control returns to the main loop.",
        ja: "中盤以降が難しくなるのは用語が増えるからではなく、複数の層が同時に動き始めるからです。先にこの図を見ると、誰が判断し、誰が実行し、誰が記録し、どう主ループへ戻るかを保ちやすくなります。",
      },
      ei = { zh: "系统车道", en: "System Lanes", ja: "システムレーン" },
      er = { zh: "当前主线", en: "Current Mainline", ja: "現在の主線" },
      el = {
        zh: "这一步真正活跃的记录",
        en: "Records Active in This Step",
        ja: "この段階で本当に動くレコード",
      },
      ec = {
        zh: "这一步要守住的边界",
        en: "Boundary to Protect Here",
        ja: "この段階で守るべき境界",
      },
      ed = {
        zh: "最后怎么回到主线",
        en: "How Control Returns to the Mainline",
        ja: "最後にどう主線へ戻るか",
      },
      em = {
        zh: "当前未激活",
        en: "Not active in this step",
        ja: "この段階では未使用",
      },
      eu = {
        core: {
          tint: "from-blue-500/18 via-blue-500/8 to-transparent",
          ring: "ring-blue-500/20",
          soft: "bg-blue-500/10 text-blue-700 dark:text-blue-200",
          pill: "border-blue-300/80 bg-blue-50/90 text-blue-700 dark:border-blue-900/70 dark:bg-blue-950/30 dark:text-blue-200",
          border: "border-blue-200/80 dark:border-blue-900/60",
        },
        hardening: {
          tint: "from-emerald-500/18 via-emerald-500/8 to-transparent",
          ring: "ring-emerald-500/20",
          soft: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-200",
          pill: "border-emerald-300/80 bg-emerald-50/90 text-emerald-700 dark:border-emerald-900/70 dark:bg-emerald-950/30 dark:text-emerald-200",
          border: "border-emerald-200/80 dark:border-emerald-900/60",
        },
        runtime: {
          tint: "from-amber-500/18 via-amber-500/8 to-transparent",
          ring: "ring-amber-500/20",
          soft: "bg-amber-500/10 text-amber-700 dark:text-amber-200",
          pill: "border-amber-300/80 bg-amber-50/90 text-amber-700 dark:border-amber-900/70 dark:bg-amber-950/30 dark:text-amber-200",
          border: "border-amber-200/80 dark:border-amber-900/60",
        },
        platform: {
          tint: "from-rose-500/18 via-rose-500/8 to-transparent",
          ring: "ring-rose-500/20",
          soft: "bg-rose-500/10 text-rose-700 dark:text-rose-200",
          pill: "border-rose-300/80 bg-rose-50/90 text-rose-700 dark:border-rose-900/70 dark:bg-rose-950/30 dark:text-rose-200",
          border: "border-rose-200/80 dark:border-rose-900/60",
        },
      };
    function ep(e, t) {
      return "zh" === e ? t.zh : "ja" === e ? (t.ja ?? t.en) : t.en;
    }
    function eh(e, t, o) {
      return { zh: e, en: t, ja: o };
    }
    let eb = {
      s07: {
        lanes: [
          {
            id: "input",
            label: eh("模型入口", "Model Entry", "モデル入口"),
            note: eh(
              "模型先提出动作意图。",
              "The model proposes an action first.",
              "モデルが先に行動意図を出します。",
            ),
          },
          {
            id: "control",
            label: eh("权限控制面", "Permission Plane", "権限制御面"),
            note: eh(
              "这里决定 allow / ask / deny。",
              "This is where allow / ask / deny is decided.",
              "ここで allow / ask / deny を決めます。",
            ),
          },
          {
            id: "runtime",
            label: eh("执行面", "Execution Plane", "実行面"),
            note: eh(
              "只有放行后才真正触发工具。",
              "Tools run only after approval.",
              "許可されたあとで初めて tool が動きます。",
            ),
          },
          {
            id: "history",
            label: eh("消息回流", "Message Write-back", "メッセージ回流"),
            note: eh(
              "所有结果都要回写给主循环。",
              "Every result must write back to the main loop.",
              "すべての結果は主ループへ回流します。",
            ),
          },
        ],
        nodes: [
          {
            id: "intent",
            lane: "input",
            label: eh("工具意图", "Tool Intent", "tool 意図"),
            detail: eh(
              "模型想执行某个动作。",
              "The model wants to perform an action.",
              "モデルが何かを実行したがっています。",
            ),
          },
          {
            id: "normalize",
            lane: "control",
            label: eh("意图规范化", "Normalize Intent", "意図正規化"),
            detail: eh(
              "先抽出动作、目标和风险。",
              "Extract action, target, and risk first.",
              "行動・対象・危険度を先に抽出します。",
            ),
          },
          {
            id: "policy",
            lane: "control",
            label: eh("规则与模式", "Rules + Mode", "ルールとモード"),
            detail: eh(
              "deny / mode / allow 顺序判断。",
              "Evaluate deny / mode / allow in order.",
              "deny / mode / allow を順番に判定します。",
            ),
          },
          {
            id: "decision",
            lane: "control",
            label: eh("权限决策", "Permission Decision", "権限判断"),
            detail: eh(
              "输出 allow / ask / deny。",
              "Return allow / ask / deny.",
              "allow / ask / deny を返します。",
            ),
          },
          {
            id: "tool",
            lane: "runtime",
            label: eh("实际执行", "Tool Execution", "実行"),
            detail: eh(
              "只有 allow 时才落到工具。",
              "Execution happens only after allow.",
              "allow のときだけ tool 実行へ進みます。",
            ),
          },
          {
            id: "writeback",
            lane: "history",
            label: eh("结构化回写", "Structured Write-back", "構造化回写"),
            detail: eh(
              "拒绝、询问、执行结果都回到主循环。",
              "Deny, ask, or execute results all return to the loop.",
              "拒否・確認・実行結果はすべて主ループへ戻ります。",
            ),
          },
        ],
        records: [
          {
            id: "normalized-intent",
            label: eh(
              "NormalizedIntent",
              "NormalizedIntent",
              "NormalizedIntent",
            ),
            note: eh(
              "供权限层统一判断的对象。",
              "A normalized object the policy layer can inspect.",
              "policy 層が統一的に見られる正規化オブジェクトです。",
            ),
          },
          {
            id: "permission-rule",
            label: eh("PermissionRule", "PermissionRule", "PermissionRule"),
            note: eh(
              "定义匹配条件和行为。",
              "Defines match conditions and behavior.",
              "一致条件と挙動を定義します。",
            ),
          },
          {
            id: "permission-decision",
            label: eh(
              "PermissionDecision",
              "PermissionDecision",
              "PermissionDecision",
            ),
            note: eh(
              "把 allow / ask / deny 带着原因写回。",
              "Writes allow / ask / deny back with a reason.",
              "理由付きで allow / ask / deny を回写します。",
            ),
          },
        ],
        steps: [
          {
            title: eh(
              "先把动作变成可判断对象",
              "Turn the action into a policy object",
              "行動を policy 判定可能な形へ変える",
            ),
            description: eh(
              "权限章第一步不是拦截命令字符串，而是把模型意图翻译成规则层看得懂的统一对象。",
              "The first step is not blocking raw command strings. It is translating model intent into a uniform object the policy layer can understand.",
              "最初にやるのは生の文字列ブロックではなく、モデル意図を policy 層が分かる統一オブジェクトへ翻訳することです。",
            ),
            activeNodes: ["intent", "normalize"],
            activeRecords: ["normalized-intent"],
            boundary: eh(
              "不要直接拿原始 tool call 执行。先规范化，后决策。",
              "Do not execute raw tool calls directly. Normalize first, decide second.",
              "生の tool call をそのまま実行しない。先に正規化し、その後で判断します。",
            ),
            writeBack: eh(
              "规范化结果继续送进权限链，不直接落到工具。",
              "The normalized intent continues into the permission chain, not straight into execution.",
              "正規化結果はそのまま実行へ行かず、permission chain へ進みます。",
            ),
          },
          {
            title: eh(
              "规则和模式一起决定权限",
              "Rules and mode decide together",
              "ルールとモードが一緒に権限を決める",
            ),
            description: eh(
              "deny 规则、模式限制和 allow 规则构成完整权限管道，重点是顺序，不是零散 if。",
              "Deny rules, mode restrictions, and allow rules form one pipeline. The important part is their order, not scattered if statements.",
              "deny rule・mode 制限・allow rule が 1 本の pipeline を作ります。大事なのは零散な if ではなく順序です。",
            ),
            activeNodes: ["normalize", "policy", "decision"],
            activeRecords: ["permission-rule", "permission-decision"],
            boundary: eh(
              "权限系统是独立控制面，不要把判断逻辑拆散到每个工具里。",
              "The permission system is its own control plane. Do not scatter this logic into every tool.",
              "permission system は独立した control plane です。各 tool に散らさないでください。",
            ),
            writeBack: eh(
              "决策结果先形成 PermissionDecision，再决定是否往执行面流动。",
              "PermissionDecision is produced before anything flows to execution.",
              "実行面へ進む前に、まず PermissionDecision が作られます。",
            ),
          },
          {
            title: eh(
              "只有 allow 才触发工具",
              "Only allow reaches execution",
              "allow のときだけ実行へ進む",
            ),
            description: eh(
              "执行面只处理被允许的动作。ask 和 deny 同样是结果，但它们不会落到工具处理器。",
              "The execution plane only handles allowed actions. Ask and deny are also outcomes, but they do not enter the tool handler.",
              "実行面は許可された行動だけを処理します。ask と deny も結果ですが、tool handler へは入りません。",
            ),
            activeNodes: ["decision", "tool"],
            activeRecords: ["permission-decision"],
            boundary: eh(
              "权限层和执行层是两层，不要把询问用户和真正运行工具混成一条路。",
              "Permission and execution are two layers. Do not mix user confirmation with real tool execution.",
              "permission と execution は別層です。ユーザー確認と実行を同じ道にしないでください。",
            ),
            writeBack: eh(
              "allow 通过后才进入工具处理器，工具输出仍要再回写。",
              "Only after allow does execution begin, and tool output still writes back afterward.",
              "allow のあとで初めて tool が動き、その結果もさらに回写されます。",
            ),
          },
          {
            title: eh(
              "所有权限结果都回到主循环",
              "Every permission outcome returns to the loop",
              "あらゆる権限結果が主ループへ戻る",
            ),
            description: eh(
              "教学上最重要的是：拒绝、询问、执行成功，都必须变成模型下一步能看见的事实。",
              "The critical teaching point is that deny, ask, and successful execution all become facts the model can see on the next turn.",
              "拒否・確認・成功のすべてが、次のターンでモデルが見られる事実になることが重要です。",
            ),
            activeNodes: ["decision", "tool", "writeback"],
            activeRecords: ["permission-decision"],
            boundary: eh(
              "不要让权限判断静默消失，否则模型不会知道为什么没执行。",
              "Do not let permission outcomes disappear silently, or the model will not know why something did not run.",
              "permission の結果を黙って消さないこと。そうしないとモデルはなぜ実行されなかったか分かりません。",
            ),
            writeBack: eh(
              "最终回流的是结构化 permission result 或 tool result，它们一起维持下一轮推理。",
              "The loop receives either a structured permission result or a tool result, and both support the next reasoning step.",
              "最終的に戻るのは構造化 permission result か tool result であり、どちらも次の推論を支えます。",
            ),
          },
        ],
      },
      s08: {
        lanes: [
          {
            id: "loop",
            label: eh("主循环", "Main Loop", "主ループ"),
            note: eh(
              "核心状态推进仍留在这里。",
              "Core state progression stays here.",
              "中核の状態遷移はここに残ります。",
            ),
          },
          {
            id: "events",
            label: eh(
              "生命周期事件",
              "Lifecycle Events",
              "ライフサイクルイベント",
            ),
            note: eh(
              "固定时机发出结构化事件。",
              "Structured events are emitted at fixed moments.",
              "固定タイミングで構造化イベントが出ます。",
            ),
          },
          {
            id: "hooks",
            label: eh("Hook 侧车", "Hook Sidecars", "Hook サイドカー"),
            note: eh(
              "审计、追踪、策略副作用挂在这里。",
              "Audit, tracing, and policy side effects live here.",
              "監査・追跡・副作用はここに乗ります。",
            ),
          },
          {
            id: "history",
            label: eh("结果回流", "Result Write-back", "結果回流"),
            note: eh(
              "副作用和主线结果都可回写。",
              "Both side effects and mainline results can write back.",
              "副作用も主線結果も回写できます。",
            ),
          },
        ],
        nodes: [
          {
            id: "advance",
            lane: "loop",
            label: eh("推进主线", "Advance Loop", "主線を進める"),
            detail: eh(
              "循环继续负责主状态。",
              "The loop still owns the main state.",
              "主状態は引き続きループが持ちます。",
            ),
          },
          {
            id: "emit",
            lane: "events",
            label: eh("发事件", "Emit Event", "イベント送出"),
            detail: eh(
              "在 pre_tool / post_tool / on_error 发事件。",
              "Emit events at pre_tool / post_tool / on_error.",
              "pre_tool / post_tool / on_error でイベントを出します。",
            ),
          },
          {
            id: "registry",
            lane: "hooks",
            label: eh("Hook 注册表", "Hook Registry", "Hook レジストリ"),
            detail: eh(
              "统一管理谁来观察。",
              "One registry decides who observes.",
              "誰が観測するかを一元管理します。",
            ),
          },
          {
            id: "audit",
            lane: "hooks",
            label: eh("日志/审计", "Audit / Trace", "監査 / 追跡"),
            detail: eh(
              "旁路能力不侵入主逻辑。",
              "Side effects stay out of the core loop.",
              "副作用は主ロジックへ侵入しません。",
            ),
          },
          {
            id: "tool-path",
            lane: "loop",
            label: eh("核心执行", "Core Execution", "コア実行"),
            detail: eh(
              "主循环照常执行本轮工作。",
              "The main loop still runs the actual work.",
              "主ループは通常どおり本輪の仕事を実行します。",
            ),
          },
          {
            id: "writeback",
            lane: "history",
            label: eh("统一回写", "Unified Write-back", "統一回写"),
            detail: eh(
              "结果与旁路观察都能进入历史。",
              "Results and observations can both enter history.",
              "結果も観測も履歴へ入れます。",
            ),
          },
        ],
        records: [
          {
            id: "hook-event",
            label: eh("HookEvent", "HookEvent", "HookEvent"),
            note: eh(
              "固定字段的事件对象。",
              "A structured event object with stable fields.",
              "安定したフィールドを持つイベントオブジェクトです。",
            ),
          },
          {
            id: "hook-result",
            label: eh("HookResult", "HookResult", "HookResult"),
            note: eh(
              "Hook 处理后的副作用结果。",
              "The side-effect result from a hook.",
              "Hook が返す副作用結果です。",
            ),
          },
          {
            id: "hook-registry",
            label: eh("HookRegistry", "HookRegistry", "HookRegistry"),
            note: eh(
              "统一登记和分发 Hook。",
              "Registers and dispatches hooks centrally.",
              "Hook を一元的に登録・配布します。",
            ),
          },
        ],
        steps: [
          {
            title: eh(
              "先确定事件边界",
              "Define the event boundary first",
              "先にイベント境界を定義する",
            ),
            description: eh(
              "主循环不是随便让外部逻辑插进来，而是在固定时机主动发出 HookEvent。",
              "The loop does not allow random code to jump in. It emits HookEvent at stable moments.",
              "主ループは場当たり的に外部ロジックを差し込むのではなく、固定時点で HookEvent を出します。",
            ),
            activeNodes: ["advance", "emit"],
            activeRecords: ["hook-event"],
            boundary: eh(
              "先定义什么时候能观察，再定义谁来观察。",
              "Define when the loop is observable before deciding who observes it.",
              "誰が観測するかの前に、いつ観測可能かを定義します。",
            ),
            writeBack: eh(
              "事件不是终点，它会把本轮状态送到 Hook 侧车继续处理。",
              "The event is not the endpoint. It hands the current state to sidecar hooks.",
              "イベントは終点ではなく、このターンの状態を sidecar hook へ渡します。",
            ),
          },
          {
            title: eh(
              "Hook 通过注册表挂上去",
              "Hooks attach through a registry",
              "Hook は registry 経由で接続する",
            ),
            description: eh(
              "多个 Hook 可以共享同一事件契约，主循环不需要知道每个 Hook 的内部细节。",
              "Multiple hooks can share the same contract, and the loop does not need to know their internal details.",
              "複数 Hook が同じ契約を共有でき、主ループは各 Hook の中身を知る必要がありません。",
            ),
            activeNodes: ["emit", "registry", "audit"],
            activeRecords: ["hook-event", "hook-registry"],
            boundary: eh(
              "不要把 Hook 写成另一套主循环。它应该观察和补充，而不是接管。",
              "Do not turn hooks into a second main loop. They should observe and extend, not take over.",
              "Hook を第2の主ループにしないでください。観測と補助が役目です。",
            ),
            writeBack: eh(
              "Hook 产出的副作用结果仍然经统一入口回到系统。",
              "Hook side effects still return through a unified entry path.",
              "Hook の副作用結果も統一入口からシステムへ戻ります。",
            ),
          },
          {
            title: eh(
              "主线继续执行，Hook 在旁边观察",
              "The mainline keeps running while hooks observe",
              "主線は進み、Hook は横で観測する",
            ),
            description: eh(
              "Hook 的价值不是阻止主线，而是把审计、追踪、策略副作用和核心执行拆成两条心智线。",
              "Hooks are valuable because they separate auditing, tracing, and policy side effects from the core execution path.",
              "Hook の価値は主線を止めることではなく、監査や追跡をコア実行から分離することです。",
            ),
            activeNodes: ["registry", "audit", "tool-path"],
            activeRecords: ["hook-result"],
            boundary: eh(
              "副作用和主流程必须解耦，否则每个工具都会被日志逻辑污染。",
              "Side effects must stay decoupled from the main flow or every tool gets polluted by observability logic.",
              "副作用と主処理を分離しないと、全 tool が観測ロジックで汚れてしまいます。",
            ),
            writeBack: eh(
              "核心执行结果和 Hook 副作用都汇到统一回写层。",
              "Core execution and hook side effects both converge in one write-back layer.",
              "コア実行結果と Hook 副作用は統一回写層へ集まります。",
            ),
          },
          {
            title: eh(
              "副作用结果也能被下一轮看见",
              "Side effects can be visible to later turns",
              "副作用結果も次のターンで見える",
            ),
            description: eh(
              "一旦需要审计、追踪或修复提示，Hook 产物也应该像主线结果那样成为下一轮可见事实。",
              "When auditing, tracing, or repair hints matter, hook output should become visible facts for later turns just like core results.",
              "監査・追跡・修復ヒントが重要なら、Hook 出力も主線結果と同じく後続ターンで見える事実にすべきです。",
            ),
            activeNodes: ["tool-path", "audit", "writeback"],
            activeRecords: ["hook-result"],
            boundary: eh(
              "Hook 不是只给人类看日志，它也可以给系统留下可消费的旁路信息。",
              "Hooks are not just for human-readable logs. They can also leave machine-consumable side information.",
              "Hook は人間向けログだけではなく、システムが消費できる側路情報も残せます。",
            ),
            writeBack: eh(
              "统一回写后，下一轮既知道主线结果，也知道旁路观察到了什么。",
              "After unified write-back, the next turn can see both the mainline result and what the sidecars observed.",
              "統一回写のあと、次のターンは主線結果と sidecar の観測結果の両方を見られます。",
            ),
          },
        ],
      },
      s09: {
        lanes: [
          {
            id: "turn",
            label: eh("新一轮", "New Turn", "新しいターン"),
            note: eh(
              "当前请求进入系统。",
              "The current request enters the system.",
              "現在のリクエストがシステムへ入ります。",
            ),
          },
          {
            id: "memory",
            label: eh("记忆层", "Memory Layer", "記憶層"),
            note: eh(
              "跨会话事实只在这里保存。",
              "Cross-session facts live here.",
              "会話をまたぐ事実はここに残ります。",
            ),
          },
          {
            id: "prompt",
            label: eh("输入装配", "Prompt Assembly", "入力組み立て"),
            note: eh(
              "相关记忆在这里重新进入当前轮。",
              "Relevant memory re-enters the current turn here.",
              "関連記憶はここで今のターンへ戻ります。",
            ),
          },
          {
            id: "writeback",
            label: eh("提炼回写", "Extraction + Persist", "抽出と保存"),
            note: eh(
              "只有 durable fact 才会写回。",
              "Only durable facts are written back.",
              "durable fact だけが書き戻されます。",
            ),
          },
        ],
        nodes: [
          {
            id: "request",
            lane: "turn",
            label: eh("当前请求", "Current Request", "現在の要求"),
            detail: eh(
              "新任务开始。",
              "A new task begins.",
              "新しい仕事が始まります。",
            ),
          },
          {
            id: "load",
            lane: "memory",
            label: eh("载入相关记忆", "Load Relevant Memory", "関連記憶を読む"),
            detail: eh(
              "只挑和当前任务相关的事实。",
              "Load only the facts relevant to this task.",
              "この仕事に関係する事実だけを読みます。",
            ),
          },
          {
            id: "assemble",
            lane: "prompt",
            label: eh("组装输入", "Assemble Prompt", "入力を組み立てる"),
            detail: eh(
              "把记忆和当前上下文并列放进去。",
              "Place memory beside the live context.",
              "記憶を現在の文脈と並べて入れます。",
            ),
          },
          {
            id: "work",
            lane: "prompt",
            label: eh("完成当前工作", "Do the Work", "現在の仕事を進める"),
            detail: eh(
              "模型和工具继续本轮工作。",
              "The model and tools continue the current work.",
              "モデルと tool がこのターンの仕事を進めます。",
            ),
          },
          {
            id: "extract",
            lane: "writeback",
            label: eh(
              "提炼 durable fact",
              "Extract Durable Facts",
              "durable fact を抽出",
            ),
            detail: eh(
              "不是所有内容都值得记。",
              "Not everything deserves to be remembered.",
              "すべてを覚えるわけではありません。",
            ),
          },
          {
            id: "persist",
            lane: "writeback",
            label: eh("写回记忆库", "Persist Memory", "記憶へ保存"),
            detail: eh(
              "跨会话仍重要的内容才进入 store。",
              "Only facts that still matter across sessions enter the store.",
              "会話をまたいでも重要な内容だけが store に入ります。",
            ),
          },
        ],
        records: [
          {
            id: "memory-entry",
            label: eh("MemoryEntry", "MemoryEntry", "MemoryEntry"),
            note: eh(
              "长期保存的事实条目。",
              "A durable fact entry.",
              "長期保存される事実エントリです。",
            ),
          },
          {
            id: "memory-query",
            label: eh("MemoryQuery", "MemoryQuery", "MemoryQuery"),
            note: eh(
              "决定本轮要读哪些记忆。",
              "Determines which memory to load for this turn.",
              "このターンで読む記憶を決めます。",
            ),
          },
          {
            id: "memory-candidate",
            label: eh("MemoryCandidate", "MemoryCandidate", "MemoryCandidate"),
            note: eh(
              "本轮结束后候选写回事实。",
              "A candidate fact extracted after the turn.",
              "ターン終了後に候補として抽出された事実です。",
            ),
          },
        ],
        steps: [
          {
            title: eh(
              "先读和当前任务有关的记忆",
              "Load only memory relevant to the current task",
              "現在の仕事に関係する記憶だけ読む",
            ),
            description: eh(
              "记忆系统的第一护栏是少而准。不是每次都把整个长期记忆塞回 prompt。",
              "The first guardrail of memory is being selective. You do not dump the entire memory store back into every prompt.",
              "記憶システムの第一ガードレールは少なく正確であることです。毎回すべてを prompt に戻しません。",
            ),
            activeNodes: ["request", "load"],
            activeRecords: ["memory-query", "memory-entry"],
            boundary: eh(
              "长期记忆不是上下文备份，它是本轮按需取回的知识层。",
              "Long-term memory is not a context backup. It is a knowledge layer loaded on demand.",
              "長期記憶は文脈バックアップではなく、必要時だけ戻す知識層です。",
            ),
            writeBack: eh(
              "读到的记忆随后进入输入装配，而不是直接覆盖当前上下文。",
              "Loaded memory proceeds into prompt assembly instead of replacing the live context.",
              "読み込んだ記憶は現在文脈を置き換えず、入力組み立てへ進みます。",
            ),
          },
          {
            title: eh(
              "记忆和当前上下文并列进入输入",
              "Memory and live context enter the prompt side by side",
              "記憶と現在文脈を並列で入力へ入れる",
            ),
            description: eh(
              "messages[] 负责当前过程，memory 负责跨会话事实。真正关键是两者分层，不是谁取代谁。",
              "messages[] carries the live process while memory carries cross-session facts. The key is layering them, not replacing one with the other.",
              "messages[] は現在の過程、memory は会話をまたぐ事実を持ちます。重要なのは置き換えではなく分層です。",
            ),
            activeNodes: ["load", "assemble", "work"],
            activeRecords: ["memory-entry"],
            boundary: eh(
              "记忆不能取代当前上下文，否则模型会失去正在做什么的连贯性。",
              "Memory cannot replace live context, or the model loses continuity about what it is currently doing.",
              "memory が現在文脈を置き換えると、モデルは今何をしているかの連続性を失います。",
            ),
            writeBack: eh(
              "模型完成工作后，才会进入下一步提炼哪些内容值得留下。",
              "Only after the work turn finishes do you ask what deserves to persist.",
              "仕事ターンが終わってから、何を残すべきかを考えます。",
            ),
          },
          {
            title: eh(
              "完成工作后再提炼 durable fact",
              "Extract durable facts only after the work turn",
              "仕事後に durable fact を抽出する",
            ),
            description: eh(
              "写记忆最稳的时机是任务阶段性结束后。这样你才看得见什么是稳定事实，什么只是临时输出。",
              "The safest moment to write memory is after a meaningful work segment completes, when you can tell durable facts from temporary output.",
              "記憶を書き出す最も安定したタイミングは、意味のある仕事区間が終わったあとです。",
            ),
            activeNodes: ["work", "extract"],
            activeRecords: ["memory-candidate"],
            boundary: eh(
              "不是所有模型输出都值得长期保留。先过滤，再决定要不要写入。",
              "Not every model output deserves long-term storage. Filter first, then decide whether to persist.",
              "すべての出力を長期保存しない。先に絞り込みます。",
            ),
            writeBack: eh(
              "提炼出的 candidate 会进入记忆库，而当前轮上下文继续留在 messages[]。",
              "Extracted candidates go to the memory store while the live process stays in messages[].",
              "抽出候補は memory store へ、現在の過程は messages[] に残ります。",
            ),
          },
          {
            title: eh(
              "只有值得跨会话保留的事实才入库",
              "Only cross-session facts enter the memory store",
              "会話をまたいで残す価値のある事実だけ入庫する",
            ),
            description: eh(
              "记忆系统真正教的是取舍。什么值得留下，决定了后续 agent 是更稳还是更乱。",
              "The deepest lesson of memory is selection. What you keep determines whether later sessions become steadier or noisier.",
              "記憶システムの本質は選別です。何を残すかで、次回以降が安定するか騒がしくなるかが決まります。",
            ),
            activeNodes: ["extract", "persist"],
            activeRecords: ["memory-candidate", "memory-entry"],
            boundary: eh(
              "长期记忆只收 durable fact，不收一整段对话流水账。",
              "Long-term memory should store durable facts, not full chat transcripts.",
              "長期記憶は durable fact を保存し、会話の逐語録は保存しません。",
            ),
            writeBack: eh(
              "保存后的 MemoryEntry 会在未来相关任务中被重新装配进输入。",
              "Persisted MemoryEntry can be reloaded into future relevant turns.",
              "保存された MemoryEntry は将来の関連ターンで再び入力へ組み込まれます。",
            ),
          },
        ],
      },
      s10: {
        lanes: [
          {
            id: "policy",
            label: eh("稳定规则", "Stable Policy", "安定ルール"),
            note: eh(
              "长期不变的系统约束。",
              "Long-lived system rules.",
              "長期的に変わらない制約です。",
            ),
          },
          {
            id: "runtime",
            label: eh("运行时状态", "Runtime State", "ランタイム状態"),
            note: eh(
              "当前目录、工具、待办、任务等。",
              "Current workspace, tools, todos, tasks, and more.",
              "現在の workspace、tool、todo、task などです。",
            ),
          },
          {
            id: "assembly",
            label: eh(
              "装配流水线",
              "Assembly Pipeline",
              "組み立てパイプライン",
            ),
            note: eh(
              "决定按什么顺序拼输入。",
              "Decides the assembly order.",
              "どんな順番で入力を組むかを決めます。",
            ),
          },
          {
            id: "loop",
            label: eh("模型可见输入", "Model-Visible Input", "モデル可視入力"),
            note: eh(
              "真正给模型看的只有最后产物。",
              "The model only sees the final assembled input.",
              "モデルが見るのは最終的に組み上がった入力だけです。",
            ),
          },
        ],
        nodes: [
          {
            id: "stable-policy",
            lane: "policy",
            label: eh("角色/底线", "Role + Hard Rules", "役割 / ハードルール"),
            detail: eh(
              "稳定内容单独存在。",
              "Stable content lives in its own layer.",
              "安定内容は独立して置きます。",
            ),
          },
          {
            id: "tools",
            lane: "runtime",
            label: eh("工具信息", "Tool Catalog", "ツール情報"),
            detail: eh(
              "本轮可用工具集。",
              "The tool set available for this turn.",
              "このターンで使える tool 集です。",
            ),
          },
          {
            id: "memory",
            lane: "runtime",
            label: eh("记忆与任务", "Memory + Task State", "記憶と task 状態"),
            detail: eh(
              "动态上下文分块进入。",
              "Dynamic context enters in distinct blocks.",
              "動的文脈が分割された状態で入ります。",
            ),
          },
          {
            id: "assemble",
            lane: "assembly",
            label: eh("PromptBuilder", "PromptBuilder", "PromptBuilder"),
            detail: eh(
              "显式拼装顺序。",
              "Explicit assembly order.",
              "明示的な組み立て順です。",
            ),
          },
          {
            id: "final-input",
            lane: "loop",
            label: eh("最终输入", "Final Input", "最終入力"),
            detail: eh(
              "模型真正看到的单一入口。",
              "The single input the model really sees.",
              "モデルが実際に見る単一の入口です。",
            ),
          },
          {
            id: "response",
            lane: "loop",
            label: eh("模型响应", "Model Response", "モデル応答"),
            detail: eh(
              "下一轮又会回到这条装配链。",
              "The next turn returns to this pipeline again.",
              "次のターンでもこの組み立て列に戻ります。",
            ),
          },
        ],
        records: [
          {
            id: "prompt-parts",
            label: eh("PromptParts", "PromptParts", "PromptParts"),
            note: eh(
              "系统输入的分块容器。",
              "Structured prompt fragments.",
              "system 入力の断片コンテナです。",
            ),
          },
          {
            id: "prompt-builder",
            label: eh("PromptBuilder", "PromptBuilder", "PromptBuilder"),
            note: eh(
              "定义装配顺序。",
              "Defines the prompt assembly order.",
              "組み立て順を定義します。",
            ),
          },
          {
            id: "runtime-context",
            label: eh("RuntimeContext", "RuntimeContext", "RuntimeContext"),
            note: eh(
              "本轮动态注入的上下文。",
              "Dynamic runtime context for the current turn.",
              "このターンで動的注入される文脈です。",
            ),
          },
        ],
        steps: [
          {
            title: eh(
              "先把稳定规则单独拿出来",
              "Pull stable policy into its own layer first",
              "安定ルールを独立層へ出す",
            ),
            description: eh(
              "系统提示词最容易讲糊的地方，是把所有内容揉成一大段字符串。教学上要先拆出稳定规则。",
              "The biggest prompt-teaching mistake is flattening everything into one giant string. Start by separating stable policy.",
              "prompt 教学で最も混乱しやすいのは、全部を巨大な文字列へ潰すことです。まず安定ルールを分離します。",
            ),
            activeNodes: ["stable-policy"],
            activeRecords: ["prompt-parts"],
            boundary: eh(
              "稳定规则和当前任务状态不是一回事，必须分层。",
              "Stable policy and current task state are not the same thing and must stay separate.",
              "安定ルールと現在の task 状態は別物です。",
            ),
            writeBack: eh(
              "稳定规则不会直接被模型消费，它会进入 PromptBuilder 参与最终装配。",
              "Stable policy is not consumed alone; it enters the PromptBuilder for final assembly.",
              "安定ルールは単独消費されず、PromptBuilder で最終組み立てへ入ります。",
            ),
          },
          {
            title: eh(
              "动态状态按块进入 PromptBuilder",
              "Dynamic state enters the PromptBuilder in blocks",
              "動的状態をブロック単位で PromptBuilder へ入れる",
            ),
            description: eh(
              "工具、记忆、待办、错误恢复提示都属于动态片段。重要的是它们要有清楚来源和顺序。",
              "Tools, memory, todos, and recovery hints are dynamic fragments. What matters is that they have clear sources and order.",
              "tool・memory・todo・recovery hint は動的断片です。重要なのは出所と順序が明確であることです。",
            ),
            activeNodes: ["tools", "memory", "assemble"],
            activeRecords: ["runtime-context", "prompt-builder"],
            boundary: eh(
              "不要把动态状态硬拼到稳定规则里，否则后续很难解释清楚哪些东西是临时的。",
              "Do not hardcode dynamic state into stable policy, or you lose the ability to explain what is temporary.",
              "動的状態を安定ルールへ埋め込むと、一時情報がどれか説明しづらくなります。",
            ),
            writeBack: eh(
              "所有动态块按顺序进入 PromptBuilder，形成最终模型输入。",
              "All dynamic blocks flow into the PromptBuilder in order to create the final input.",
              "すべての動的ブロックが順番に PromptBuilder へ入り、最終入力になります。",
            ),
          },
          {
            title: eh(
              "模型真正看到的是最终装配产物",
              "The model sees the assembled product, not the parts",
              "モデルが見るのは最終組み立て結果",
            ),
            description: eh(
              "教学上要让读者意识到：模型不是直接读取工具系统或记忆库，它只看到最终输入。",
              "Readers should understand that the model does not directly inspect the tool system or memory store. It only sees the assembled input.",
              "モデルは tool system や memory store を直接見るのではなく、組み上がった最終入力だけを見ます。",
            ),
            activeNodes: ["assemble", "final-input"],
            activeRecords: ["prompt-builder", "prompt-parts"],
            boundary: eh(
              "输入装配本身就是控制面，因为它决定模型这一轮能看到什么。",
              "Prompt assembly is itself a control plane because it decides what the model can see this turn.",
              "入力組み立て自体が control plane です。モデルがこのターンで何を見られるかを決めるからです。",
            ),
            writeBack: eh(
              "最终输入喂给模型后，系统才得到下一步动作或文本响应。",
              "Only after the final input is built does the system get the model's next action or text response.",
              "最終入力を渡したあとで、モデルの次の行動や応答が返ります。",
            ),
          },
          {
            title: eh(
              "下一轮又回到同一装配管道",
              "The next turn re-enters the same assembly pipeline",
              "次のターンも同じ組み立て経路へ戻る",
            ),
            description: eh(
              "这章真正建立的是输入控制面。每一轮都在重复“取规则、取动态状态、装配、调用模型”这条主线。",
              "This chapter really establishes an input control plane. Every turn repeats the same mainline: gather rules, gather runtime state, assemble, call the model.",
              "この章が作るのは入力 control plane です。毎ターン、ルール収集・動的状態収集・組み立て・モデル呼び出しを繰り返します。",
            ),
            activeNodes: ["final-input", "response", "stable-policy"],
            activeRecords: ["prompt-builder"],
            boundary: eh(
              "Prompt pipeline 不是一次性的字符串拼接，而是会在每轮反复运行的系统流程。",
              "The prompt pipeline is not one-off string concatenation. It is a system flow that runs every turn.",
              "prompt pipeline は一回限りの文字列連結ではなく、毎ターン動くシステム流程です。",
            ),
            writeBack: eh(
              "模型响应会更新当前状态，然后再次进入 PromptBuilder 所在的装配链。",
              "The model response updates the live state and then re-enters the same prompt-building chain.",
              "モデル応答は現在状態を更新し、その後また同じ prompt-building chain に戻ります。",
            ),
          },
        ],
      },
      s11: {
        lanes: [
          {
            id: "runtime",
            label: eh("执行结果", "Execution Result", "実行結果"),
            note: eh(
              "本轮执行到了成功或失败。",
              "The current execution finishes in success or failure.",
              "この実行は成功か失敗で一区切りします。",
            ),
          },
          {
            id: "recovery",
            label: eh("恢复分支", "Recovery Branch", "回復分岐"),
            note: eh(
              "失败后要分类再处理。",
              "Failures must be classified before recovery.",
              "失敗は分類してから回復します。",
            ),
          },
          {
            id: "state",
            label: eh("续行状态", "Continuation State", "続行状態"),
            note: eh(
              "继续的原因要写清。",
              "The reason for continuing must be explicit.",
              "なぜ続行するかを明示します。",
            ),
          },
          {
            id: "loop",
            label: eh("主循环", "Main Loop", "主ループ"),
            note: eh(
              "恢复后才能决定继续还是结束。",
              "Only after recovery can the loop continue or stop.",
              "回復後に続行か終了かを決めます。",
            ),
          },
        ],
        nodes: [
          {
            id: "result",
            lane: "runtime",
            label: eh("工具结果", "Tool Result", "tool 結果"),
            detail: eh(
              "成功与失败都从这里开始。",
              "Both success and failure start here.",
              "成功も失敗もここから始まります。",
            ),
          },
          {
            id: "detect",
            lane: "recovery",
            label: eh("发现异常", "Detect Failure", "失敗検知"),
            detail: eh(
              "先看这是不是恢复分支。",
              "First decide whether this is a recovery path.",
              "まず回復分岐かどうかを見ます。",
            ),
          },
          {
            id: "classify",
            lane: "recovery",
            label: eh("分类原因", "Classify Reason", "理由分類"),
            detail: eh(
              "权限、超时、环境缺失等不能混成一类。",
              "Permission, timeout, and missing environment errors should not be one bucket.",
              "権限・タイムアウト・環境欠如を一括りにしません。",
            ),
          },
          {
            id: "branch",
            lane: "recovery",
            label: eh("选择恢复分支", "Choose Recovery Branch", "回復分岐選択"),
            detail: eh(
              "retry / fallback / ask / stop。",
              "retry / fallback / ask / stop.",
              "retry / fallback / ask / stop を選びます。",
            ),
          },
          {
            id: "reason",
            lane: "state",
            label: eh(
              "写明续行原因",
              "Write Continuation Reason",
              "続行理由を書く",
            ),
            detail: eh(
              "下一轮必须知道为什么继续。",
              "The next turn must know why it is continuing.",
              "次のターンはなぜ続行するかを知る必要があります。",
            ),
          },
          {
            id: "continue",
            lane: "loop",
            label: eh("继续或结束", "Continue or Stop", "続行か終了"),
            detail: eh(
              "恢复分支完成后才决定下一步。",
              "Only after recovery do you choose the next step.",
              "回復後に次の一歩を決めます。",
            ),
          },
        ],
        records: [
          {
            id: "error-event",
            label: eh("ErrorEvent", "ErrorEvent", "ErrorEvent"),
            note: eh(
              "记录本次失败发生了什么。",
              "Captures what failed this time.",
              "今回何が失敗したかを記録します。",
            ),
          },
          {
            id: "recovery-state",
            label: eh("RecoveryState", "RecoveryState", "RecoveryState"),
            note: eh(
              "当前处于哪条恢复分支。",
              "Tracks the current recovery branch.",
              "どの回復分岐にいるかを追跡します。",
            ),
          },
          {
            id: "transition-reason",
            label: eh(
              "TransitionReason",
              "TransitionReason",
              "TransitionReason",
            ),
            note: eh(
              "为什么继续、重试或停止。",
              "Explains why the system continues, retries, or stops.",
              "なぜ続行・再試行・停止するかを示します。",
            ),
          },
        ],
        steps: [
          {
            title: eh(
              "先确认这是不是恢复分支",
              "First confirm whether this is a recovery path",
              "まず回復分岐か確認する",
            ),
            description: eh(
              "错误恢复不是永远存在，它只在失败发生时接管。第一步是把失败从普通结果里分出来。",
              "Recovery is not always active. It only takes over when failure happens, so first separate failures from ordinary results.",
              "回復は常時動くわけではありません。失敗時だけ主導するので、まず通常結果と分けます。",
            ),
            activeNodes: ["result", "detect"],
            activeRecords: ["error-event"],
            boundary: eh(
              "不要把所有工具结果都扔进统一 retry 逻辑。先确认是不是错误。",
              "Do not dump every tool result into one retry branch. First confirm whether it is actually a failure.",
              "すべての tool 結果を一律 retry に入れないでください。まず失敗か確認します。",
            ),
            writeBack: eh(
              "一旦确认失败，控制流转向恢复层而不是继续假装成功。",
              "Once failure is confirmed, control moves into recovery instead of pretending the turn succeeded.",
              "失敗が確認されたら、成功したふりをせず recovery 層へ移ります。",
            ),
          },
          {
            title: eh(
              "错误要先分类再恢复",
              "Classify failures before recovering",
              "失敗は分類してから回復する",
            ),
            description: eh(
              "权限拒绝、超时、环境缺失、写冲突的恢复策略不同，所以恢复前一定先分类。",
              "Permission denials, timeouts, missing dependencies, and write conflicts recover differently, so classification must come first.",
              "権限拒否・タイムアウト・依存欠如・書き込み競合は回復方法が違うため、まず分類します。",
            ),
            activeNodes: ["detect", "classify", "branch"],
            activeRecords: ["error-event", "recovery-state"],
            boundary: eh(
              "恢复稳定性的来源不是多重 try/except，而是分类足够清楚。",
              "Recovery becomes stable not through more try/except blocks, but through clear classification.",
              "回復が安定するのは try/except の数ではなく、分類が明確だからです。",
            ),
            writeBack: eh(
              "分类后的 RecoveryState 决定接下来走 retry、fallback、ask 还是 stop。",
              "RecoveryState determines whether the next branch is retry, fallback, ask, or stop.",
              "分類後の RecoveryState が retry / fallback / ask / stop を決めます。",
            ),
          },
          {
            title: eh(
              "恢复动作要带着理由继续",
              "Recovery continues with an explicit reason",
              "回復後は理由付きで続行する",
            ),
            description: eh(
              "真正关键的点在于：系统不只是继续了，而是知道自己为什么继续。",
              "The key point is not that the system continues, but that it knows why it is continuing.",
              "本当に重要なのは、system がただ続くことではなく、なぜ続くのかを自分で分かっていることです。",
            ),
            activeNodes: ["branch", "reason"],
            activeRecords: ["recovery-state", "transition-reason"],
            boundary: eh(
              "retry、fallback、ask 都应该显式写成 TransitionReason，而不是静默吞掉。",
              "retry, fallback, and ask should all be written as TransitionReason instead of silently swallowed.",
              "retry・fallback・ask は黙って飲み込まず、TransitionReason として明示します。",
            ),
            writeBack: eh(
              "恢复原因进入续行状态，供下一轮推理理解当前分支。",
              "The recovery reason becomes visible state for the next reasoning step.",
              "回復理由は見える状態となり、次の推論が今の分岐を理解できるようにします。",
            ),
          },
          {
            title: eh(
              "只有写明原因后，主循环才能稳定继续",
              "The main loop resumes safely only after the reason is written",
              "理由を書いてから主ループが安全に再開する",
            ),
            description: eh(
              "恢复系统的终点不是“又试一次”，而是把恢复后的当前状态重新变成主循环可消费的事实。",
              "The endpoint of recovery is not “try again.” It is turning the recovered branch into visible state the main loop can consume.",
              "回復の終点は『もう一度試す』ではなく、回復後の状態を主ループが消費できる事実へ戻すことです。",
            ),
            activeNodes: ["reason", "continue"],
            activeRecords: ["transition-reason"],
            boundary: eh(
              "没有续行原因，下一轮会不知道自己为什么还在这条分支上。",
              "Without a continuation reason, the next turn will not know why it is still on this branch.",
              "続行理由がないと、次のターンはなぜこの分岐にいるのか分かりません。",
            ),
            writeBack: eh(
              "主循环看到 TransitionReason 后，才能按当前恢复状态继续、降级或结束。",
              "Once the main loop sees TransitionReason, it can continue, degrade, or stop coherently.",
              "主ループが TransitionReason を見ることで、続行・降格・終了を筋道立てて選べます。",
            ),
          },
        ],
      },
      s12: {
        lanes: [
          {
            id: "input",
            label: eh("目标入口", "Goal Entry", "目標入口"),
            note: eh(
              "一个更大的目标进入系统。",
              "A larger goal enters the system.",
              "より大きな目標がシステムへ入ります。",
            ),
          },
          {
            id: "board",
            label: eh("任务板", "Task Board", "タスクボード"),
            note: eh(
              "这里保存 durable work graph。",
              "The durable work graph lives here.",
              "durable work graph はここにあります。",
            ),
          },
          {
            id: "records",
            label: eh("记录层", "Record Layer", "レコード層"),
            note: eh(
              "任务、依赖和状态都必须显式。",
              "Tasks, dependencies, and status must be explicit.",
              "task・依存・状態を明示します。",
            ),
          },
          {
            id: "return",
            label: eh("回流顺序", "Return Order", "回流順"),
            note: eh(
              "完成一个节点后如何解锁后继。",
              "How finishing one node unlocks the next.",
              "1 つ完了したあとでどう次を解放するかです。",
            ),
          },
        ],
        nodes: [
          {
            id: "goal",
            lane: "input",
            label: eh("目标拆分", "Split Goal", "目標分解"),
            detail: eh(
              "把大任务拆成多个 durable node。",
              "Split a large goal into durable work nodes.",
              "大きな目標を durable node へ分解します。",
            ),
          },
          {
            id: "board",
            lane: "board",
            label: eh("任务板登记", "Register on Board", "ボード登録"),
            detail: eh(
              "任务先成为记录，再考虑执行。",
              "A task becomes a record before it becomes execution.",
              "task はまず record になります。",
            ),
          },
          {
            id: "edges",
            lane: "records",
            label: eh("依赖边", "Dependency Edges", "依存エッジ"),
            detail: eh(
              "blockedBy / blocks 决定谁先谁后。",
              "blockedBy / blocks decide ordering.",
              "blockedBy / blocks が順序を決めます。",
            ),
          },
          {
            id: "status",
            lane: "records",
            label: eh("任务状态", "Task Status", "task 状態"),
            detail: eh(
              "pending / blocked / done 必须可见。",
              "pending / blocked / done must stay visible.",
              "pending / blocked / done を見える状態にします。",
            ),
          },
          {
            id: "complete",
            lane: "return",
            label: eh("完成当前节点", "Complete Node", "現在ノード完了"),
            detail: eh(
              "一个节点完成后才检查后继。",
              "Only after completion do you inspect downstream work.",
              "完了後に後続を確認します。",
            ),
          },
          {
            id: "unlock",
            lane: "return",
            label: eh("解锁后续任务", "Unlock Downstream", "後続解放"),
            detail: eh(
              "任务板根据依赖关系更新资格。",
              "The board updates eligibility from dependency state.",
              "ボードが依存状態から実行資格を更新します。",
            ),
          },
        ],
        records: [
          {
            id: "task-record",
            label: eh("TaskRecord", "TaskRecord", "TaskRecord"),
            note: eh(
              "durable task 节点本体。",
              "The durable task node itself.",
              "durable task node 本体です。",
            ),
          },
          {
            id: "blocked-by",
            label: eh("blockedBy", "blockedBy", "blockedBy"),
            note: eh(
              "当前节点还被谁卡住。",
              "Which upstream work still blocks this node.",
              "どの上流作業がこの node を止めているかです。",
            ),
          },
          {
            id: "blocks",
            label: eh("blocks", "blocks", "blocks"),
            note: eh(
              "这个节点完成后会放行谁。",
              "Which downstream nodes this task unlocks.",
              "この node 完了後に誰を解放するかです。",
            ),
          },
          {
            id: "task-status",
            label: eh("status", "status", "status"),
            note: eh(
              "任务板上的可见状态。",
              "The visible board state for a task.",
              "ボード上で見える task 状態です。",
            ),
          },
        ],
        steps: [
          {
            title: eh(
              "先把目标变成 durable task node",
              "Turn the goal into durable task nodes first",
              "目標を durable task node へ変える",
            ),
            description: eh(
              "这一章真正新增的是任务记录本体，而不是后台线程。任务先是 durable work graph 上的节点。",
              "The real addition in this chapter is the task record itself, not a background thread. A task is first a node in a durable work graph.",
              "この章で増える本体は background thread ではなく task record です。task は durable work graph の node から始まります。",
            ),
            activeNodes: ["goal", "board"],
            activeRecords: ["task-record"],
            boundary: eh(
              "现在讲的是目标记录，不是执行槽位。不要提前把后台执行混进来。",
              "This chapter is about goal records, not execution slots. Do not mix background execution in too early.",
              "ここで扱うのは goal record であり execution slot ではありません。",
            ),
            writeBack: eh(
              "目标进入任务板后，系统才知道自己未来有哪些 durable work 要推进。",
              "Once the goal enters the board, the system knows what durable work exists to be advanced later.",
              "目標が task board に入ることで、将来進める durable work が見えるようになります。",
            ),
          },
          {
            title: eh(
              "依赖边把任务排成工作图",
              "Dependency edges turn tasks into a work graph",
              "依存エッジが task を work graph にする",
            ),
            description: eh(
              "blockedBy 和 blocks 是任务系统真正的骨架，它们决定为什么一个节点现在不能开始。",
              "blockedBy and blocks are the true skeleton of the task system. They explain why a node cannot start yet.",
              "blockedBy と blocks は task system の骨格であり、なぜまだ始められないかを説明します。",
            ),
            activeNodes: ["board", "edges", "status"],
            activeRecords: [
              "task-record",
              "blocked-by",
              "blocks",
              "task-status",
            ],
            boundary: eh(
              "没有显式依赖边，任务板就只是一份更大的 todo list。",
              "Without explicit dependency edges, the board is just a larger todo list.",
              "明示的な依存エッジがなければ、task board は大きい todo list にすぎません。",
            ),
            writeBack: eh(
              "依赖关系和状态一起写在任务板里，为后续解锁逻辑做准备。",
              "Dependency state is written into the board alongside status so unlock logic can run later.",
              "依存状態と status を task board に書き込み、後続の unlock logic を準備します。",
            ),
          },
          {
            title: eh(
              "完成一个节点后检查谁被放行",
              "After one node completes, check who becomes eligible",
              "1 つ完了したあとで誰が実行可能になるかを見る",
            ),
            description: eh(
              "任务系统的运行感来自‘完成一个节点以后，后继节点为什么突然能开始’。这一步必须显式。",
              "The runtime feel of tasks comes from explicitly showing why a downstream node becomes eligible after one node completes.",
              "task system の実感は『1 つ終わるとなぜ次が始められるか』を明示することから生まれます。",
            ),
            activeNodes: ["status", "complete", "unlock"],
            activeRecords: ["task-status", "blocked-by", "blocks"],
            boundary: eh(
              "不要把完成和解锁写成隐式副作用。读者必须看见状态是怎么变的。",
              "Do not hide completion and unlock as implicit side effects. Readers need to see how state changes.",
              "完了と解放を暗黙副作用にしないでください。状態変化を見せる必要があります。",
            ),
            writeBack: eh(
              "任务板重新计算依赖后，新的 eligible task 会浮到下一步工作入口。",
              "After the board recomputes dependencies, newly eligible tasks rise into the next work entry point.",
              "依存再計算のあと、新しく eligible になった task が次の仕事入口に上がります。",
            ),
          },
          {
            title: eh(
              "任务板把下一步工作重新送回主线",
              "The task board sends the next unit of work back to the mainline",
              "task board が次の仕事を主線へ戻す",
            ),
            description: eh(
              "教学上最关键的是让读者看到：任务系统不是静态表格，它会持续把新的可做工作重新送回系统主线。",
              "The important teaching point is that the task board is not a static table. It continuously sends newly eligible work back into the mainline.",
              "重要なのは、task board が静的な表ではなく、新しく可能になった仕事を主線へ返し続けることです。",
            ),
            activeNodes: ["board", "unlock", "goal"],
            activeRecords: ["task-record", "task-status"],
            boundary: eh(
              "任务板负责描述和解锁工作，不负责直接执行工作。",
              "The task board describes and unlocks work. It does not execute the work itself.",
              "task board は仕事を記述し解放しますが、直接実行はしません。",
            ),
            writeBack: eh(
              "被解锁的任务重新变成系统下一段主线要推进的目标。",
              "Unlocked tasks become the next mainline goals the system should push forward.",
              "解放された task が次の主線目標になります。",
            ),
          },
        ],
      },
      s13: {
        lanes: [
          {
            id: "board",
            label: eh("任务板", "Task Board", "タスクボード"),
            note: eh(
              "目标任务仍留在这里。",
              "Goal tasks remain here.",
              "goal task はここに残ります。",
            ),
          },
          {
            id: "runtime",
            label: eh("运行槽位", "Runtime Slot", "実行スロット"),
            note: eh(
              "正在跑的那一份工作独立存在。",
              "Live execution exists in its own slot.",
              "実行中の仕事は独立した slot にあります。",
            ),
          },
          {
            id: "output",
            label: eh("输出分层", "Output Layer", "出力層"),
            note: eh(
              "preview 和全文分层保存。",
              "Preview and full output are saved separately.",
              "preview と全文を分けて保存します。",
            ),
          },
          {
            id: "notify",
            label: eh("通知回流", "Notification Return", "通知回流"),
            note: eh(
              "结果在未来某轮再回到主循环。",
              "Results return on a later turn.",
              "結果は後続のターンで戻ります。",
            ),
          },
        ],
        nodes: [
          {
            id: "goal-task",
            lane: "board",
            label: eh("目标任务", "Goal Task", "goal task"),
            detail: eh(
              "durable 目标仍在任务板。",
              "The durable goal stays on the board.",
              "durable な目標は board に残ります。",
            ),
          },
          {
            id: "spawn-runtime",
            lane: "runtime",
            label: eh(
              "生成运行记录",
              "Spawn Runtime Record",
              "runtime record 生成",
            ),
            detail: eh(
              "为这次执行创建独立记录。",
              "Create a separate record for this execution attempt.",
              "今回の実行のために独立 record を作ります。",
            ),
          },
          {
            id: "background-run",
            lane: "runtime",
            label: eh("后台执行", "Run in Background", "バックグラウンド実行"),
            detail: eh(
              "慢工作不再阻塞前台循环。",
              "Slow work stops blocking the foreground loop.",
              "遅い仕事が前景ループを塞がなくなります。",
            ),
          },
          {
            id: "preview",
            lane: "output",
            label: eh("结果预览", "Result Preview", "結果 preview"),
            detail: eh(
              "通知里只放可读摘要。",
              "Only a readable summary goes into notifications.",
              "通知には読める要約だけを入れます。",
            ),
          },
          {
            id: "full-output",
            lane: "output",
            label: eh("完整输出文件", "Full Output File", "完全出力ファイル"),
            detail: eh(
              "长输出写文件，不撑爆 prompt。",
              "Long output goes to disk instead of bloating the prompt.",
              "長い出力は disk へ書き、prompt を膨らませません。",
            ),
          },
          {
            id: "notification",
            lane: "notify",
            label: eh("通知写回", "Write Notification", "通知回写"),
            detail: eh(
              "下一轮前再注入主循环。",
              "Inject it into the main loop on a later turn.",
              "後続ターンで主ループへ注入します。",
            ),
          },
        ],
        records: [
          {
            id: "runtime-task",
            label: eh(
              "RuntimeTaskRecord",
              "RuntimeTaskRecord",
              "RuntimeTaskRecord",
            ),
            note: eh(
              "描述这次执行本身。",
              "Describes this specific execution.",
              "この実行そのものを表します。",
            ),
          },
          {
            id: "notification-record",
            label: eh("Notification", "Notification", "Notification"),
            note: eh(
              "把结果带回前台循环的桥。",
              "The bridge that brings results back to the foreground loop.",
              "結果を前景ループへ戻す橋です。",
            ),
          },
          {
            id: "output-file",
            label: eh("output_file", "output_file", "output_file"),
            note: eh(
              "存放完整输出内容。",
              "Stores the full output.",
              "完全な出力を保存します。",
            ),
          },
        ],
        steps: [
          {
            title: eh(
              "目标任务和运行记录先分开",
              "Separate the goal task from the runtime record first",
              "goal task と runtime record を先に分ける",
            ),
            description: eh(
              "后台任务章真正新增的不是另一种 task，而是一层专门描述‘这次执行本身’的 runtime record。",
              "The chapter does not add a second kind of task. It adds a runtime record dedicated to this execution attempt.",
              "この章で増えるのは別種の task ではなく、『今回の実行そのもの』を記述する runtime record です。",
            ),
            activeNodes: ["goal-task", "spawn-runtime"],
            activeRecords: ["runtime-task"],
            boundary: eh(
              "目标任务记录‘要做什么’，运行记录记录‘这次怎么跑’。两者不能混。",
              "The goal task records what should be done, while the runtime record records how this attempt is running. They should not be merged.",
              "goal task は『何をするか』、runtime record は『今回どう走るか』を持ちます。混ぜません。",
            ),
            writeBack: eh(
              "生成 RuntimeTaskRecord 后，前台循环就可以先继续，慢任务进入后台车道。",
              "Once the RuntimeTaskRecord exists, the foreground loop can continue while the slow task enters a background lane.",
              "RuntimeTaskRecord ができたら、前景ループは先へ進み、遅い仕事は背景レーンへ移れます。",
            ),
          },
          {
            title: eh(
              "慢工作在后台槽位执行",
              "Slow work runs inside the background slot",
              "遅い仕事は background slot で走る",
            ),
            description: eh(
              "并行的不是第二个主循环，而是等待和执行这件事本身。主循环没有消失。",
              "What runs in parallel is the waiting/execution work itself, not a second main loop. The main loop still exists.",
              "並列になるのは待ち時間と実行そのものであり、第2の主ループではありません。",
            ),
            activeNodes: ["spawn-runtime", "background-run"],
            activeRecords: ["runtime-task"],
            boundary: eh(
              "后台执行不等于后台思考。不要把它误讲成另一个完整 agent。",
              "Background execution does not mean a second background thinker. Do not teach it as another full agent.",
              "バックグラウンド実行は、別の思考 agent が生まれたことではありません。",
            ),
            writeBack: eh(
              "后台槽位完成后，不直接改 messages[]，而是先生成输出和通知。",
              "When the background slot finishes, it does not edit messages[] directly. It writes output and notifications first.",
              "背景 slot は終わっても messages[] を直接触らず、まず出力と通知を作ります。",
            ),
          },
          {
            title: eh(
              "预览和全文必须分层保存",
              "Preview and full output must be stored separately",
              "preview と全文を分層保存する",
            ),
            description: eh(
              "真正稳的设计不是把大段后台输出塞回 prompt，而是只把 preview 带回前台，把全文落盘。",
              "The stable design is not to stuff huge background output back into the prompt, but to return only a preview while persisting the full output.",
              "安定した設計は巨大出力を prompt に戻すことではなく、preview だけ返して全文は保存することです。",
            ),
            activeNodes: ["background-run", "preview", "full-output"],
            activeRecords: ["runtime-task", "output-file"],
            boundary: eh(
              "通知负责告诉主循环‘有结果了’，不负责承载全部结果内容。",
              "Notifications should tell the main loop that work finished, not carry the entire output payload.",
              "通知は『結果が出た』ことを伝え、全文を背負いません。",
            ),
            writeBack: eh(
              "preview 进入 Notification，全文进入 output_file，二者在未来按需重连。",
              "The preview goes into Notification, the full text goes into output_file, and they reconnect later on demand.",
              "preview は Notification へ、全文は output_file へ入り、必要時だけ再接続します。",
            ),
          },
          {
            title: eh(
              "通知在下一轮前把结果接回主循环",
              "Notifications reconnect the result on a later turn",
              "通知が後続ターンで結果を主ループへ戻す",
            ),
            description: eh(
              "后台结果之所以不拧巴，是因为它通过 Notification 这座桥，重新以‘本轮可见事实’的形式返回。",
              "Background results stay understandable because they return through Notification as visible facts for a later turn.",
              "背景結果が分かりやすいのは、Notification という橋を通って後続ターンの可視事実として戻るからです。",
            ),
            activeNodes: ["preview", "notification", "goal-task"],
            activeRecords: ["notification-record", "runtime-task"],
            boundary: eh(
              "后台线程不要直接篡改模型状态，统一回流时机要留在前台控制面。",
              "Background workers should not mutate model state directly. The write-back moment belongs to the foreground control plane.",
              "背景 worker がモデル状態を直接書き換えないこと。回流タイミングは前景 control plane に残します。",
            ),
            writeBack: eh(
              "下一轮注入 Notification 后，主循环再决定要不要去读完整输出文件。",
              "After injecting Notification on a later turn, the main loop decides whether it needs to read the full output file.",
              "後続ターンで Notification を注入したあと、主ループが全文ファイルを読むかどうかを決めます。",
            ),
          },
        ],
      },
      s14: {
        lanes: [
          {
            id: "clock",
            label: eh("时间触发", "Time Trigger", "時間トリガ"),
            note: eh(
              "时间第一次成为启动源。",
              "Time becomes a trigger source.",
              "時間が起動源になります。",
            ),
          },
          {
            id: "schedule",
            label: eh("调度规则", "Schedule Rules", "スケジュールルール"),
            note: eh(
              "这里只决定是否命中。",
              "This layer only decides whether a rule matched.",
              "ここはヒット判定だけを行います。",
            ),
          },
          {
            id: "runtime",
            label: eh("运行时接力", "Runtime Handoff", "ランタイム受け渡し"),
            note: eh(
              "命中后仍然创建 runtime work。",
              "A match still creates runtime work.",
              "ヒット後も runtime work を作ります。",
            ),
          },
          {
            id: "return",
            label: eh("事件回流", "Event Return", "イベント回流"),
            note: eh(
              "调度结果也要被系统看见。",
              "Schedule outcomes should also remain visible.",
              "スケジュール結果もシステムから見えるようにします。",
            ),
          },
        ],
        nodes: [
          {
            id: "tick",
            lane: "clock",
            label: eh("Cron Tick", "Cron Tick", "Cron Tick"),
            detail: eh(
              "定期检查时间规则。",
              "Periodically check schedule rules.",
              "定期的にルールを確認します。",
            ),
          },
          {
            id: "match",
            lane: "schedule",
            label: eh("规则命中?", "Rule Match?", "ルール一致?"),
            detail: eh(
              "时间只负责判断要不要启动。",
              "Time only decides whether work should start.",
              "時間は起動可否だけを決めます。",
            ),
          },
          {
            id: "schedule-record",
            lane: "schedule",
            label: eh("调度记录", "Schedule Record", "schedule record"),
            detail: eh(
              "描述何时、按什么规则触发。",
              "Describes when and why work was triggered.",
              "いつどのルールで起動したかを表します。",
            ),
          },
          {
            id: "spawn",
            lane: "runtime",
            label: eh(
              "创建运行任务",
              "Create Runtime Task",
              "runtime task 作成",
            ),
            detail: eh(
              "命中后仍生成 runtime task。",
              "A matching schedule still creates a runtime task.",
              "一致後も runtime task を作ります。",
            ),
          },
          {
            id: "background",
            lane: "runtime",
            label: eh(
              "交给后台运行时",
              "Hand Off to Background Runtime",
              "背景 runtime へ渡す",
            ),
            detail: eh(
              "执行仍由后台任务层负责。",
              "Execution is still owned by the runtime layer.",
              "実行は引き続き runtime 層が担います。",
            ),
          },
          {
            id: "notify",
            lane: "return",
            label: eh(
              "调度事件回写",
              "Write Schedule Event",
              "schedule event 回写",
            ),
            detail: eh(
              "系统要知道这次工作是被时间触发的。",
              "The system should know this work came from a schedule.",
              "この仕事が時間トリガで始まったと分かる必要があります。",
            ),
          },
        ],
        records: [
          {
            id: "schedule-rule",
            label: eh("ScheduleRecord", "ScheduleRecord", "ScheduleRecord"),
            note: eh(
              "保存时间规则和触发目标。",
              "Stores the schedule rule and target work.",
              "時間ルールと起動対象を保存します。",
            ),
          },
          {
            id: "runtime-task",
            label: eh(
              "RuntimeTaskRecord",
              "RuntimeTaskRecord",
              "RuntimeTaskRecord",
            ),
            note: eh(
              "真正执行的那一份工作。",
              "The runtime record for actual execution.",
              "実際に動く仕事の runtime record です。",
            ),
          },
          {
            id: "schedule-event",
            label: eh("ScheduleEvent", "ScheduleEvent", "ScheduleEvent"),
            note: eh(
              "记录本次时间触发已经发生。",
              "Captures that a schedule trigger fired.",
              "今回 schedule trigger が起きたことを記録します。",
            ),
          },
        ],
        steps: [
          {
            title: eh(
              "时间先命中规则，不直接执行",
              "Time matches rules before anything executes",
              "時間はまずルール一致を判定し、直接実行しない",
            ),
            description: eh(
              "Cron 章节真正想建立的是‘时间只是启动源’，所以第一步只判断规则有没有命中。",
              "The core idea of cron is that time is only a trigger source, so the first step is rule matching, not execution.",
              "cron の核心は『時間は起動源にすぎない』ことです。最初にやるのは実行ではなくルール一致判定です。",
            ),
            activeNodes: ["tick", "match", "schedule-record"],
            activeRecords: ["schedule-rule"],
            boundary: eh(
              "不要把时间线程误讲成执行线程。调度层先只决定要不要启动。",
              "Do not confuse a timing loop with an execution loop. The schedule layer first decides only whether to trigger work.",
              "時間ループを実行ループと混同しないでください。schedule 層は起動可否だけを決めます。",
            ),
            writeBack: eh(
              "一旦规则命中，控制流才会去创建真正的 runtime task。",
              "Only after a rule matches does control move toward creating real runtime work.",
              "ルール一致のあとで初めて runtime task 作成へ進みます。",
            ),
          },
          {
            title: eh(
              "命中后生成 runtime work，而不是自己执行",
              "A match creates runtime work instead of executing by itself",
              "一致後は自分で実行せず runtime work を作る",
            ),
            description: eh(
              "时间触发的工作和用户触发的工作，最终都应该收敛到同一 runtime task 模型。",
              "Work triggered by time should converge into the same runtime task model as user-triggered work.",
              "時間トリガ仕事もユーザートリガ仕事も、最終的には同じ runtime task model に収束すべきです。",
            ),
            activeNodes: ["match", "spawn"],
            activeRecords: ["schedule-rule", "runtime-task"],
            boundary: eh(
              "调度器只管触发，不管执行细节。否则 schedule 和 runtime 会混成一团。",
              "The scheduler owns triggering, not runtime execution detail. Otherwise schedule and runtime blur together.",
              "scheduler は trigger を持ち、実行詳細は持ちません。そうしないと schedule と runtime が混ざります。",
            ),
            writeBack: eh(
              "创建好的 RuntimeTaskRecord 会被交给后台运行时继续处理。",
              "The created RuntimeTaskRecord is handed to the background runtime for actual execution.",
              "作成された RuntimeTaskRecord は背景 runtime へ渡されます。",
            ),
          },
          {
            title: eh(
              "执行仍由后台运行时负责",
              "Execution still belongs to the background runtime",
              "実行は引き続き背景 runtime が担う",
            ),
            description: eh(
              "Cron 不需要重复发明执行模型。命中后的工作直接交给 s13 那层 runtime slot 去跑。",
              "Cron does not need a second execution model. Triggered work hands off to the same background runtime introduced in s13.",
              "cron は第2の実行モデルを発明しません。起動後の仕事は s13 の background runtime へ渡します。",
            ),
            activeNodes: ["spawn", "background"],
            activeRecords: ["runtime-task"],
            boundary: eh(
              "Cron 不是后台槽位；后台槽位才真正持有执行生命周期。",
              "Cron is not the background slot. The slot owns the execution lifecycle.",
              "cron は background slot ではありません。実行ライフサイクルは slot が持ちます。",
            ),
            writeBack: eh(
              "运行时完成后，再把‘这是一次时间触发工作’的事实回写给系统。",
              "After runtime execution completes, the system still writes back the fact that this work came from a schedule.",
              "runtime 実行後も『これは schedule 起動の仕事だった』という事実をシステムへ返します。",
            ),
          },
          {
            title: eh(
              "系统要看见这次工作来自时间触发",
              "The system should see that this work came from a schedule",
              "この仕事が時間トリガ由来だと見えるようにする",
            ),
            description: eh(
              "时间触发不是隐形来源。它应该形成可见的 ScheduleEvent，让系统理解为什么这个任务会在此时出现。",
              "A schedule trigger should not be invisible. It should become a visible ScheduleEvent so the system knows why this work appeared now.",
              "schedule trigger は見えない起源にしません。見える ScheduleEvent にして、なぜ今この仕事が現れたかを理解できるようにします。",
            ),
            activeNodes: ["schedule-record", "notify"],
            activeRecords: ["schedule-event", "schedule-rule"],
            boundary: eh(
              "如果不写回触发来源，后面的 agent 很容易不知道任务为什么会突然出现。",
              "If the trigger source is not written back, later agents may not understand why the task suddenly appeared.",
              "起動源を書き戻さないと、後続 agent はなぜ突然 task が現れたか分からなくなります。",
            ),
            writeBack: eh(
              "ScheduleEvent 把时间来源重新接回系统主线，供后续任务板和通知层继续理解。",
              "ScheduleEvent reconnects time as a visible source for later task-board and notification logic.",
              "ScheduleEvent が時間起源を主線へ戻し、後続の task board や通知層が理解できるようにします。",
            ),
          },
        ],
      },
      s15: {
        lanes: [
          {
            id: "lead",
            label: eh("Lead 编排者", "Lead Orchestrator", "Lead 編成者"),
            note: eh(
              "由它生成 roster 并分配工作。",
              "It creates the roster and assigns work.",
              "roster を作り、仕事を割り当てます。",
            ),
          },
          {
            id: "roster",
            label: eh(
              "团队身份层",
              "Team Identity Layer",
              "チーム identity 層",
            ),
            note: eh(
              "长期存在的 teammate 从这里开始。",
              "Persistent teammates begin here.",
              "長寿命 teammate はここから始まります。",
            ),
          },
          {
            id: "mailbox",
            label: eh(
              "邮箱协作",
              "Mailbox Collaboration",
              "メールボックス協調",
            ),
            note: eh(
              "不是共用一份 messages[]。",
              "The team does not share one messages[] buffer.",
              "1 つの messages[] を共有しません。",
            ),
          },
          {
            id: "workers",
            label: eh("独立执行线", "Independent Worker Lines", "独立実行線"),
            note: eh(
              "每个队友沿自己的车道执行。",
              "Each teammate runs on its own line.",
              "各 teammate が自分の実行線を持ちます。",
            ),
          },
        ],
        nodes: [
          {
            id: "lead",
            lane: "lead",
            label: eh("Lead", "Lead", "Lead"),
            detail: eh(
              "负责看全局并分配角色。",
              "Owns the global picture and assignment.",
              "全体像と割り当てを持ちます。",
            ),
          },
          {
            id: "roster",
            lane: "roster",
            label: eh("TeamRoster", "TeamRoster", "TeamRoster"),
            detail: eh(
              "列出长期存在的 teammates。",
              "Lists persistent teammates.",
              "長寿命 teammate を列挙します。",
            ),
          },
          {
            id: "teammates",
            lane: "roster",
            label: eh("Teammates", "Teammates", "Teammates"),
            detail: eh(
              "每个都有自己的身份和职责。",
              "Each has its own identity and responsibility.",
              "各自が固有の identity と責務を持ちます。",
            ),
          },
          {
            id: "mail",
            lane: "mailbox",
            label: eh("投递信件", "Deliver Message", "メッセージ配送"),
            detail: eh(
              "通过 envelope 发任务，不靠共享上下文。",
              "Send work via envelopes instead of shared context.",
              "共有文脈ではなく envelope 経由で仕事を送ります。",
            ),
          },
          {
            id: "inbox",
            lane: "mailbox",
            label: eh("独立 Inbox", "Independent Inbox", "独立 Inbox"),
            detail: eh(
              "每个队友只看自己的收件箱。",
              "Each teammate watches its own inbox.",
              "各 teammate は自分の inbox を見ます。",
            ),
          },
          {
            id: "worker-run",
            lane: "workers",
            label: eh("队友执行", "Teammate Execution", "teammate 実行"),
            detail: eh(
              "不同执行线可以反复接活。",
              "Worker lines can receive repeat work over time.",
              "worker line は繰り返し仕事を受けられます。",
            ),
          },
          {
            id: "reply",
            lane: "workers",
            label: eh(
              "回信或继续协作",
              "Reply or Continue",
              "返信または継続協調",
            ),
            detail: eh(
              "结果可以回给 Lead 或别的队友。",
              "Results can return to the Lead or other teammates.",
              "結果は Lead や他 teammate に戻せます。",
            ),
          },
        ],
        records: [
          {
            id: "team-member",
            label: eh("TeamMember", "TeamMember", "TeamMember"),
            note: eh(
              "长期身份、角色和状态。",
              "Persistent identity, role, and status.",
              "長寿命の identity・role・status を持ちます。",
            ),
          },
          {
            id: "message-envelope",
            label: eh("MessageEnvelope", "MessageEnvelope", "MessageEnvelope"),
            note: eh(
              "队友之间传递任务和回应的壳。",
              "The envelope used to pass work and replies.",
              "仕事や返信を渡す外殻です。",
            ),
          },
          {
            id: "inbox-record",
            label: eh("Inbox", "Inbox", "Inbox"),
            note: eh(
              "每个 teammate 的独立消息入口。",
              "Each teammate's independent message entry.",
              "各 teammate の独立メッセージ入口です。",
            ),
          },
        ],
        steps: [
          {
            title: eh(
              "先让队友成为长期身份",
              "Make teammates persistent identities first",
              "まず teammate を長寿命 identity にする",
            ),
            description: eh(
              "Agent Teams 这一章的关键不是‘多开几个模型调用’，而是先建立能长期存在的 teammate 身份层。",
              "The key lesson is not “more model calls,” but persistent teammate identities that survive beyond a single subtask.",
              "要点は『モデル呼び出しを増やすこと』ではなく、1 回きりで終わらない teammate identity を作ることです。",
            ),
            activeNodes: ["lead", "roster", "teammates"],
            activeRecords: ["team-member"],
            boundary: eh(
              "teammate 不是换了名字的 subagent。它得能长期存在、重复接活。",
              "A teammate is not a renamed subagent. It must persist and take repeated work.",
              "teammate は名前を変えた subagent ではありません。継続存在し、繰り返し仕事を受けます。",
            ),
            writeBack: eh(
              "Lead 生成 roster 后，系统才第一次拥有长期存在的多角色结构。",
              "Once the Lead builds the roster, the system gains its first persistent multi-role structure.",
              "Lead が roster を作ることで、システムは初めて長寿命の多役割構造を持ちます。",
            ),
          },
          {
            title: eh(
              "协作通过邮箱而不是共享上下文",
              "Collaboration runs through mailboxes, not shared context",
              "協調は共有文脈ではなく mailbox で行う",
            ),
            description: eh(
              "真正清晰的团队协作依赖独立 inbox 和结构化 envelope，而不是大家共用一份 messages[]。",
              "Clear team collaboration depends on independent inboxes and structured envelopes, not one shared messages[] buffer.",
              "明快なチーム協調は独立 inbox と構造化 envelope に依存し、共有 messages[] には依存しません。",
            ),
            activeNodes: ["teammates", "mail", "inbox"],
            activeRecords: ["message-envelope", "inbox-record"],
            boundary: eh(
              "如果所有队友都看同一份上下文，协作边界会很快混乱。",
              "If every teammate reads the same context buffer, collaboration boundaries become blurry fast.",
              "全 teammate が同じ文脈を読むと、協調境界はすぐ曖昧になります。",
            ),
            writeBack: eh(
              "任务通过 MessageEnvelope 投递进各自 Inbox，每个队友按自己的节奏取件。",
              "Work enters each Inbox via MessageEnvelope so teammates can process it independently.",
              "仕事は MessageEnvelope で各 Inbox に入り、各 teammate が独立に取り出します。",
            ),
          },
          {
            title: eh(
              "队友沿各自执行线推进工作",
              "Teammates advance work along their own lines",
              "teammate は各自の実行線で仕事を進める",
            ),
            description: eh(
              "团队价值来自长期分工。每个 teammate 都有自己的执行线，而不是每次都回到 Lead 重新推理一遍。",
              "Team value comes from durable specialization. Each teammate has its own execution line instead of bouncing all work back to the Lead.",
              "チーム価値は持続的な分業から生まれます。各 teammate は独自の実行線を持ちます。",
            ),
            activeNodes: ["inbox", "worker-run"],
            activeRecords: ["team-member", "inbox-record"],
            boundary: eh(
              "Lead 负责编排，不等于 Lead 亲自执行所有细节。",
              "The Lead orchestrates, but that does not mean it executes every detail itself.",
              "Lead は編成を担いますが、細部をすべて自分で実行するわけではありません。",
            ),
            writeBack: eh(
              "队友消费 inbox 后，在自己的执行线中推进工作，再产出回信或后续消息。",
              "After consuming inbox messages, teammates advance work on their own lines and then emit replies or follow-up messages.",
              "Inbox を消費した teammate は自分の実行線で仕事を進め、返信や次のメッセージを出します。",
            ),
          },
          {
            title: eh(
              "结果可以回给 Lead，也可以继续队友协作",
              "Results can return to the Lead or continue peer collaboration",
              "結果は Lead に戻ることも、隊友間で続くこともある",
            ),
            description: eh(
              "一旦团队身份和邮箱成立，协作就不再是单向的‘Lead 发任务，队友做完就结束’，而是可以持续往复。",
              "Once identity and mailboxes exist, collaboration stops being a single one-way delegation. It can continue as a durable exchange.",
              "identity と mailbox が成立すると、協調は一方向の委譲ではなく、継続的な往復になります。",
            ),
            activeNodes: ["worker-run", "reply", "lead"],
            activeRecords: ["message-envelope", "team-member"],
            boundary: eh(
              "团队系统的结束条件不只是‘任务完成’，还包括‘结果该回给谁继续处理’。",
              "A team flow is not finished only when work is done, but also when the result is routed back to the right owner.",
              "チームフローは『仕事完了』だけで終わらず、『結果を誰へ戻すか』も含みます。",
            ),
            writeBack: eh(
              "回信进入下一段编排，Lead 或别的 teammate 再根据结果决定后续协作。",
              "Replies enter the next orchestration step so the Lead or another teammate can decide what happens next.",
              "返信が次の編成段階に入り、Lead や別 teammate が次を決めます。",
            ),
          },
        ],
      },
      s16: {
        lanes: [
          {
            id: "request",
            label: eh("协议请求", "Protocol Request", "プロトコル要求"),
            note: eh(
              "重要协作先变成结构化请求。",
              "Important coordination becomes a structured request first.",
              "重要な協調はまず構造化要求になります。",
            ),
          },
          {
            id: "record",
            label: eh("请求记录", "Request Record", "要求レコード"),
            note: eh(
              "状态要能被持续追踪。",
              "State must stay traceable over time.",
              "状態を継続追跡できるようにします。",
            ),
          },
          {
            id: "response",
            label: eh("明确响应", "Explicit Response", "明示応答"),
            note: eh(
              "批准、拒绝、超时都要可见。",
              "Approve, reject, and timeout must stay visible.",
              "承認・拒否・タイムアウトを見えるようにします。",
            ),
          },
          {
            id: "team",
            label: eh("团队继续协作", "Team Continues", "チーム継続"),
            note: eh(
              "有了协议后，协作才真正稳。",
              "Shared protocols stabilize the team.",
              "共有 protocol がチームを安定させます。",
            ),
          },
        ],
        nodes: [
          {
            id: "envelope",
            lane: "request",
            label: eh("协议外壳", "Protocol Envelope", "protocol envelope"),
            detail: eh(
              "type / from / to / request_id / payload。",
              "type / from / to / request_id / payload.",
              "type / from / to / request_id / payload を持ちます。",
            ),
          },
          {
            id: "request-id",
            lane: "request",
            label: eh("request_id", "request_id", "request_id"),
            detail: eh(
              "把同一次请求和响应串起来。",
              "Correlates a request with its response.",
              "要求と応答を結びつけます。",
            ),
          },
          {
            id: "request-record",
            lane: "record",
            label: eh(
              "落盘请求记录",
              "Persist Request Record",
              "request record 保存",
            ),
            detail: eh(
              "状态必须 durable，不只在内存里。",
              "State must be durable, not just in memory.",
              "状態は memory だけでなく durable である必要があります。",
            ),
          },
          {
            id: "pending",
            lane: "record",
            label: eh("Pending 状态", "Pending State", "Pending 状態"),
            detail: eh(
              "等待响应期间状态也清楚可见。",
              "The waiting state stays visible too.",
              "待機中の状態も見えるようにします。",
            ),
          },
          {
            id: "response",
            lane: "response",
            label: eh(
              "批准/拒绝/过期",
              "Approve / Reject / Expire",
              "承認 / 拒否 / 期限切れ",
            ),
            detail: eh(
              "协议响应不是自由文本。",
              "Protocol responses are not free-form chat.",
              "protocol 応答は自由文ではありません。",
            ),
          },
          {
            id: "update",
            lane: "team",
            label: eh(
              "更新请求状态",
              "Update Request State",
              "request 状態更新",
            ),
            detail: eh(
              "团队依据结构化状态继续。",
              "The team continues based on structured status.",
              "チームは構造化状態に基づいて続行します。",
            ),
          },
        ],
        records: [
          {
            id: "protocol-envelope",
            label: eh(
              "ProtocolEnvelope",
              "ProtocolEnvelope",
              "ProtocolEnvelope",
            ),
            note: eh(
              "团队协议消息的统一壳。",
              "The shared envelope for protocol messages.",
              "protocol message の共通外殻です。",
            ),
          },
          {
            id: "request-record",
            label: eh("RequestRecord", "RequestRecord", "RequestRecord"),
            note: eh(
              "保存一次协议请求的整个生命周期。",
              "Stores the lifecycle of a protocol request.",
              "protocol request のライフサイクルを保存します。",
            ),
          },
          {
            id: "request-id",
            label: eh("request_id", "request_id", "request_id"),
            note: eh(
              "在请求和响应之间做关联。",
              "Correlates requests and responses.",
              "要求と応答を関連づけます。",
            ),
          },
        ],
        steps: [
          {
            title: eh(
              "重要协作先被包成协议请求",
              "Important coordination is wrapped into a protocol request first",
              "重要協調を先に protocol request に包む",
            ),
            description: eh(
              "协议章的第一护栏是：重要协作不再只靠自由文本，而是先拥有固定 envelope。",
              "The first guardrail of protocols is that important coordination no longer relies on free-form text. It gets a fixed envelope first.",
              "protocol 章の第一ガードレールは、重要協調が自由文ではなく固定 envelope を持つことです。",
            ),
            activeNodes: ["envelope", "request-id"],
            activeRecords: ["protocol-envelope", "request-id"],
            boundary: eh(
              "‘正式一点的聊天’还不是协议。协议要先有固定字段。",
              "“More formal chat” is still not a protocol. A protocol needs fixed fields first.",
              "『少し丁寧な会話』は protocol ではありません。固定フィールドが必要です。",
            ),
            writeBack: eh(
              "结构化请求带着 request_id 进入 durable request record。",
              "The structured request, together with its request_id, enters a durable request record.",
              "構造化要求は request_id とともに durable request record へ入ります。",
            ),
          },
          {
            title: eh(
              "请求状态必须落盘可追踪",
              "Request state must persist durably and remain traceable",
              "request 状態は durable に保存し追跡可能であるべき",
            ),
            description: eh(
              "真正稳定的团队协议，不是临时内存里的标记，而是 durable RequestRecord。",
              "Stable team protocols depend on durable RequestRecord, not temporary in-memory flags.",
              "安定した team protocol は一時 memory flag ではなく durable RequestRecord に依存します。",
            ),
            activeNodes: ["request-id", "request-record", "pending"],
            activeRecords: ["request-record", "request-id"],
            boundary: eh(
              "如果请求状态不 durable，审批、接力和恢复都会失去依据。",
              "If request state is not durable, approval, handoff, and recovery all lose their ground truth.",
              "request 状態が durable でないと、承認・引き継ぎ・回復の根拠が失われます。",
            ),
            writeBack: eh(
              "一旦 RequestRecord 进入 pending，系统就能跨轮次继续等待、催促或恢复。",
              "Once a RequestRecord enters pending, the system can wait, remind, or recover across turns.",
              "RequestRecord が pending に入ると、ターンをまたいで待機・催促・回復できます。",
            ),
          },
          {
            title: eh(
              "响应必须是显式状态，而不是自由聊天",
              "Responses must be explicit state transitions, not free chat",
              "応答は自由会話ではなく明示状態遷移にする",
            ),
            description: eh(
              "批准、拒绝、过期的核心价值在于状态迁移可见，而不是语言本身多好看。",
              "Approve, reject, and expire matter because the state transition is visible, not because the language sounds more formal.",
              "承認・拒否・期限切れの価値は、状態遷移が見えることであって、文面が丁寧なことではありません。",
            ),
            activeNodes: ["pending", "response"],
            activeRecords: ["request-record"],
            boundary: eh(
              "协议响应要优先表达状态，不要先沉迷于消息文案。",
              "Protocol responses must express state first; message wording comes second.",
              "protocol 応答はまず状態を表し、文面はその後です。",
            ),
            writeBack: eh(
              "响应会更新 RequestRecord，团队后续协作都以这个状态为依据。",
              "Responses update the RequestRecord, and later coordination uses that state as truth.",
              "応答は RequestRecord を更新し、以後の協調はその状態を真実として使います。",
            ),
          },
          {
            title: eh(
              "团队根据协议状态继续协作",
              "The team continues based on protocol state",
              "チームは protocol 状態に基づいて協調を続ける",
            ),
            description: eh(
              "协议的终点不是发出一条消息，而是团队后续每一步都能基于同一个请求状态继续行动。",
              "The endpoint of protocol is not sending a message. It is enabling every later coordination step to use the same request state.",
              "protocol の終点はメッセージ送信ではなく、その後の各段階が同じ request state に基づいて動けることです。",
            ),
            activeNodes: ["response", "update"],
            activeRecords: ["request-record", "protocol-envelope"],
            boundary: eh(
              "协议系统真正管理的是状态机，而不是聊天内容。",
              "The protocol system really manages a state machine, not the chat text itself.",
              "protocol system が本当に管理しているのは状態機械であり、会話文そのものではありません。",
            ),
            writeBack: eh(
              "更新后的 RequestRecord 成为团队下一轮协作、恢复和审批的共同依据。",
              "The updated RequestRecord becomes shared ground truth for later coordination, recovery, and approval.",
              "更新後の RequestRecord が次の協調・回復・承認の共通根拠になります。",
            ),
          },
        ],
      },
      s17: {
        lanes: [
          {
            id: "idle",
            label: eh("空闲巡检", "Idle Scan", "アイドル巡回"),
            note: eh(
              "自治从空闲时还能找工作开始。",
              "Autonomy begins when idle workers keep looking for work.",
              "自律は idle worker が仕事を探し続けるところから始まります。",
            ),
          },
          {
            id: "claim",
            label: eh("认领规则", "Claim Policy", "claim ルール"),
            note: eh(
              "不是任何工作都能自领。",
              "Not every task can be self-claimed.",
              "何でも self-claim できるわけではありません。",
            ),
          },
          {
            id: "resume",
            label: eh("恢复上下文", "Resume Context", "再開文脈"),
            note: eh(
              "认领后还要恢复正确身份。",
              "After claiming, the worker must resume the right identity and context.",
              "claim 後に正しい identity と文脈へ戻る必要があります。",
            ),
          },
          {
            id: "return",
            label: eh("状态回写", "State Write-back", "状態回写"),
            note: eh(
              "自治行为也要留下可见状态。",
              "Autonomous behavior still leaves visible state.",
              "自律動作も見える状態を残します。",
            ),
          },
        ],
        nodes: [
          {
            id: "idle-worker",
            lane: "idle",
            label: eh("空闲队友", "Idle Teammate", "idle teammate"),
            detail: eh(
              "没有新指令时也会继续检查。",
              "Keeps checking even without new instructions.",
              "新しい指示がなくても確認を続けます。",
            ),
          },
          {
            id: "scan",
            lane: "idle",
            label: eh(
              "巡检 inbox / task board",
              "Scan Inbox / Task Board",
              "Inbox / Task Board を巡回",
            ),
            detail: eh(
              "自治入口从这一步开始。",
              "Autonomy begins with this scan.",
              "自律の入口はこの巡回から始まります。",
            ),
          },
          {
            id: "policy",
            lane: "claim",
            label: eh("claim policy", "Claim Policy", "claim policy"),
            detail: eh(
              "按角色、资格和占用状态判断能否接活。",
              "Role, eligibility, and occupancy decide whether work can be claimed.",
              "役割・資格・占有状態で claim 可否を決めます。",
            ),
          },
          {
            id: "claim",
            lane: "claim",
            label: eh("认领工作", "Claim Work", "仕事を claim"),
            detail: eh(
              "自领工作时也要生成显式事件。",
              "Self-claiming should still generate explicit events.",
              "self-claim でも明示イベントを作ります。",
            ),
          },
          {
            id: "resume",
            lane: "resume",
            label: eh(
              "恢复身份与上下文",
              "Resume Identity + Context",
              "identity と文脈を再開",
            ),
            detail: eh(
              "恢复 mailbox、task、role-aware context。",
              "Restore mailbox, task, and role-aware context.",
              "mailbox・task・role-aware context を戻します。",
            ),
          },
          {
            id: "execute",
            lane: "resume",
            label: eh("继续执行", "Continue Execution", "実行継続"),
            detail: eh(
              "认领后沿正确车道继续工作。",
              "After claiming, work continues on the right lane.",
              "claim 後に正しい lane で仕事を続けます。",
            ),
          },
          {
            id: "writeback",
            lane: "return",
            label: eh(
              "回写 claim / resume 状态",
              "Write Back Claim / Resume State",
              "claim / resume 状態を回写",
            ),
            detail: eh(
              "自治过程也必须可见。",
              "Autonomous progress must stay visible too.",
              "自律過程も見える必要があります。",
            ),
          },
        ],
        records: [
          {
            id: "claim-event",
            label: eh("ClaimEvent", "ClaimEvent", "ClaimEvent"),
            note: eh(
              "记录谁认领了哪份工作。",
              "Records who claimed which work item.",
              "誰が何を claim したかを記録します。",
            ),
          },
          {
            id: "runtime-task",
            label: eh(
              "RuntimeTaskState",
              "RuntimeTaskState",
              "RuntimeTaskState",
            ),
            note: eh(
              "执行槽位仍然独立存在。",
              "The execution slot still exists independently.",
              "execution slot は引き続き独立しています。",
            ),
          },
          {
            id: "identity-context",
            label: eh("IdentityContext", "IdentityContext", "IdentityContext"),
            note: eh(
              "恢复时要重新注入角色化身份。",
              "Role identity must be re-injected when resuming.",
              "再開時に役割 identity を再注入します。",
            ),
          },
        ],
        steps: [
          {
            title: eh(
              "自治从空闲巡检开始",
              "Autonomy starts with idle scanning",
              "自律は idle scan から始まる",
            ),
            description: eh(
              "自治不是神秘地‘自己会想’，而是空闲队友在没有新指令时，仍会去巡检 inbox 和 task board。",
              "Autonomy is not mysterious self-thinking. It begins when idle teammates keep scanning inboxes and task boards even without new instructions.",
              "自律は神秘的な『自分で考える』ことではなく、新しい指示がなくても inbox と task board を見に行くことから始まります。",
            ),
            activeNodes: ["idle-worker", "scan"],
            activeRecords: [],
            boundary: eh(
              "没有 idle 巡检，自治就不会发生；系统只会在被点名时行动。",
              "Without idle scanning, autonomy never starts. The system acts only when explicitly called.",
              "idle scan がなければ自律は始まりません。",
            ),
            writeBack: eh(
              "巡检发现可处理线索后，控制流才进入 claim policy。",
              "Only after the scan finds candidate work does control move into the claim policy.",
              "巡回で候補仕事が見つかってから、claim policy へ進みます。",
            ),
          },
          {
            title: eh(
              "不是所有工作都能自领，先过 claim policy",
              "Not all work may be self-claimed; pass through claim policy first",
              "すべての仕事を self-claim できるわけではない",
            ),
            description: eh(
              "真正让自治稳定的，不是‘敢不敢动’，而是系统有没有定义清楚谁能认领什么。",
              "What makes autonomy stable is not boldness but a clear definition of who may claim what.",
              "自律を安定させるのは大胆さではなく、誰が何を claim できるかが明確なことです。",
            ),
            activeNodes: ["scan", "policy", "claim"],
            activeRecords: ["claim-event"],
            boundary: eh(
              "如果没有 claim policy，多 agent 很容易重复认领同一份工作。",
              "Without a claim policy, multiple agents may grab the same work repeatedly.",
              "claim policy がなければ複数 agent が同じ仕事を重複 claim しやすくなります。",
            ),
            writeBack: eh(
              "一旦 claim 成功，就写下 ClaimEvent，避免自治动作变成黑箱。",
              "Once a claim succeeds, write a ClaimEvent so autonomy does not become a black box.",
              "claim 成功時には ClaimEvent を残し、自律動作をブラックボックスにしません。",
            ),
          },
          {
            title: eh(
              "认领后先恢复正确身份，再继续执行",
              "After claiming, restore the right identity before execution",
              "claim 後に正しい identity を復元してから実行する",
            ),
            description: eh(
              "自治难点不在于开始执行，而在于恢复正确上下文。谁在执行、为什么轮到它，都必须重新注入。",
              "The hard part of autonomy is not starting execution, but restoring the right context: who is acting and why it is their turn.",
              "自律で難しいのは実行開始ではなく、正しい文脈を復元することです。",
            ),
            activeNodes: ["claim", "resume", "execute"],
            activeRecords: ["claim-event", "identity-context", "runtime-task"],
            boundary: eh(
              "自领工作不等于无上下文乱跑，resume context 才是自治可控的关键。",
              "Self-claiming does not mean acting without context. Resume context is what keeps autonomy under control.",
              "self-claim は文脈なし暴走ではありません。resume context が制御の鍵です。",
            ),
            writeBack: eh(
              "恢复后的身份和任务状态进入 RuntimeTaskState，执行线才真正继续。",
              "Restored identity and task state enter RuntimeTaskState before the execution lane continues.",
              "復元された identity と task 状態が RuntimeTaskState に入り、その後で実行線が続きます。",
            ),
          },
          {
            title: eh(
              "自治行为也必须留下可见状态",
              "Autonomous behavior must also leave visible state",
              "自律動作も見える状態を残す",
            ),
            description: eh(
              "自治不是偷偷干活。系统必须看得见 claim 了什么、恢复到了哪里、目前执行到哪一步。",
              "Autonomy is not hidden activity. The system must still see what was claimed, what context was restored, and how far execution progressed.",
              "自律は隠れた作業ではありません。何を claim し、どこまで復元し、どこまで進んだかが見える必要があります。",
            ),
            activeNodes: ["execute", "writeback", "idle-worker"],
            activeRecords: ["claim-event", "runtime-task"],
            boundary: eh(
              "如果自治过程没有状态回写，系统就很难调度、恢复和解释。",
              "Without write-back for autonomous progress, scheduling, recovery, and explanation all become harder.",
              "自律過程の回写がないと、調度・回復・説明が難しくなります。",
            ),
            writeBack: eh(
              "回写后的自治状态会在下一次 idle 巡检或团队协作中继续被读取。",
              "Once written back, autonomous state becomes readable by the next idle scan or later collaboration.",
              "回写された自律状態は次の idle scan や後続協調で再び読まれます。",
            ),
          },
        ],
      },
      s18: {
        lanes: [
          {
            id: "task",
            label: eh("任务目标", "Task Goal", "task 目標"),
            note: eh(
              "任务板继续描述做什么。",
              "The task board still describes what to do.",
              "task board は引き続き何をするかを記述します。",
            ),
          },
          {
            id: "worktree",
            label: eh("隔离车道", "Isolated Lane", "分離レーン"),
            note: eh(
              "worktree 管在哪做。",
              "The worktree decides where execution happens.",
              "worktree はどこで実行するかを管理します。",
            ),
          },
          {
            id: "runtime",
            label: eh(
              "执行生命周期",
              "Execution Lifecycle",
              "実行ライフサイクル",
            ),
            note: eh(
              "enter / run / closeout 都要显式。",
              "enter / run / closeout must stay explicit.",
              "enter / run / closeout を明示します。",
            ),
          },
          {
            id: "return",
            label: eh("收尾与事件", "Closeout + Events", "収束とイベント"),
            note: eh(
              "keep / remove 也是系统状态。",
              "keep / remove is also visible system state.",
              "keep / remove もシステム状態です。",
            ),
          },
        ],
        nodes: [
          {
            id: "task-goal",
            lane: "task",
            label: eh("目标任务", "Task Goal", "task goal"),
            detail: eh(
              "任务记录仍是目标层。",
              "The task record still owns the goal.",
              "task record は引き続き goal を持ちます。",
            ),
          },
          {
            id: "assign",
            lane: "worktree",
            label: eh("分配 worktree", "Assign Worktree", "worktree 割当"),
            detail: eh(
              "为任务分配隔离目录。",
              "Assign an isolated directory to the task.",
              "task に分離ディレクトリを割り当てます。",
            ),
          },
          {
            id: "enter",
            lane: "runtime",
            label: eh("进入车道", "Enter Lane", "レーンに入る"),
            detail: eh(
              "显式进入隔离目录工作。",
              "Explicitly enter the isolated directory.",
              "明示的に分離ディレクトリへ入ります。",
            ),
          },
          {
            id: "run",
            lane: "runtime",
            label: eh("隔离执行", "Run in Isolation", "分離実行"),
            detail: eh(
              "执行动作发生在独立车道。",
              "Execution happens inside the isolated lane.",
              "実行は独立レーンの中で起こります。",
            ),
          },
          {
            id: "closeout",
            lane: "return",
            label: eh("closeout", "closeout", "closeout"),
            detail: eh(
              "决定 keep / remove / summarize。",
              "Decides keep / remove / summarize.",
              "keep / remove / summarize を決めます。",
            ),
          },
          {
            id: "event",
            lane: "return",
            label: eh("车道事件", "Worktree Event", "worktree event"),
            detail: eh(
              "主系统要看见 create / enter / closeout。",
              "The main system should see create / enter / closeout.",
              "主システムは create / enter / closeout を見えるようにします。",
            ),
          },
        ],
        records: [
          {
            id: "worktree-state",
            label: eh("worktree_state", "worktree_state", "worktree_state"),
            note: eh(
              "记录当前车道归属和状态。",
              "Tracks the worktree lane and its state.",
              "worktree lane と状態を記録します。",
            ),
          },
          {
            id: "last-worktree",
            label: eh("last_worktree", "last_worktree", "last_worktree"),
            note: eh(
              "帮助系统知道任务最近在哪条车道上。",
              "Helps the system remember the last lane for a task.",
              "task が直近どの lane にいたかを覚えます。",
            ),
          },
          {
            id: "closeout-record",
            label: eh("closeout", "closeout", "closeout"),
            note: eh(
              "描述车道最终怎么收尾。",
              "Describes how the lane is closed out.",
              "lane をどう収束させるかを表します。",
            ),
          },
        ],
        steps: [
          {
            title: eh(
              "任务目标和执行车道先分层",
              "Separate the task goal from the execution lane first",
              "task goal と execution lane を先に分ける",
            ),
            description: eh(
              "这一章最重要的第一步是把‘做什么’和‘在哪做’拆开。任务板仍管目标，worktree 只管隔离执行环境。",
              "The first crucial step is to separate what should be done from where it runs. The task board still owns goals, while the worktree owns isolated execution space.",
              "最初の重要点は『何をするか』と『どこでやるか』を分けることです。",
            ),
            activeNodes: ["task-goal", "assign"],
            activeRecords: ["worktree-state"],
            boundary: eh(
              "worktree 不是另一种 task，它只是任务的隔离执行车道。",
              "A worktree is not another kind of task. It is the task's isolated execution lane.",
              "worktree は別種の task ではなく、task の分離実行レーンです。",
            ),
            writeBack: eh(
              "一旦分配了 worktree，任务就获得了明确的执行地点和 lane 状态。",
              "Once a worktree is assigned, the task gets a clear execution location and lane state.",
              "worktree が割り当てられると、task は明確な実行場所と lane 状態を持ちます。",
            ),
          },
          {
            title: eh(
              "进入隔离目录后再执行",
              "Enter the isolated directory before executing",
              "分離ディレクトリへ入ってから実行する",
            ),
            description: eh(
              "好的教学顺序要让读者看到：不是直接在目录里跑命令，而是先有 enter 动作，再有 run 动作。",
              "The right teaching order shows that you do not just run commands in a directory. You first enter the lane, then run inside it.",
              "正しい学習順序は『その場でコマンドを打つ』のではなく、『まず enter し、その後 run する』ことを見せます。",
            ),
            activeNodes: ["assign", "enter", "run"],
            activeRecords: ["worktree-state", "last-worktree"],
            boundary: eh(
              "enter 是显式生命周期动作，不要把它写成隐含前提。",
              "enter is an explicit lifecycle action, not an implicit assumption.",
              "enter は明示的な lifecycle action であり、暗黙前提ではありません。",
            ),
            writeBack: eh(
              "进入车道后，系统会更新 last_worktree，并在隔离目录里继续执行任务。",
              "After entering the lane, the system updates last_worktree and continues execution inside the isolated directory.",
              "lane へ入ったあと、last_worktree が更新され、その分離ディレクトリで実行が続きます。",
            ),
          },
          {
            title: eh(
              "执行结束后必须走 closeout",
              "After execution, closeout is mandatory",
              "実行後は必ず closeout を通る",
            ),
            description: eh(
              "Worktree 章节真正完整的地方不在 create，而在 closeout。keep、remove、summarize 都是显式收尾动作。",
              "What makes the worktree chapter complete is not creation but closeout. keep, remove, and summarize are all explicit end-of-lane actions.",
              "worktree 章が完全になるのは create ではなく closeout にあります。",
            ),
            activeNodes: ["run", "closeout"],
            activeRecords: ["closeout-record", "worktree-state"],
            boundary: eh(
              "不要把 worktree 用完就静默丢掉；收尾策略本身就是系统机制。",
              "Do not silently discard a worktree after use. Closeout strategy is itself a system mechanism.",
              "使い終わった worktree を黙って捨てないでください。closeout 戦略そのものがシステム機構です。",
            ),
            writeBack: eh(
              "closeout 决定这条 lane 是被保留、移除还是总结，并把结论写回主系统。",
              "closeout decides whether the lane is kept, removed, or summarized, and writes that conclusion back into the system.",
              "closeout は lane を keep / remove / summarize のどれにするかを決め、主システムへ書き戻します。",
            ),
          },
          {
            title: eh(
              "车道事件让主系统看见执行面发生了什么",
              "Worktree events let the main system see what happened in the lane",
              "worktree event で主システムが lane 内の出来事を見えるようにする",
            ),
            description: eh(
              "教学上要强调的是观察能力：主系统不仅看到结果，还看到 create、enter、closeout 等生命周期事件。",
              "The teaching emphasis here is observability. The main system should see not only the final result, but lifecycle events like create, enter, and closeout.",
              "ここで強調したいのは観測可能性です。主システムは最終結果だけでなく create・enter・closeout も見えるべきです。",
            ),
            activeNodes: ["closeout", "event", "task-goal"],
            activeRecords: [
              "closeout-record",
              "worktree-state",
              "last-worktree",
            ],
            boundary: eh(
              "没有 lane 事件，系统就只能看到‘做完了’，却不知道执行车道里发生过什么。",
              "Without lane events, the system only sees “done” and misses what happened inside the execution lane.",
              "lane event がないと、システムは『終わった』しか見えず、中で何が起きたか分かりません。",
            ),
            writeBack: eh(
              "closeout 和 worktree event 一起把隔离车道的生命周期重新接回任务主线。",
              "closeout and worktree events reconnect the lane lifecycle back into the task mainline.",
              "closeout と worktree event がレーンのライフサイクルを task 主線へ戻します。",
            ),
          },
        ],
      },
      s19: {
        lanes: [
          {
            id: "request",
            label: eh("能力请求", "Capability Request", "capability 要求"),
            note: eh(
              "系统先提出‘需要什么能力’。",
              "The system first asks what capability it needs.",
              "システムはまず『どんな capability が必要か』を出します。",
            ),
          },
          {
            id: "router",
            label: eh("统一路由", "Unified Router", "統一路由"),
            note: eh(
              "本地工具、插件和 MCP 在这里汇合。",
              "Native tools, plugins, and MCP converge here.",
              "native tool・plugin・MCP がここで合流します。",
            ),
          },
          {
            id: "execution",
            label: eh(
              "能力执行面",
              "Capability Execution",
              "capability 実行面",
            ),
            note: eh(
              "本地与外部能力都能被调起。",
              "Both local and external capabilities can be invoked.",
              "ローカル能力も外部能力も呼び出せます。",
            ),
          },
          {
            id: "return",
            label: eh("统一回流", "Unified Write-back", "統一回流"),
            note: eh(
              "结果最终要标准化回到主循环。",
              "Results must be normalized back into the main loop.",
              "結果は最終的に標準化され主ループへ戻ります。",
            ),
          },
        ],
        nodes: [
          {
            id: "capability-request",
            lane: "request",
            label: eh("能力请求", "Capability Request", "capability request"),
            detail: eh(
              "不是先问它来自哪里，而是先问需要什么能力。",
              "Ask what capability is needed before asking where it comes from.",
              "どこから来たかより先に、何の capability が必要かを問います。",
            ),
          },
          {
            id: "catalog",
            lane: "router",
            label: eh("能力目录", "Capability Catalog", "capability catalog"),
            detail: eh(
              "整理 native / plugin / MCP 能力视图。",
              "Unify native, plugin, and MCP capabilities in one catalog.",
              "native / plugin / MCP を 1 つの catalog にまとめます。",
            ),
          },
          {
            id: "policy",
            lane: "router",
            label: eh("策略与授权", "Policy + Permission", "ポリシーと権限"),
            detail: eh(
              "外部能力也要过同一控制面。",
              "External capabilities still pass the same control plane.",
              "外部 capability も同じ control plane を通ります。",
            ),
          },
          {
            id: "native",
            lane: "execution",
            label: eh("本地工具", "Native Tool", "native tool"),
            detail: eh(
              "本地能力是一种 capability。",
              "Native tools are one kind of capability.",
              "native tool も capability の一種です。",
            ),
          },
          {
            id: "plugin",
            lane: "execution",
            label: eh("插件能力", "Plugin Capability", "plugin capability"),
            detail: eh(
              "插件把额外能力挂回系统。",
              "Plugins attach extra capability back into the system.",
              "plugin は追加 capability をシステムへ戻します。",
            ),
          },
          {
            id: "mcp",
            lane: "execution",
            label: eh("MCP Server", "MCP Server", "MCP Server"),
            detail: eh(
              "远程 server 也能像 tool 一样被路由。",
              "Remote servers can be routed like tools.",
              "遠隔 server も tool のように route できます。",
            ),
          },
          {
            id: "normalize",
            lane: "return",
            label: eh("标准化结果", "Normalize Result", "結果標準化"),
            detail: eh(
              "不同来源的结果都要转成统一格式。",
              "Results from different sources must become one common format.",
              "出所の違う結果を共通形式に変えます。",
            ),
          },
          {
            id: "tool-result",
            lane: "return",
            label: eh("回写主循环", "Write Back to Loop", "主ループへ回写"),
            detail: eh(
              "最后回到统一 tool_result / event 通道。",
              "Everything returns through the same tool_result / event bus.",
              "最後は同じ tool_result / event bus に戻ります。",
            ),
          },
        ],
        records: [
          {
            id: "capability-spec",
            label: eh("CapabilitySpec", "CapabilitySpec", "CapabilitySpec"),
            note: eh(
              "把本地与外部能力抽象到同一视图。",
              "Abstracts local and external capabilities into one view.",
              "ローカル能力と外部能力を同じ視点へ抽象化します。",
            ),
          },
          {
            id: "permission-decision",
            label: eh(
              "PermissionDecision",
              "PermissionDecision",
              "PermissionDecision",
            ),
            note: eh(
              "外部能力仍然共享权限层。",
              "External capabilities still share the permission plane.",
              "外部 capability も permission plane を共有します。",
            ),
          },
          {
            id: "tool-result",
            label: eh(
              "tool_result / event",
              "tool_result / event",
              "tool_result / event",
            ),
            note: eh(
              "最后统一回流的格式。",
              "The unified return format.",
              "最終的な統一回流形式です。",
            ),
          },
        ],
        steps: [
          {
            title: eh(
              "先从‘需要什么能力’而不是‘它来自哪里’开始",
              "Start from the needed capability, not its origin",
              "必要な capability から始め、出所から始めない",
            ),
            description: eh(
              "MCP 与 Plugin 章节最重要的第一步，是把注意力放在 capability request，而不是 transport 细节。",
              "The first important move in the MCP and plugin chapter is to focus on capability requests, not transport details.",
              "MCP と plugin 章で最初に重要なのは transport 詳細ではなく capability request に注目することです。",
            ),
            activeNodes: ["capability-request", "catalog"],
            activeRecords: ["capability-spec"],
            boundary: eh(
              "教学主线应先坚持 tools-first / capability-first，而不是先掉进协议细节。",
              "The teaching mainline should stay tools-first / capability-first before diving into protocol detail.",
              "学習主線は protocol 詳細より先に tools-first / capability-first を保つべきです。",
            ),
            writeBack: eh(
              "能力请求进入统一 catalog，系统才知道有哪些 native / plugin / MCP 路由可选。",
              "The capability request enters a unified catalog so the system can see native, plugin, and MCP routes together.",
              "capability request が統一 catalog へ入り、native / plugin / MCP の選択肢が見えるようになります。",
            ),
          },
          {
            title: eh(
              "所有能力都先过统一路由与策略层",
              "All capabilities pass through one router and policy layer first",
              "すべての capability を統一路由とポリシー層へ通す",
            ),
            description: eh(
              "MCP 不是例外外挂。只要它是系统能力，就应该像本地工具一样被发现、选择、授权。",
              "MCP is not a special exception. If it is a system capability, it should be discovered, selected, and authorized like any native tool.",
              "MCP は特例ではありません。システム capability なら native tool と同じように発見・選択・認可されます。",
            ),
            activeNodes: ["catalog", "policy"],
            activeRecords: ["capability-spec", "permission-decision"],
            boundary: eh(
              "外部能力不能绕过权限与路由层，否则整套控制面会断裂。",
              "External capabilities must not bypass routing and permissions or the control plane breaks apart.",
              "外部 capability が routing と permission を迂回すると control plane が壊れます。",
            ),
            writeBack: eh(
              "通过策略后，路由器才决定是走 native tool、plugin 还是 MCP server。",
              "Only after policy approval does the router choose between native, plugin, or MCP execution.",
              "ポリシー通過後に router が native / plugin / MCP のどれへ行くか決めます。",
            ),
          },
          {
            title: eh(
              "本地工具、插件、MCP 只是不同执行来源",
              "Native tools, plugins, and MCP are different execution sources",
              "native tool・plugin・MCP は実行元が違うだけ",
            ),
            description: eh(
              "一旦进入能力执行面，教学重点就变成：来源不同，但都是被同一 capability bus 调起。",
              "Once you enter capability execution, the teaching focus becomes: the sources differ, but the same capability bus invokes them all.",
              "capability 実行面に入ると、重要なのは『出所は違っても同じ bus で呼ばれる』ことです。",
            ),
            activeNodes: ["policy", "native", "plugin", "mcp"],
            activeRecords: ["capability-spec"],
            boundary: eh(
              "不要把 plugin 或 MCP 讲成孤立外挂；它们只是统一能力总线上的不同端点。",
              "Do not teach plugins or MCP as isolated add-ons. They are different endpoints on one shared capability bus.",
              "plugin や MCP を孤立した追加物として教えないでください。共有 capability bus 上の別 endpoint です。",
            ),
            writeBack: eh(
              "无论走哪条执行来源，结果都还需要再标准化后才能回到主循环。",
              "No matter which execution source is used, the result still must be normalized before it re-enters the main loop.",
              "どの実行元を通っても、結果は標準化されてから主ループへ戻ります。",
            ),
          },
          {
            title: eh(
              "最终仍回到统一结果总线",
              "Everything still returns through one result bus",
              "最終的には同じ結果 bus へ戻る",
            ),
            description: eh(
              "这章真正让系统完整的地方，是外部能力虽然多源，但最后仍然回到统一 tool_result / event 总线。",
              "The chapter becomes complete when multi-source external capability still returns through one unified tool_result / event bus.",
              "この章が完成するのは、多元の外部 capability が最終的に同じ tool_result / event bus へ戻るときです。",
            ),
            activeNodes: [
              "native",
              "plugin",
              "mcp",
              "normalize",
              "tool-result",
            ],
            activeRecords: ["permission-decision", "tool-result"],
            boundary: eh(
              "如果不同来源的结果不能统一回流，主循环就会被迫理解很多套执行语义。",
              "If results from different sources cannot be normalized, the main loop must understand too many execution dialects.",
              "出所ごとに結果がバラバラだと、主ループが多くの実行方言を理解しなければなりません。",
            ),
            writeBack: eh(
              "标准化后的 tool_result / event 把外部能力重新接回原有 agent 主线。",
              "Normalized tool_result / event reconnects external capability back into the existing agent mainline.",
              "標準化された tool_result / event が外部 capability を既存の agent 主線へ戻します。",
            ),
          },
        ],
      },
    };
    function ey({ version: e }) {
      let o = (0, n.useLocale)(),
        a = eb[e],
        i = J.VERSION_META[e];
      if (!a || !i) return null;
      let r = eu[i.layer],
        {
          currentStep: l,
          totalSteps: c,
          next: d,
          prev: m,
          reset: u,
          isPlaying: p,
          toggleAutoPlay: h,
        } = (0, et.useSteppedVisualization)({
          totalSteps: a.steps.length,
          autoPlayInterval: 2600,
        }),
        b = a.steps[l],
        y = new Map(a.nodes.map((e) => [e.id, e])),
        k = new Set(b.activeNodes),
        g = new Set(b.activeRecords);
      return (0, t.jsxs)("div", {
        className: `overflow-hidden rounded-[28px] border border-zinc-200/80 bg-[var(--color-bg)] shadow-sm ring-1 dark:border-zinc-800/80 ${r.ring}`,
        children: [
          (0, t.jsxs)("div", {
            className: `relative overflow-hidden bg-gradient-to-br ${r.tint} px-5 py-6 sm:px-6`,
            children: [
              (0, t.jsx)("div", {
                className:
                  "absolute right-[-50px] top-[-46px] h-40 w-40 rounded-full bg-white/35 blur-3xl dark:bg-white/5",
              }),
              (0, t.jsxs)("div", {
                className: "relative space-y-3",
                children: [
                  (0, t.jsx)("span", {
                    className: `inline-flex items-center rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${r.pill}`,
                    children: ep(o, ea),
                  }),
                  (0, t.jsxs)("div", {
                    children: [
                      (0, t.jsx)("h3", {
                        className:
                          "text-xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50",
                        children: ep(o, es),
                      }),
                      (0, t.jsx)("p", {
                        className:
                          "mt-2 max-w-4xl text-sm leading-7 text-zinc-700 dark:text-zinc-300",
                        children: ep(o, en),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          (0, t.jsxs)("div", {
            className: "space-y-6 px-5 py-5 sm:px-6",
            children: [
              (0, t.jsx)(eo.StepControls, {
                currentStep: l,
                totalSteps: c,
                onPrev: m,
                onNext: d,
                onReset: u,
                isPlaying: p,
                onToggleAutoPlay: h,
                stepTitle: ep(o, b.title),
                stepDescription: ep(o, b.description),
              }),
              (0, t.jsxs)("div", {
                className:
                  "grid gap-4 xl:grid-cols-[minmax(0,1.5fr)_minmax(320px,0.95fr)]",
                children: [
                  (0, t.jsxs)("section", {
                    className:
                      "rounded-[24px] border border-zinc-200/80 bg-white/90 p-4 dark:border-zinc-800 dark:bg-zinc-950/60",
                    children: [
                      (0, t.jsxs)("div", {
                        className:
                          "mb-4 flex items-center justify-between gap-3",
                        children: [
                          (0, t.jsx)("div", {
                            children: (0, t.jsx)("p", {
                              className:
                                "text-xs uppercase tracking-[0.18em] text-zinc-400",
                              children: ep(o, ei),
                            }),
                          }),
                          (0, t.jsx)("div", {
                            className: `rounded-full px-3 py-1 text-xs font-medium ${r.soft}`,
                            children: e.toUpperCase(),
                          }),
                        ],
                      }),
                      (0, t.jsx)("div", {
                        className: "space-y-3",
                        children: a.lanes.map((e, n) => {
                          let i = a.nodes.filter((t) => t.lane === e.id);
                          return (0, t.jsx)(
                            s.motion.div,
                            {
                              initial: { opacity: 0, y: 12 },
                              animate: { opacity: 1, y: 0 },
                              transition: { duration: 0.28, delay: 0.05 * n },
                              className: `rounded-[22px] border bg-zinc-50/80 p-3 dark:bg-zinc-900/80 ${r.border}`,
                              children: (0, t.jsxs)("div", {
                                className:
                                  "grid gap-3 lg:grid-cols-[152px_minmax(0,1fr)]",
                                children: [
                                  (0, t.jsxs)("div", {
                                    className:
                                      "rounded-2xl border border-dashed border-zinc-300/80 bg-white/80 px-3 py-3 dark:border-zinc-700 dark:bg-zinc-950/60",
                                    children: [
                                      (0, t.jsx)("div", {
                                        className:
                                          "text-sm font-semibold text-zinc-900 dark:text-zinc-100",
                                        children: ep(o, e.label),
                                      }),
                                      (0, t.jsx)("p", {
                                        className:
                                          "mt-1 text-xs leading-5 text-zinc-500 dark:text-zinc-400",
                                        children: ep(o, e.note),
                                      }),
                                    ],
                                  }),
                                  (0, t.jsx)("div", {
                                    className: "flex flex-wrap gap-3",
                                    children: i.map((e, a) => {
                                      let n = k.has(e.id);
                                      return (0, t.jsxs)(
                                        s.motion.div,
                                        {
                                          initial: { opacity: 0, scale: 0.96 },
                                          animate: {
                                            opacity: 1,
                                            scale: n ? 1.02 : 1,
                                            y: n ? -1 : 0,
                                          },
                                          transition: {
                                            duration: 0.24,
                                            delay: 0.04 * a,
                                          },
                                          className: `min-w-[172px] flex-1 rounded-2xl border px-4 py-3 shadow-sm transition-colors ${n ? `${r.pill} ring-1 ${r.ring}` : "border-zinc-200/80 bg-white text-zinc-700 dark:border-zinc-800 dark:bg-zinc-950/70 dark:text-zinc-300"}`,
                                          children: [
                                            (0, t.jsx)("div", {
                                              className:
                                                "text-sm font-semibold",
                                              children: ep(o, e.label),
                                            }),
                                            (0, t.jsx)("p", {
                                              className:
                                                "mt-1 text-xs leading-5 opacity-85",
                                              children: ep(o, e.detail),
                                            }),
                                          ],
                                        },
                                        e.id,
                                      );
                                    }),
                                  }),
                                ],
                              }),
                            },
                            e.id,
                          );
                        }),
                      }),
                    ],
                  }),
                  (0, t.jsxs)("section", {
                    className: "space-y-3",
                    children: [
                      (0, t.jsxs)("div", {
                        className:
                          "rounded-[22px] border border-zinc-200/80 bg-white/90 p-4 dark:border-zinc-800 dark:bg-zinc-950/60",
                        children: [
                          (0, t.jsx)("p", {
                            className:
                              "text-xs uppercase tracking-[0.18em] text-zinc-400",
                            children: ep(o, er),
                          }),
                          (0, t.jsx)("div", {
                            className: "mt-3 flex flex-wrap items-center gap-2",
                            children: b.activeNodes.map((e, a) => {
                              let n = y.get(e);
                              return n
                                ? (0, t.jsxs)(
                                    "div",
                                    {
                                      className: "contents",
                                      children: [
                                        (0, t.jsx)(s.motion.div, {
                                          initial: { opacity: 0, scale: 0.95 },
                                          animate: { opacity: 1, scale: 1 },
                                          transition: {
                                            duration: 0.24,
                                            delay: 0.05 * a,
                                          },
                                          className: `inline-flex items-center rounded-full border px-3 py-2 text-xs font-medium shadow-sm ${r.pill}`,
                                          children: ep(o, n.label),
                                        }),
                                        a < b.activeNodes.length - 1 &&
                                          (0, t.jsx)("span", {
                                            className:
                                              "text-zinc-300 dark:text-zinc-600",
                                            children: "->",
                                          }),
                                      ],
                                    },
                                    e,
                                  )
                                : null;
                            }),
                          }),
                        ],
                      }),
                      (0, t.jsxs)("div", {
                        className:
                          "rounded-[22px] border border-zinc-200/80 bg-white/90 p-4 dark:border-zinc-800 dark:bg-zinc-950/60",
                        children: [
                          (0, t.jsx)("p", {
                            className:
                              "text-xs uppercase tracking-[0.18em] text-zinc-400",
                            children: ep(o, el),
                          }),
                          (0, t.jsx)("div", {
                            className: "mt-3 space-y-2",
                            children: a.records.map((e) => {
                              let a = g.has(e.id);
                              return (0, t.jsxs)(
                                "div",
                                {
                                  className: `rounded-2xl border px-3 py-3 transition-colors ${a ? `${r.pill} ring-1 ${r.ring}` : "border-zinc-200/80 bg-zinc-50/80 dark:border-zinc-800 dark:bg-zinc-900/70"}`,
                                  children: [
                                    (0, t.jsxs)("div", {
                                      className:
                                        "flex items-center justify-between gap-3",
                                      children: [
                                        (0, t.jsx)("div", {
                                          className:
                                            "text-sm font-semibold text-zinc-900 dark:text-zinc-100",
                                          children: ep(o, e.label),
                                        }),
                                        !a &&
                                          (0, t.jsx)("span", {
                                            className:
                                              "text-[11px] text-zinc-400",
                                            children: ep(o, em),
                                          }),
                                      ],
                                    }),
                                    (0, t.jsx)("p", {
                                      className:
                                        "mt-1 text-xs leading-5 text-zinc-500 dark:text-zinc-400",
                                      children: ep(o, e.note),
                                    }),
                                  ],
                                },
                                e.id,
                              );
                            }),
                          }),
                        ],
                      }),
                      (0, t.jsxs)("div", {
                        className: `rounded-[22px] border bg-zinc-50/90 p-4 dark:bg-zinc-900/70 ${r.border}`,
                        children: [
                          (0, t.jsx)("p", {
                            className:
                              "text-xs uppercase tracking-[0.18em] text-zinc-400",
                            children: ep(o, ec),
                          }),
                          (0, t.jsx)("p", {
                            className:
                              "mt-2 text-sm leading-6 text-zinc-700 dark:text-zinc-300",
                            children: ep(o, b.boundary),
                          }),
                        ],
                      }),
                      (0, t.jsxs)("div", {
                        className: `rounded-[22px] border bg-zinc-50/90 p-4 dark:bg-zinc-900/70 ${r.border}`,
                        children: [
                          (0, t.jsx)("p", {
                            className:
                              "text-xs uppercase tracking-[0.18em] text-zinc-400",
                            children: ep(o, ed),
                          }),
                          (0, t.jsx)("p", {
                            className:
                              "mt-2 text-sm leading-6 text-zinc-700 dark:text-zinc-300",
                            children: ep(o, b.writeBack),
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      });
    }
    let ek = {
        core: "from-blue-500/10 via-blue-500/5 to-transparent",
        hardening: "from-emerald-500/10 via-emerald-500/5 to-transparent",
        runtime: "from-amber-500/10 via-amber-500/5 to-transparent",
        platform: "from-red-500/10 via-red-500/5 to-transparent",
      },
      eg = {
        core: "ring-blue-500/20",
        hardening: "ring-emerald-500/20",
        runtime: "ring-amber-500/20",
        platform: "ring-red-500/20",
      },
      ex = {
        s07: {
          eyebrow: "执行前先过权限闸门",
          summary:
            "权限系统的核心不是把工具藏起来，而是把“模型想做什么”先翻译成结构化意图，再按策略决定允许、拒绝还是询问用户。",
          sections: [
            {
              title: "输入要先规范化",
              body: "不要直接拿原始 tool call 执行。先抽出动作类型、目标路径、风险级别，变成权限层能判断的统一结构。",
            },
            {
              title: "策略是独立控制面",
              body: "允许名单、只读模式、危险命令拦截、需要确认的模式，都应该在权限层统一判断，而不是散在每个工具里。",
            },
            {
              title: "结果必须可回写",
              body: "无论是 allow、deny 还是 ask，最终都要回到主循环，成为模型下一步推理可以看到的上下文。",
            },
          ],
          flowLabel: "Permission Pipeline",
          flow: ["模型产生命令", "提取意图", "策略判定", "执行或回写拒绝"],
          cautionLabel: "最容易讲错",
          caution:
            "权限系统不是一个 if 语句集合。它是主循环前的独立闸门，负责把不安全执行拦在工具层之前。",
          outcomeLabel: "学完应掌握",
          outcome:
            "你应该能手写一个统一 permission check，让所有工具共享同一套 allow / deny / ask 语义。",
        },
        s08: {
          eyebrow: "在循环外加扩展点",
          summary:
            "Hook 的价值是把日志、审计、追踪、策略注入这些旁路能力挂到生命周期事件上，而不是反复改主循环核心代码。",
          sections: [
            {
              title: "核心循环保持最小",
              body: "主循环只负责推进状态。pre_tool、post_tool、on_error 这类附加动作，应该通过 hook 注册进来。",
            },
            {
              title: "事件边界要稳定",
              body: "Hook 接收到的不是随意拼出来的文本，而是统一事件对象，例如 toolName、input、result、error、duration。",
            },
            {
              title: "副作用与主流程解耦",
              body: "这样新增审计、埋点、自动修复建议时，不会反复打断主线心智，也不会污染每个工具处理函数。",
            },
          ],
          flowLabel: "Lifecycle Events",
          flow: ["主循环推进", "发出事件", "Hook 观察", "副作用回写"],
          cautionLabel: "最容易讲错",
          caution:
            "Hook 不是另一个主循环。它应该观察和补充，而不是偷偷接管核心状态机。",
          outcomeLabel: "学完应掌握",
          outcome:
            "你应该能定义一套生命周期事件，并用注册表把多个 hook 稳定挂接到同一个循环上。",
        },
        s09: {
          eyebrow: "把跨会话知识单独存放",
          summary:
            "Memory 系统只保存那些跨轮次、跨会话、无法从当前工作目录重新推导出来的事实，而不是把所有历史都塞进长期记忆。",
          sections: [
            {
              title: "记忆要有类型",
              body: "用户偏好、项目约束、稳定环境信息应该分类型存，不要把随手观察到的临时输出和真实长期知识混在一起。",
            },
            {
              title: "读取与写入分两段",
              body: "模型调用前加载相关记忆，任务结束后再提炼新增记忆。这样主循环里每次读写点都清晰可控。",
            },
            {
              title: "记忆不能替代上下文",
              body: "短期上下文负责当前过程，长期记忆只保留压缩后仍然重要的事实。两者职责必须明确分层。",
            },
          ],
          flowLabel: "Memory Lifecycle",
          flow: ["加载记忆", "组装输入", "完成工作", "提炼并落盘"],
          cautionLabel: "最容易讲错",
          caution:
            "Memory 不是无限对话历史仓库。真正要教清楚的是“什么值得记”和“什么时候写回”。",
          outcomeLabel: "学完应掌握",
          outcome:
            "你应该能区分短期 messages[]、压缩摘要、长期 memory 三种状态容器各自的职责。",
        },
        s10: {
          eyebrow: "把提示词拆成装配流水线",
          summary:
            "系统提示词不应该被讲成一大段神秘文本。真正关键的是：哪些信息先拼、哪些后拼、哪些属于稳定规则、哪些属于运行时状态。",
          sections: [
            {
              title: "稳定规则单独存放",
              body: "角色、底线、安全策略这些长期稳定内容，与任务说明、目录信息、临时记忆不该写在同一段字符串里。",
            },
            {
              title: "运行时片段按顺序装配",
              body: "工作目录、可用工具、记忆、待办、错误恢复提示等都应该有明确的拼接顺序，避免提示词结构漂移。",
            },
            {
              title: "输入其实是控制平面",
              body: "Prompt pipeline 决定了模型在每一轮能看到什么、看见的顺序是什么，这本质上就是控制系统行为。",
            },
          ],
          flowLabel: "Prompt Assembly",
          flow: ["稳定规则", "运行时状态", "工具/记忆注入", "形成最终输入"],
          cautionLabel: "最容易讲错",
          caution:
            "不要把“提示词工程”讲成玄学调参。这里真正需要讲清的是数据来源、拼接顺序和信息边界。",
          outcomeLabel: "学完应掌握",
          outcome:
            "你应该能把 system prompt 改写成一条显式的构建流水线，而不是一段越来越长的大字符串。",
        },
        s11: {
          eyebrow: "失败后仍能继续推进",
          summary:
            "结构更完整的 Agent 关键不是永不出错，而是每次出错后都知道当前处于什么恢复分支，以及应该怎样把失败转成下一步可继续的状态。",
          sections: [
            {
              title: "错误先分类",
              body: "权限拒绝、工具异常、环境缺失、超时、冲突写入，不应该都走同一条 retry 逻辑。先分类，恢复才会稳定。",
            },
            {
              title: "恢复原因要显式",
              body: "继续执行前，要把“为什么继续”写回上下文，例如 retry、fallback、user confirmation required，而不是静默吞错。",
            },
            {
              title: "恢复分支有上限",
              body: "重试次数、降级路径、终止条件都要清楚。否则系统只是把失败隐藏成无限循环。",
            },
          ],
          flowLabel: "Recovery Branches",
          flow: ["发现错误", "分类原因", "选择恢复分支", "带着原因继续"],
          cautionLabel: "最容易讲错",
          caution:
            "错误恢复不是 try/except 包一下。真正重要的是恢复状态也要进入消息历史，成为模型可见事实。",
          outcomeLabel: "学完应掌握",
          outcome:
            "你应该能设计 continuation reason，并把 retry / fallback / stop 变成可解释的状态迁移。",
        },
        s12: {
          eyebrow: "把会话步骤升级成持久工作图",
          summary:
            "任务系统不是把 todo 列表存盘那么简单，而是把工作拆成可追踪、可解锁、可跨轮次继续推进的 durable task graph。",
          sections: [
            {
              title: "任务先是记录，不是线程",
              body: "TaskRecord 记录目标、状态、依赖和解锁关系。它表达的是“还有什么工作要推进”，不是“现在谁正在跑”。",
            },
            {
              title: "依赖关系必须显式",
              body: "blockedBy、blocks、status 这类字段要写清楚，不然后续任务何时能开始、为什么还不能开始都会变得模糊。",
            },
            {
              title: "任务板负责推进顺序",
              body: "真正要教清楚的是：完成一个节点以后，系统如何检查依赖、解锁后继任务，并把状态变化回写到任务板。",
            },
          ],
          flowLabel: "Durable Task Graph",
          flow: [
            "创建任务记录",
            "写入依赖关系",
            "完成当前节点",
            "解锁后续任务",
          ],
          cautionLabel: "最容易讲错",
          caution:
            "Task 不是后台线程，也不是模型的一轮计划文本。它是系统里一条可持久推进的工作记录。",
          outcomeLabel: "学完应掌握",
          outcome:
            "你应该能实现带依赖和解锁逻辑的最小任务板，而不是只会维护会话级 todo 列表。",
        },
        s13: {
          eyebrow: "把目标记录和运行槽位分开",
          summary:
            "后台任务这一章真正要教的是：任务目标依然留在 task board，正在执行的那一份工作则进入独立的 runtime record，并用通知把结果带回主循环。",
          sections: [
            {
              title: "运行记录必须独立",
              body: "RuntimeTaskRecord 应该有自己的 id、status、started_at、result_preview、output_file。它描述的是“这次执行本身”，不是任务目标本体。",
            },
            {
              title: "预览和全文要分层",
              body: "完整输出写文件，通知里只放 preview。这样模型先知道“有结果了、结果大概是什么”，真要看细节再去读文件。",
            },
            {
              title: "通知是回到主循环的桥",
              body: "后台线程并不直接改模型状态。它只写 runtime record 和 notification，等下一轮前再统一注入上下文。",
            },
          ],
          flowLabel: "Runtime Task Return Path",
          flow: [
            "创建 runtime record",
            "后台执行",
            "写入 preview / output",
            "下一轮通知回写",
          ],
          cautionLabel: "最容易讲错",
          caution:
            "后台任务不是另一个会思考的 agent。并行的是等待和执行，不是主循环本身。",
          outcomeLabel: "学完应掌握",
          outcome:
            "你应该能把慢命令放到后台执行，并用 runtime record + notification 把结果稳稳接回主循环。",
        },
        s14: {
          eyebrow: "让时间成为启动源",
          summary:
            "当任务系统和后台执行已经成立后，Cron 章节要讲清的是：时间只负责触发，不负责执行。这样调度器和运行时边界才不会混乱。",
          sections: [
            {
              title: "调度器只管命中规则",
              body: "Cron 负责判断“什么时候该触发”，例如每小时、每天、工作日；它不直接承担具体任务执行逻辑。",
            },
            {
              title: "命中后仍生成运行任务",
              body: "时间触发到来时，应该像用户请求一样生成 runtime task，再交给后台执行层处理。",
            },
            {
              title: "时间与执行要解耦",
              body: "这样你才能分别解释：一个任务为什么被触发，以及它被触发后如何进入执行、重试、通知和完成流程。",
            },
          ],
          flowLabel: "Scheduled Trigger",
          flow: ["Cron tick", "规则匹配", "创建 runtime task", "交给后台执行"],
          cautionLabel: "最容易讲错",
          caution:
            "不要把 Cron 讲成“后台线程每分钟跑一下”。真正的关键是时间触发面和执行运行时是两套职责。",
          outcomeLabel: "学完应掌握",
          outcome:
            "你应该能把 schedule 记录和 runtime task 记录分开，并说明它们如何衔接。",
        },
        s15: {
          eyebrow: "让队友成为长期存在的角色",
          summary:
            "Agent Teams 的重点不是多开几个模型调用，而是给系统引入一组长期存在、能反复接活、能被点名协作的 persistent specialists。",
          sections: [
            {
              title: "身份先于单次任务",
              body: "Teammate 需要名字、角色、状态和 inbox。它的价值来自持续存在，而不是像一次性 subagent 那样跑完就消失。",
            },
            {
              title: "邮箱是协作边界",
              body: "团队协作不应该靠共享 messages[]。更清晰的做法是每个队友有自己的收件箱和独立执行线，再通过消息互相联系。",
            },
            {
              title: "负责人仍然掌控编排",
              body: "Lead 不只是转发消息，它负责生成 roster、分配职责、观察状态，让团队协作保持可理解。",
            },
          ],
          flowLabel: "Persistent Team Loop",
          flow: ["生成队友身份", "投递消息", "队友独立执行", "回信或继续协作"],
          cautionLabel: "最容易讲错",
          caution:
            "teammate 不是换了名字的 subagent。核心差别是长期身份、独立 inbox 和可重复协作。",
          outcomeLabel: "学完应掌握",
          outcome:
            "你应该能搭出一个最小 team roster，让多个长期存在的执行者通过邮箱协作。",
        },
        s16: {
          eyebrow: "把协作从自由文本升级成协议",
          summary:
            "团队协议这一章的关键不是多几种消息类型，而是让重要协作拥有统一 envelope、request_id 和 durable request record，从而做到可追踪、可审批、可收尾。",
          sections: [
            {
              title: "协议消息要有固定外壳",
              body: "type、from、to、request_id、payload 这些字段必须成套出现。这样同一类协作才能稳定匹配、稳定处理。",
            },
            {
              title: "请求记录必须落盘",
              body: "真正需要追踪的是 RequestRecord，而不是临时内存字典。审批、关机、交接都应该能在记录里看到当前状态和响应结果。",
            },
            {
              title: "状态流要比文本更重要",
              body: "pending、approved、rejected、expired 这些状态迁移，才是协议章节真正的教学主线，文本只是承载说明。",
            },
          ],
          flowLabel: "Protocol Request Lifecycle",
          flow: [
            "发协议请求",
            "登记 request record",
            "收到明确响应",
            "更新状态继续协作",
          ],
          cautionLabel: "最容易讲错",
          caution:
            "协议不是更正式的聊天文案。它是带 request_id 和状态机的结构化协作通道。",
          outcomeLabel: "学完应掌握",
          outcome:
            "你应该能实现一套最小 request / response protocol，并用 durable request record 跟踪其状态。",
        },
        s17: {
          eyebrow: "让队友会自己接活和恢复",
          summary:
            "自治并不意味着神秘智能爆发，而是系统开始允许队友在空闲时主动寻找可认领工作、恢复自己的执行上下文，并按规则继续推进。",
          sections: [
            {
              title: "空闲轮询是自治入口",
              body: "Teammate 在 idle cycle 中轮询 inbox、共享任务板或待处理请求，这一步决定它能否在没有新指令时继续前进。",
            },
            {
              title: "认领规则必须清楚",
              body: "什么工作可以自领、如何避免重复认领、何时应该放弃，这些边界决定自治是稳定推进还是混乱抢活。",
            },
            {
              title: "恢复上下文要有依据",
              body: "队友不是凭空继续工作，而是根据 task state、request state、mailbox 和自身状态恢复到正确分支。",
            },
          ],
          flowLabel: "Autonomy Loop",
          flow: [
            "进入空闲轮询",
            "发现可认领工作",
            "恢复上下文执行",
            "回写状态后继续",
          ],
          cautionLabel: "最容易讲错",
          caution:
            "自治不是让 agent 随便乱动。真正关键的是 self-claim 规则和 resume 所依赖的状态边界。",
          outcomeLabel: "学完应掌握",
          outcome:
            "你应该能解释 agent 怎样在没有新用户输入时，自主发现、认领并恢复工作。",
        },
        s18: {
          eyebrow: "把任务绑定到独立执行车道",
          summary:
            "Worktree Isolation 章节的核心不是 git 命令细节，而是把任务和执行车道绑定，让不同工作在各自目录里推进，并拥有清晰的 enter / run / closeout 生命周期。",
          sections: [
            {
              title: "任务和车道要分层",
              body: "Task 管目标，worktree 管隔离执行环境。只有把两者分开，系统才知道“做什么”和“在哪做”分别由谁负责。",
            },
            {
              title: "生命周期要完整",
              body: "分配 worktree、进入目录、执行任务、closeout 保留或删除，这几步都应该显式存在，而不是做完命令就算结束。",
            },
            {
              title: "事件流帮助观察执行面",
              body: "create、enter、closeout 这些 worktree event 让主系统能看到执行车道发生了什么，而不是只看到最后结果。",
            },
          ],
          flowLabel: "Isolated Execution Lane",
          flow: [
            "分配 worktree",
            "进入隔离目录",
            "执行任务",
            "closeout / 保留事件",
          ],
          cautionLabel: "最容易讲错",
          caution:
            "Worktree 不是任务系统本身。它只是给任务提供一条独立、可回收、可观察的执行车道。",
          outcomeLabel: "学完应掌握",
          outcome:
            "你应该能把 task record 和 worktree lifecycle 连接起来，并讲清 keep / remove 何时发生。",
        },
        s19: {
          eyebrow: "把外部能力挂回同一控制面",
          summary:
            "MCP 与 Plugin 章节的重点不是罗列外部生态，而是说明：外部能力进入系统后，如何像本地工具一样被发现、路由、授权、调用和回写。",
          sections: [
            {
              title: "能力先做统一抽象",
              body: "无论是本地工具、插件能力还是 MCP server 提供的远程能力，都应该被整理到同一种 capability 视图里。",
            },
            {
              title: "路由前仍要过策略层",
              body: "外部能力不是例外。发现、选择、权限控制、错误恢复这些控制面流程都应该保持一致。",
            },
            {
              title: "结果回到同一消息总线",
              body: "调用远程能力后，返回结果仍然要标准化成主循环能消费的 tool_result 或结构化事件。",
            },
          ],
          flowLabel: "Capability Bus",
          flow: ["发现能力", "选择路由", "远程调用", "标准化回写"],
          cautionLabel: "最容易讲错",
          caution:
            "不要把 MCP 讲成一个孤立外挂。教学上真正要强调的是“它如何接回原本的 agent 控制平面”。",
          outcomeLabel: "学完应掌握",
          outcome:
            "你应该能解释本地工具、插件和 MCP server 为何可以共享同一套 capability routing 模型。",
        },
      },
      ef = {
        s07: {
          eyebrow: "Intent must pass a gate before execution",
          summary:
            "The permission chapter should teach a control gate, not scattered safety checks. Model intent becomes executable action only after policy classification.",
          sections: [
            {
              title: "Normalize the request first",
              body: "Convert raw tool calls into a structured intent with action type, target, and risk level before making any permission decision.",
            },
            {
              title: "Keep policy separate",
              body: "Read-only modes, allowlists, dangerous-command blocks, and ask-before-run rules should live in one permission plane.",
            },
            {
              title: "Always write back the outcome",
              body: "Allow, deny, and ask all need to flow back into the loop so the model can reason over what happened next.",
            },
          ],
          flowLabel: "Permission Pipeline",
          flow: [
            "Model proposes action",
            "Intent is classified",
            "Policy decides",
            "Execute or return denial",
          ],
          cautionLabel: "Common mistake",
          caution:
            "Permission is not just a few if statements. It is a gate in front of execution with its own control-plane semantics.",
          outcomeLabel: "You should be able to build",
          outcome:
            "A shared permission check that gives every tool the same allow / deny / ask contract.",
        },
        s08: {
          eyebrow: "Extend the loop without rewriting it",
          summary:
            "Hooks let you add audit trails, tracing, policy side effects, and instrumentation around the loop while keeping the loop itself small and legible.",
          sections: [
            {
              title: "The loop stays minimal",
              body: "Core state progression stays in the loop. Extra behavior hangs off lifecycle points like pre_tool, post_tool, and on_error.",
            },
            {
              title: "Events need a stable shape",
              body: "Hooks should receive normalized lifecycle events with tool name, input, result, error, and duration, not ad hoc strings.",
            },
            {
              title: "Side effects stay decoupled",
              body: "That keeps auditing, metrics, or repair hints from leaking into every tool implementation.",
            },
          ],
          flowLabel: "Lifecycle Events",
          flow: [
            "Loop advances",
            "Event emitted",
            "Hooks observe",
            "Side effects write back",
          ],
          cautionLabel: "Common mistake",
          caution:
            "A hook system should observe and extend the loop, not secretly replace the loop's state machine.",
          outcomeLabel: "You should be able to build",
          outcome:
            "A lifecycle event registry with multiple hooks attached to one stable execution loop.",
        },
        s09: {
          eyebrow: "Persist only what survives sessions",
          summary:
            "Memory is for cross-session facts that cannot be re-derived cheaply, not for storing every conversation turn forever.",
          sections: [
            {
              title: "Use typed memory buckets",
              body: "Preferences, project constraints, and durable environment facts should be separated from temporary observations.",
            },
            {
              title: "Read and write at clear moments",
              body: "Load relevant memory before prompt assembly. Extract and persist new memory after the work is done.",
            },
            {
              title: "Memory is not context",
              body: "Short-term messages carry the live process. Long-term memory keeps only compressed, durable facts.",
            },
          ],
          flowLabel: "Memory Lifecycle",
          flow: [
            "Load memory",
            "Assemble input",
            "Finish work",
            "Extract and persist",
          ],
          cautionLabel: "Common mistake",
          caution:
            "Memory is not an infinite history log. The hard part is deciding what deserves to survive.",
          outcomeLabel: "You should be able to build",
          outcome:
            "A clear separation between messages[], compacted summaries, and cross-session memory.",
        },
        s10: {
          eyebrow: "Prompting becomes an assembly pipeline",
          summary:
            "The system prompt should be taught as a pipeline that assembles stable policy, runtime state, tools, and memory in a predictable order.",
          sections: [
            {
              title: "Separate stable policy",
              body: "Role, safety rules, and non-negotiable constraints should not be tangled with temporary runtime details.",
            },
            {
              title: "Assemble runtime fragments explicitly",
              body: "Workspace state, available tools, memory, task state, and recovery hints need a visible assembly order.",
            },
            {
              title: "Input is a control plane",
              body: "The ordering and boundaries of prompt fragments control what the model sees and how it reasons.",
            },
          ],
          flowLabel: "Prompt Assembly",
          flow: [
            "Stable policy",
            "Runtime state",
            "Tool and memory injection",
            "Final model input",
          ],
          cautionLabel: "Common mistake",
          caution:
            "Do not teach this as mystical prompt engineering. Teach data sources, assembly order, and information boundaries.",
          outcomeLabel: "You should be able to build",
          outcome:
            "A prompt builder pipeline instead of a single giant prompt string.",
        },
        s11: {
          eyebrow: "Recovery keeps the system moving",
          summary:
            "A high-completion agent is not error-free. It is explicit about why it is retrying, degrading, or stopping after each failure.",
          sections: [
            {
              title: "Classify failures first",
              body: "Permission denials, tool crashes, missing dependencies, timeouts, and write conflicts should not all use the same retry branch.",
            },
            {
              title: "Continuation reasons stay explicit",
              body: "Before continuing, record whether this branch is a retry, fallback, or user-confirmation path.",
            },
            {
              title: "Recovery needs hard limits",
              body: "Caps on retries, fallback paths, and stop conditions prevent silent infinite loops.",
            },
          ],
          flowLabel: "Recovery Branches",
          flow: [
            "Failure detected",
            "Reason classified",
            "Recovery chosen",
            "Continue with context",
          ],
          cautionLabel: "Common mistake",
          caution:
            "Recovery is not just a try/except wrapper. The recovery reason itself must become visible state.",
          outcomeLabel: "You should be able to build",
          outcome:
            "Explicit continuation reasons that make retry / fallback / stop into understandable state transitions.",
        },
        s12: {
          eyebrow: "Turn session steps into a durable work graph",
          summary:
            "The task system is not just a saved todo list. It turns work into durable records with dependency edges so progress can unlock later work across turns.",
          sections: [
            {
              title: "A task is a record before it is execution",
              body: "TaskRecord stores goal, state, and dependency edges. It answers what work exists and what is blocked, not what thread is currently running.",
            },
            {
              title: "Dependency edges must stay explicit",
              body: "Fields like blockedBy, blocks, and status make it clear why a task cannot start yet and which downstream work becomes eligible next.",
            },
            {
              title: "The board owns unlock logic",
              body: "The key runtime lesson is how completing one node updates the board, checks dependency satisfaction, and unlocks the next nodes.",
            },
          ],
          flowLabel: "Durable Task Graph",
          flow: [
            "Create task record",
            "Write dependency edges",
            "Complete current node",
            "Unlock downstream work",
          ],
          cautionLabel: "Common mistake",
          caution:
            "A task is not a background thread and not a plan paragraph. It is a durable work record inside the system.",
          outcomeLabel: "You should be able to build",
          outcome:
            "A minimal task board with dependency and unlock logic, not just a session-scoped todo list.",
        },
        s13: {
          eyebrow: "Separate goal records from running slots",
          summary:
            "The real lesson in background tasks is that the durable task goal stays on the board while each live execution gets its own runtime record and returns through notifications.",
          sections: [
            {
              title: "Running work needs its own record",
              body: "A RuntimeTaskRecord should carry id, status, started_at, result_preview, and output_file. It describes one execution attempt, not the task goal itself.",
            },
            {
              title: "Preview and full output should split",
              body: "Write the complete output to disk, then send only a preview back through notifications. The loop learns what happened without flooding prompt space.",
            },
            {
              title: "Notifications rejoin the main loop",
              body: "The background thread should not mutate model state directly. It writes runtime state and notifications, then the next turn injects them back into context.",
            },
          ],
          flowLabel: "Runtime Task Return Path",
          flow: [
            "Create runtime record",
            "Run in background",
            "Write preview and output",
            "Inject notification next turn",
          ],
          cautionLabel: "Common mistake",
          caution:
            "A background task is not another thinking agent. What runs in parallel is waiting and execution, not the main loop itself.",
          outcomeLabel: "You should be able to build",
          outcome:
            "A background execution path that returns through runtime records and notifications instead of blocking the foreground loop.",
        },
        s14: {
          eyebrow: "Time becomes another trigger source",
          summary:
            "Once tasks can run in the background, a scheduler should only decide when to trigger work. Execution still belongs to the runtime layer.",
          sections: [
            {
              title: "The scheduler only matches rules",
              body: "Cron owns time rules like hourly, daily, or weekdays. It should not directly own the runtime execution model.",
            },
            {
              title: "A trigger creates runtime work",
              body: "When a rule matches, generate the same kind of runtime task that other sources would create.",
            },
            {
              title: "Time and execution stay decoupled",
              body: "That lets you explain both why work started and how it moved through execution, retries, and completion.",
            },
          ],
          flowLabel: "Scheduled Trigger",
          flow: [
            "Cron tick",
            "Rule match",
            "Create runtime task",
            "Hand off to background runtime",
          ],
          cautionLabel: "Common mistake",
          caution:
            "Do not reduce cron to a timer thread. The teaching value is the separation between trigger time and execution runtime.",
          outcomeLabel: "You should be able to build",
          outcome:
            "Separate schedule records from runtime task records and show how one hands off to the other.",
        },
        s15: {
          eyebrow: "Make teammates long-lived roles",
          summary:
            "Agent teams matter when specialists stop being disposable subtasks and become persistent identities with roles, inboxes, and repeatable responsibilities.",
          sections: [
            {
              title: "Identity comes before one task",
              body: "A teammate needs a name, role, status, and inbox. Its value comes from remaining available across multiple rounds of work.",
            },
            {
              title: "Mailbox boundaries keep coordination clear",
              body: "Teams should not share one giant messages[] buffer. Each worker has an inbox and its own execution line, then coordination travels through messages.",
            },
            {
              title: "The lead still owns orchestration",
              body: "The lead builds the roster, assigns work, and watches state. Team structure is what keeps persistence understandable instead of chaotic.",
            },
          ],
          flowLabel: "Persistent Team Loop",
          flow: [
            "Create teammate identity",
            "Deliver message",
            "Worker runs independently",
            "Reply or continue",
          ],
          cautionLabel: "Common mistake",
          caution:
            "A teammate is not just a renamed subagent. The important difference is long-lived identity and repeatable collaboration.",
          outcomeLabel: "You should be able to build",
          outcome:
            "A minimal team roster where persistent workers collaborate through mailboxes.",
        },
        s16: {
          eyebrow: "Upgrade coordination from chat to protocol",
          summary:
            "Team protocols matter because important coordination needs a fixed envelope, a request_id, and a durable request record, not just free-form text in a mailbox.",
          sections: [
            {
              title: "Protocol messages need a stable envelope",
              body: "type, from, to, request_id, and payload should travel together so one workflow can always be parsed and handled the same way.",
            },
            {
              title: "Requests should be durable records",
              body: "The real object to teach is the RequestRecord, not an in-memory tracker. Approval, shutdown, or handoff should survive long enough to inspect and resume.",
            },
            {
              title: "State transitions matter more than wording",
              body: "pending, approved, rejected, and expired are the actual teaching spine. The human-readable text is only the explanation layer around that state machine.",
            },
          ],
          flowLabel: "Protocol Request Lifecycle",
          flow: [
            "Send protocol request",
            "Persist request record",
            "Receive explicit response",
            "Update state and continue",
          ],
          cautionLabel: "Common mistake",
          caution:
            "A protocol is not just more formal chat. It is a structured coordination path with request correlation and state transitions.",
          outcomeLabel: "You should be able to build",
          outcome:
            "A small request / response protocol with durable request tracking.",
        },
        s17: {
          eyebrow: "Let workers self-claim and self-resume",
          summary:
            "Autonomy is not magic intelligence. It begins when a worker can poll for eligible work, restore the right context, and continue under clear claim rules.",
          sections: [
            {
              title: "Idle polling is the autonomy entry point",
              body: "During idle cycles, a worker checks inboxes, boards, or pending requests to discover whether something can now be claimed.",
            },
            {
              title: "Claim rules must stay explicit",
              body: "The system needs clear rules for what a worker may claim, how collisions are avoided, and when it should back off.",
            },
            {
              title: "Resume depends on visible state",
              body: "A worker does not continue from nowhere. It resumes from task state, protocol state, mailbox contents, and its own role state.",
            },
          ],
          flowLabel: "Autonomy Loop",
          flow: [
            "Enter idle poll",
            "Find claimable work",
            "Resume with context",
            "Write back state",
          ],
          cautionLabel: "Common mistake",
          caution:
            "Autonomy does not mean uncontrolled motion. The important part is the claim policy and the state used to resume safely.",
          outcomeLabel: "You should be able to build",
          outcome:
            "A worker loop that can discover, claim, and resume work without waiting for a new user turn.",
        },
        s18: {
          eyebrow: "Bind tasks to isolated execution lanes",
          summary:
            "Worktree isolation is not about git trivia. It is about giving each task a separate execution lane with explicit enter, run, and closeout lifecycle steps.",
          sections: [
            {
              title: "Tasks and lanes are different layers",
              body: "Tasks describe the goal. Worktrees describe where isolated execution happens. Keeping those layers separate prevents the runtime model from blurring.",
            },
            {
              title: "Lifecycle steps should stay explicit",
              body: "Allocate the worktree, enter the directory, run the work, then decide whether to keep or remove it during closeout.",
            },
            {
              title: "Lifecycle events make lanes observable",
              body: "Create, enter, and closeout events let the rest of the system observe execution-lane state instead of only seeing the final result.",
            },
          ],
          flowLabel: "Isolated Execution Lane",
          flow: [
            "Allocate worktree",
            "Enter isolated dir",
            "Run task",
            "Close out or keep",
          ],
          cautionLabel: "Common mistake",
          caution:
            "A worktree is not the task system itself. It is an isolated, observable execution lane for a task.",
          outcomeLabel: "You should be able to build",
          outcome:
            "A task-to-worktree binding with explicit keep / remove closeout semantics.",
        },
        s19: {
          eyebrow: "External capability joins the same control plane",
          summary:
            "MCP and plugins matter because they extend the agent's capability bus without inventing a second execution universe.",
          sections: [
            {
              title: "Unify capability abstraction first",
              body: "Native tools, plugins, and MCP server actions should all enter the system through one capability view.",
            },
            {
              title: "External calls still pass policy",
              body: "Discovery, routing, permission checks, and recovery logic should apply to external capabilities too.",
            },
            {
              title: "Results return on the same bus",
              body: "Remote outputs should be normalized into the same tool_result or structured event format the loop already understands.",
            },
          ],
          flowLabel: "Capability Bus",
          flow: [
            "Discover capability",
            "Choose route",
            "Call external system",
            "Normalize and append",
          ],
          cautionLabel: "Common mistake",
          caution:
            "Do not teach MCP as an isolated addon. The key is how it plugs back into the existing agent control plane.",
          outcomeLabel: "You should be able to build",
          outcome:
            "One capability-routing model that can explain native tools, plugins, and MCP servers together.",
        },
      },
      ev = [
        "まず増分を見る",
        "次に状態境界を分ける",
        "その後で回写経路を追う",
        "最後に自分で最小実装を作る",
      ];
    function ew({ version: e, title: o }) {
      let a,
        i,
        r = (0, n.useLocale)(),
        l = (0, n.useTranslations)("layer_labels"),
        c = (0, n.useTranslations)("sessions"),
        d = J.VERSION_META[e],
        m = (0, Z.getVersionContent)(e, r);
      if (!d) return null;
      let u =
        "zh" === r
          ? (ex[e] ?? ef[e])
          : "ja" === r
            ? ((a = (0, Z.getVersionContent)(e, "ja")),
              ((i =
                (0, X.getChapterGuide)(e, "ja") ??
                (0, X.getChapterGuide)(e, "en"))
                ? {
                    eyebrow: a.subtitle,
                    summary: `本章の中核増分は「${a.coreAddition}」です。${a.keyInsight}`,
                    sections: [
                      {
                        title: "この章で本当に増えるもの",
                        body: `ここで本当に新しく成立するのは「${a.coreAddition}」です。読むときは実装の枝葉よりも、この構造が主線のどこへ差し込み、どの状態を増やし、どう主ループへ戻るかを先に押さえます。`,
                      },
                      {
                        title: "最初に守る境界",
                        body: `${i.focus} ${i.confusion}`,
                      },
                      {
                        title: "実装で到達したい形",
                        body: `${i.goal} 一度に全部を再現しようとするより、この章で増えた最小構造だけを独立に成立させてから次へ進む方が理解も実装も安定します。`,
                      },
                    ],
                    flowLabel: "読む順序",
                    flow: [...ev],
                    cautionLabel: "混同しやすい点",
                    caution: i.confusion,
                    outcomeLabel: "学習後にできること",
                    outcome: i.goal,
                  }
                : null) ?? ef[e])
            : ef[e];
      return u
        ? (0, t.jsx)("section", {
            className: "min-h-[500px] space-y-4",
            children: (0, t.jsxs)("div", {
              className: `overflow-hidden rounded-[28px] border border-[var(--color-border)] bg-[var(--color-bg)] shadow-sm ring-1 ${eg[d.layer]}`,
              children: [
                (0, t.jsxs)("div", {
                  className: `relative overflow-hidden bg-gradient-to-br ${ek[d.layer]} px-5 py-6 sm:px-6`,
                  children: [
                    (0, t.jsx)("div", {
                      className:
                        "absolute right-[-40px] top-[-40px] h-36 w-36 rounded-full bg-white/40 blur-3xl dark:bg-white/5",
                    }),
                    (0, t.jsxs)("div", {
                      className: "relative",
                      children: [
                        (0, t.jsxs)("div", {
                          className: "flex flex-wrap items-center gap-2",
                          children: [
                            (0, t.jsx)(ee.LayerBadge, {
                              layer: d.layer,
                              children: l(d.layer),
                            }),
                            (0, t.jsx)("span", {
                              className:
                                "rounded-full border border-white/50 bg-white/70 px-2.5 py-1 text-[11px] font-medium text-zinc-700 backdrop-blur dark:border-white/10 dark:bg-zinc-950/40 dark:text-zinc-300",
                              children: u.eyebrow,
                            }),
                          ],
                        }),
                        (0, t.jsx)("h2", {
                          className:
                            "mt-4 text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50",
                          children: o || c(e),
                        }),
                        (0, t.jsx)("p", {
                          className:
                            "mt-2 max-w-3xl text-sm leading-7 text-zinc-700 dark:text-zinc-300",
                          children: u.summary,
                        }),
                        (0, t.jsxs)("div", {
                          className:
                            "mt-4 inline-flex items-center gap-2 rounded-2xl border border-zinc-200/70 bg-white/85 px-3 py-2 text-xs text-zinc-600 backdrop-blur dark:border-zinc-700/70 dark:bg-zinc-950/50 dark:text-zinc-300",
                          children: [
                            (0, t.jsx)("span", {
                              className: "font-medium",
                              children:
                                "zh" === r
                                  ? "核心增量"
                                  : "ja" === r
                                    ? "中核の追加"
                                    : "Core Addition",
                            }),
                            (0, t.jsx)("span", {
                              className:
                                "font-mono text-[11px] text-zinc-500 dark:text-zinc-400",
                              children: m.coreAddition,
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                e in eb &&
                  (0, t.jsx)("div", {
                    className: "px-5 pt-5 sm:px-6",
                    children: (0, t.jsx)(ey, { version: e }),
                  }),
                (0, t.jsx)("div", {
                  className: "grid gap-3 px-5 py-5 sm:grid-cols-3 sm:px-6",
                  children: u.sections.map((e, o) =>
                    (0, t.jsxs)(
                      s.motion.div,
                      {
                        initial: { opacity: 0, y: 14 },
                        animate: { opacity: 1, y: 0 },
                        transition: { delay: 0.08 * o, duration: 0.32 },
                        className:
                          "rounded-2xl border border-zinc-200/80 bg-white/90 p-4 shadow-sm dark:border-zinc-800 dark:bg-zinc-950/60",
                        children: [
                          (0, t.jsxs)("div", {
                            className:
                              "text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400 dark:text-zinc-500",
                            children: ["0", o + 1],
                          }),
                          (0, t.jsx)("h3", {
                            className:
                              "mt-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100",
                            children: e.title,
                          }),
                          (0, t.jsx)("p", {
                            className:
                              "mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300",
                            children: e.body,
                          }),
                        ],
                      },
                      e.title,
                    ),
                  ),
                }),
                (0, t.jsxs)("div", {
                  className:
                    "grid gap-4 border-t border-[var(--color-border)] px-5 py-5 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] sm:px-6",
                  children: [
                    (0, t.jsxs)("div", {
                      className:
                        "rounded-2xl border border-zinc-200/80 bg-zinc-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/50",
                      children: [
                        (0, t.jsx)("div", {
                          className:
                            "text-xs font-medium text-zinc-500 dark:text-zinc-400",
                          children: u.flowLabel,
                        }),
                        (0, t.jsx)("div", {
                          className: "mt-4 flex flex-wrap items-center gap-2",
                          children: u.flow.map((e, o) =>
                            (0, t.jsxs)(
                              "div",
                              {
                                className: "contents",
                                children: [
                                  (0, t.jsxs)(s.motion.div, {
                                    initial: { opacity: 0, scale: 0.94 },
                                    animate: { opacity: 1, scale: 1 },
                                    transition: {
                                      delay: 0.07 * o,
                                      duration: 0.28,
                                    },
                                    className:
                                      "inline-flex items-center rounded-full border border-zinc-200 bg-white px-3 py-2 text-xs font-medium text-zinc-700 shadow-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200",
                                    children: [
                                      (0, t.jsx)("span", {
                                        className:
                                          "mr-2 font-mono text-[10px] text-zinc-400 dark:text-zinc-500",
                                        children: o + 1,
                                      }),
                                      e,
                                    ],
                                  }),
                                  o < u.flow.length - 1 &&
                                    (0, t.jsx)("span", {
                                      className:
                                        "text-zinc-300 dark:text-zinc-600",
                                      children: "->",
                                    }),
                                ],
                              },
                              e,
                            ),
                          ),
                        }),
                      ],
                    }),
                    (0, t.jsxs)("div", {
                      className: "grid gap-3",
                      children: [
                        (0, t.jsxs)("div", {
                          className:
                            "rounded-2xl border border-zinc-200/80 bg-white/90 p-4 dark:border-zinc-800 dark:bg-zinc-950/60",
                          children: [
                            (0, t.jsx)("div", {
                              className:
                                "text-xs font-medium text-zinc-500 dark:text-zinc-400",
                              children: u.cautionLabel,
                            }),
                            (0, t.jsx)("p", {
                              className:
                                "mt-2 text-sm leading-6 text-zinc-700 dark:text-zinc-300",
                              children: u.caution,
                            }),
                          ],
                        }),
                        (0, t.jsxs)("div", {
                          className:
                            "rounded-2xl border border-zinc-200/80 bg-white/90 p-4 dark:border-zinc-800 dark:bg-zinc-950/60",
                          children: [
                            (0, t.jsx)("div", {
                              className:
                                "text-xs font-medium text-zinc-500 dark:text-zinc-400",
                              children: u.outcomeLabel,
                            }),
                            (0, t.jsx)("p", {
                              className:
                                "mt-2 text-sm leading-6 text-zinc-700 dark:text-zinc-300",
                              children: u.outcome,
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          })
        : null;
    }
    let e_ = {
      s01: (0, l.lazy)(() => e.A(41634)),
      s02: (0, l.lazy)(() => e.A(56193)),
      s03: (0, l.lazy)(() => e.A(10407)),
      s04: (0, l.lazy)(() => e.A(35282)),
      s05: (0, l.lazy)(() => e.A(26704)),
      s06: (0, l.lazy)(() => e.A(77720)),
    };
    function eN({ version: e }) {
      let o = (0, n.useTranslations)("viz")(e);
      if (p.has(e)) return (0, t.jsx)(ew, { version: e, title: o });
      let a = e_[e];
      return a
        ? (0, t.jsx)(l.Suspense, {
            fallback: (0, t.jsx)("div", {
              className:
                "min-h-[500px] animate-pulse rounded-lg bg-zinc-100 dark:bg-zinc-800",
            }),
            children: (0, t.jsx)("div", {
              className: "min-h-[500px]",
              children: (0, t.jsx)(a, { title: o }),
            }),
          })
        : (0, t.jsx)(ew, { version: e, title: o });
    }
    function eT({ tabs: e, defaultTab: o, children: a, className: s }) {
      let [n, i] = (0, l.useState)(o || e[0]?.id || "");
      return (0, t.jsxs)("div", {
        className: s,
        children: [
          (0, t.jsx)("div", {
            className: "flex border-b border-zinc-200 dark:border-zinc-700",
            children: e.map((e) =>
              (0, t.jsx)(
                "button",
                {
                  onClick: () => i(e.id),
                  className: (0, u.cn)(
                    "px-4 py-2 text-sm font-medium transition-colors",
                    n === e.id
                      ? "border-b-2 border-zinc-900 text-zinc-900 dark:border-white dark:text-white"
                      : "text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200",
                  ),
                  children: e.label,
                },
                e.id,
              ),
            ),
          }),
          (0, t.jsx)("div", { className: "mt-4", children: a(n) }),
        ],
      });
    }
    function ej({
      version: e,
      diff: s,
      source: l,
      filename: c,
      guideData: d,
      bridgeDocs: m,
      locale: u,
    }) {
      let p = (0, n.useTranslations)("version"),
        h = (0, n.useLocale)() || u,
        b = [
          { id: "learn", label: p("tab_learn") },
          { id: "code", label: p("tab_code") },
          { id: "deep-dive", label: p("tab_deep_dive") },
        ];
      return (0, t.jsx)(eT, {
        tabs: b,
        defaultTab: "learn",
        children: (n) =>
          (0, t.jsxs)(t.Fragment, {
            children: [
              "learn" === n && (0, t.jsx)(S.DocRenderer, { version: e }),
              "code" === n && (0, t.jsx)(L, { source: l, filename: c }),
              "deep-dive" === n &&
                (0, t.jsxs)("div", {
                  className: "space-y-8",
                  children: [
                    (0, t.jsx)(eN, { version: e }),
                    (0, t.jsxs)("div", {
                      className: "grid grid-cols-1 gap-6 xl:grid-cols-2",
                      children: [
                        (0, t.jsxs)("section", {
                          className: "space-y-3",
                          children: [
                            (0, t.jsx)("h3", {
                              className:
                                "text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400",
                              children: p("execution_flow"),
                            }),
                            (0, t.jsx)(Q.ExecutionFlow, { version: e }),
                          ],
                        }),
                        (0, t.jsxs)("section", {
                          className: "space-y-3",
                          children: [
                            (0, t.jsx)("h3", {
                              className:
                                "text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400",
                              children: p("architecture"),
                            }),
                            (0, t.jsx)(a.ArchDiagram, { version: e }),
                          ],
                        }),
                      ],
                    }),
                    (0, t.jsx)(K, { version: e }),
                    s && (0, t.jsx)(r, { diff: s }),
                    (0, t.jsx)(q, { version: e }),
                    d &&
                      (0, t.jsxs)("section", {
                        className: "grid grid-cols-1 gap-4 md:grid-cols-3",
                        children: [
                          (0, t.jsxs)(i.Card, {
                            className:
                              "border-emerald-200/70 bg-gradient-to-br from-emerald-50 via-white to-emerald-100/60 p-5 dark:border-emerald-900/70 dark:from-emerald-950/40 dark:via-zinc-950 dark:to-zinc-900",
                            children: [
                              (0, t.jsx)("p", {
                                className:
                                  "text-xs uppercase tracking-widest text-emerald-500/80 dark:text-emerald-300/70",
                                children: p("guide_focus_title"),
                              }),
                              (0, t.jsx)("p", {
                                className:
                                  "mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300",
                                children: d.focus,
                              }),
                            ],
                          }),
                          (0, t.jsxs)(i.Card, {
                            className:
                              "border-amber-200/70 bg-gradient-to-br from-amber-50 via-white to-amber-100/70 p-5 dark:border-amber-900/70 dark:from-amber-950/30 dark:via-zinc-950 dark:to-zinc-900",
                            children: [
                              (0, t.jsx)("p", {
                                className:
                                  "text-xs uppercase tracking-widest text-amber-500/80 dark:text-amber-300/70",
                                children: p("guide_confusion_title"),
                              }),
                              (0, t.jsx)("p", {
                                className:
                                  "mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300",
                                children: d.confusion,
                              }),
                            ],
                          }),
                          (0, t.jsxs)(i.Card, {
                            className:
                              "border-sky-200/70 bg-gradient-to-br from-sky-50 via-white to-sky-100/60 p-5 dark:border-sky-900/70 dark:from-sky-950/30 dark:via-zinc-950 dark:to-zinc-900",
                            children: [
                              (0, t.jsx)("p", {
                                className:
                                  "text-xs uppercase tracking-widest text-sky-500/80 dark:text-sky-300/70",
                                children: p("guide_goal_title"),
                              }),
                              (0, t.jsx)("p", {
                                className:
                                  "mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300",
                                children: d.goal,
                              }),
                            ],
                          }),
                        ],
                      }),
                    m.length > 0 &&
                      (0, t.jsxs)("section", {
                        className: "space-y-3",
                        children: [
                          (0, t.jsx)("h3", {
                            className:
                              "text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400",
                            children: p("bridge_docs_title"),
                          }),
                          (0, t.jsx)("p", {
                            className:
                              "text-sm text-zinc-500 dark:text-zinc-400",
                            children: p("bridge_docs_intro"),
                          }),
                          (0, t.jsx)("div", {
                            className: "grid grid-cols-1 gap-3 sm:grid-cols-2",
                            children: m.map((e) =>
                              (0, t.jsxs)(
                                o.default,
                                {
                                  href: `/${h}/docs/${e.slug}`,
                                  className:
                                    "group rounded-xl border border-zinc-200/80 bg-white p-4 transition-colors hover:border-zinc-300 dark:border-zinc-800/80 dark:bg-zinc-900 dark:hover:border-zinc-700",
                                  children: [
                                    (0, t.jsxs)("div", {
                                      className: "flex items-center gap-2",
                                      children: [
                                        (0, t.jsx)("span", {
                                          className:
                                            "rounded-full border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-600 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300",
                                          children:
                                            "map" === e.kind
                                              ? p("bridge_docs_kind_map")
                                              : p("bridge_docs_kind_mechanism"),
                                        }),
                                        e.fallbackLocale &&
                                          (0, t.jsx)("span", {
                                            className:
                                              "rounded-full border border-amber-200 bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700 dark:border-amber-900/70 dark:bg-amber-950/30 dark:text-amber-300",
                                            children: e.fallbackLocale,
                                          }),
                                      ],
                                    }),
                                    (0, t.jsx)("h4", {
                                      className:
                                        "mt-2 text-sm font-semibold text-zinc-900 dark:text-zinc-100",
                                      children: e.title,
                                    }),
                                    (0, t.jsx)("p", {
                                      className:
                                        "mt-1 text-xs leading-5 text-zinc-500 dark:text-zinc-400",
                                      children: e.summary[h] ?? e.summary.en,
                                    }),
                                  ],
                                },
                                e.slug,
                              ),
                            ),
                          }),
                        ],
                      }),
                  ],
                }),
            ],
          }),
      });
    }
    e.s(["VersionDetailClient", () => ej], 3167);
  },
]);
