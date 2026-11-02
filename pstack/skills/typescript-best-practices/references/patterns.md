<a id="typescript-patterns"></a>
# TypeScript 模式

本文件提供 `SKILL.md` 各规则的代码示例。底层原则与语言无关，参见 **type-system-discipline** 和 **boundary-discipline** 原则技能。

<a id="branded-types"></a>
## 品牌类型

为原始类型添加品牌，避免混淆。在边界验证一次，下游代码信任类型。

```ts
type AgentId = string & { readonly __brand: "AgentId" };

function isAgentId(input: string): input is AgentId {
  return isUUID(input);
}

function parseAgentId(input: string): AgentId {
  if (!isAgentId(input)) throw new Error(`Invalid agent id: ${input}`);
  return input;
}

function focusAgent(id: AgentId): void {
  /* input is trusted */
}
```

遵循 `readonly __brand: 'X'` 结构，不要另创约定。

<a id="discriminated-unions"></a>
## 可辨识联合

用字面量判别字段建模变体。每个变体共享字段名，但字段值唯一，让不可能的组合无法表示。

```ts
// Don't. Boolean + optionals lets contradictory states exist.
type DiffState = { loading: boolean; diff?: GitDiff; error?: string };

// Do. Only valid states exist.
type DiffState =
  | { kind: "loading" }
  | { kind: "ready"; diff: GitDiff }
  | { kind: "error"; error: string };
```

选择一个判别字段名（`kind`、`type` 或 `tag`）并保持一致。

<a id="constructive-modeling"></a>
## 构造式建模

用全部合法的组成部分构造类型，而不是用运行时检查限制宽松类型。

用可变长元组表示非空：

```ts
type NonEmpty<T> = [T, ...T[]];

// Don't: T[] plus a length check every caller must repeat
function pickWinner(entries: string[]): string {
  if (entries.length === 0) throw new Error("no entries");
  return entries[Math.floor(Math.random() * entries.length)];
}

// Do: an empty value of the type can't exist
function pickWinner(entries: NonEmpty<string>): string {
  return entries[Math.floor(Math.random() * entries.length)];
}
```

接收普通 `T[]` 时，用守卫收窄一次，此后这一事实由类型承载：

```ts
const isNonEmpty = <T>(arr: T[]): arr is NonEmpty<T> => arr.length > 0;
```

用成对元素表示偶数长度：

```ts
type Pairs<T> = [T, T][];
```

用起点加持续时间表示时间范围：

```ts
// Don't: a comment holds the invariant
type TimeRange = { start: Date; end: Date }; // start <= end

// Do: a negative range can't be written; derive end when needed
type TimeRange = { start: Date; durationMs: number };
```

让 `durationMs` 保持普通数字。只有可能把原始数字误传到需要持续时间的位置时，才按品牌类型规则添加品牌，不要机械套用。选择让错误状态无法构造的表示，再提供所需读取方式，例如 `pairs.flat()` 或 `rangeEnd()` 辅助函数。

<a id="simplest-total-type"></a>
## 最简单的全定义类型

不要收紧所有类型。只要每项操作对所有输入都有定义，就保留 `T[]`：

```ts
const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0); // [] is 0, fine
```

宽松类型迫使使用处说谎时才收紧。迹象包括 `!`、`arr[0] as T`，以及“绝不应该发生”的异常：

```ts
// Don't: partiality smuggled past the compiler
function newestSession(sessions: Session[]): Session {
  return sessions.at(0)!;
}

// Do: strengthen the input; the assertion disappears
function newestSession(sessions: NonEmpty<Session>): Session {
  return sessions[0];
}
```

将结果放宽为 `Session | undefined` 是另一种对所有输入都有定义的签名。

<a id="unknown-over-any"></a>
## 优先使用 `unknown`，而非 `any`

外部数据始终使用 `unknown`，使用前先收窄。

```ts
// Don't
function handle(input: any) {
  return input.foo.bar;
}

// Do
function handle(input: unknown) {
  if (typeof input === "object" && input !== null && "foo" in input) {
    // narrowed; compiler verifies access
  }
}
```

外部来源包括 RPC 载荷、`JSON.parse`、`postMessage`、IPC、文件内容、环境变量和数据库结果。

<a id="schemas-before-hand-rolled-guards"></a>
## 优先模式，而非手写守卫

为外部数据手写逐属性类型守卫之前，先查找仓库的运行时模式库和现有模式。让一个模式负责校验，并从中推导 TypeScript 类型。不要同时维护可能相互偏离的模式、重复接口和守卫。

```ts
import { z } from "zod";

const UserSchema = z.object({
  id: z.string().uuid(),
  role: z.enum(["admin", "member"]),
});

type User = z.infer<typeof UserSchema>;

function parseUser(input: unknown): User {
  return UserSchema.parse(input);
}
```

失败属于预期分支时使用 `safeParse`。仓库使用其他模式库时，采用对应的类型推导辅助工具。不要只为一个守卫新增模式库依赖。本规则优先使用代码库已经信任的模式系统。

<a id="no-as-casts"></a>
## 不使用 `as` 断言

每个 `as` 都可能导致运行时崩溃。只有类型系统验证了声明后才使用断言。

```ts
import { z } from "zod";

// Don't
const user = data as User;

// Don't
function isUser(data: unknown): data is User {
  return typeof data === "object" && data !== null && "id" in data;
}

// Do
const userSchema = z.object({ id: z.string(), name: z.string() });
type User = z.infer<typeof userSchema>;

function parseUser(data: unknown): User {
  return userSchema.parse(data);
}
```

先有类型时，用验证器所证明的类型标注验证器。这样，验证器证明的内容不足以满足类型时，编译器会拒绝。删除下方对象中的 `name`，赋值就无法编译。

```ts
type User = { id: string; name: string };

const userSchema: z.ZodType<User> = z.object({ id: z.string(), name: z.string() });
```

重构现有代码以移除 `as` 时，先确定 TypeScript 无法推导的原因：

- 缺少判别字段：添加字段，改用可辨识联合。
- 来源类型过宽，例如 `Record<string, unknown>`：收窄它。
- 边界没有类型：使用定义该结构的模式解析。只有不存在模式时才新增。
- 确实无法表达：使用品牌类型或 `satisfies`。

<a id="narrowing-hierarchy"></a>
## 收窄优先级

从优先选择到最后手段：

1. **可辨识联合的 switch 或 if。** 编译器自动收窄。
2. **`in` 运算符。** `"key" in obj` 收窄为包含该键的变体。
3. **`typeof` 或 `instanceof`。** 用于原始类型和类实例。
4. **自定义类型守卫。** 上述方法不足时使用。
5. **`as` 断言。** 只在验证后使用。

```ts
function area(s: Shape): number {
  if ("radius" in s) return Math.PI * s.radius ** 2; // narrowed to circle
  return s.width * s.height; // narrowed to rect
}
```

<a id="type-guards"></a>
## 类型守卫

守卫必须实际验证其声明。说谎的守卫比 `as` 更糟。

```ts
function isCircle(s: Shape): s is Shape & { kind: "circle" } {
  return s.kind === "circle";
}
```

可行时优先用判别字段收窄。

<a id="exhaustiveness"></a>
## 穷尽检查

在 default 分支中，将被判别的值赋给 `never` 类型的局部变量。

```ts
// Value-returning switch
function area(s: Shape): number {
  switch (s.kind) {
    case "circle":
      return Math.PI * s.radius ** 2;
    case "rect":
      return s.width * s.height;
    default: {
      const _exhaustive: never = s;
      return _exhaustive;
    }
  }
}

// Void switch
function handle(s: Shape): void {
  switch (s.kind) {
    case "circle":
      drawCircle(s);
      break;
    case "rect":
      drawRect(s);
      break;
    default: {
      const _exhaustive: never = s;
      void _exhaustive;
    }
  }
}
```

返回值的 switch 使用 return 风格，语句式 switch 使用 void 风格。

<a id="satisfies-over-as"></a>
## 优先使用 `satisfies`，而非 `as`

`satisfies` 校验值，同时不拓宽字面量类型。

```ts
// Don't. Widens, loses literal types.
const config = { theme: "dark", cols: 3 } as Config;

// Do. Validates AND preserves literal types.
const config = { theme: "dark", cols: 3 } satisfies Config;
// config.theme is "dark" (literal), not string
```

<a id="boundary-validation"></a>
## 边界校验

在数据进入边界时验证一次，内部信任类型。参见 **boundary-discipline** 原则技能。

- **线格式**（proto、JSON-RPC）：使用 `ignoreUnknownFields` 解析，避免前向兼容改动破坏旧客户端。
- **持久化 JSON：** 使用带版本的数据块，解析时用 try/catch 包裹。
- **不要在调用链深处重复验证。**

<a id="schema-derived-types"></a>
## 从模式派生类型

如果 `.proto`、OpenAPI 规格、GraphQL 模式或数据库迁移已经定义结构，从生成的类型派生，不要重复定义。

```ts
// Don't. Duplicate shape, drifts when the schema changes.
type CheckSummary = {
  totalCount: number;
  checks: { name: string; status: string }[];
};
function renderChecks(s: CheckSummary) {
  /* ... */
}

// Do. Derive from the generated schema type.
import type { ChecksMessage } from "<generated module>";
function renderChecks(s: Pick<ChecksMessage, "totalCount" | "checks">) {
  /* ... */
}
```

编写新接口前，先考虑 `Pick`、`Omit`、`Parameters`、`ReturnType`、`Awaited` 和 `typeof`。

<a id="object-args"></a>
## 对象参数

```ts
// Don't. Swap two args, still compiles.
openFile(uri, {
  startLineNumber: 10,
  startColumn: 1,
  endLineNumber: 10,
  endColumn: 1,
});

// Do. Order-independent, self-documenting.
openFile({
  uri,
  selection: {
    startLineNumber: 10,
    startColumn: 1,
    endLineNumber: 10,
    endColumn: 1,
  },
});
```

热点路径跳过此规则，包括逐帧渲染、分词器、解析器，以及分配成本重要的紧密循环。
