## frame-master-plugin-auto-type-route

**Automatic typed route generation for Frame-Master.**
Generate **TypeScript-safe routes** directly from your filesystem and keep them perfectly in sync — automatically.

---

### ✨ Features

- 🔐 Fully type-safe route strings
- 🔄 Live regeneration in development mode
- 🧠 Dynamic route support (`/test/${string}`)
- 🧩 Custom virtual import alias
- ⚡ Zero manual maintenance
- 🧱 Next.js-style routing compatibility
- 🧬 Built for the Frame-Master plugin system

---

### 📦 Installation

```bash
bun add frame-master-plugin-auto-type-route
```

---

### ⚙️ TypeScript Setup (Required)

Add the generated type definition file to your `tsconfig.json`:

```json
{
  "compilerOptions": {
    "types": ["./.frame-master/route-types.d.ts"]
  }
}
```

This allows TypeScript to resolve the virtual module and apply route typing globally.

---

### 🛠 Usage

```ts
import type { FrameMasterConfig } from "frame-master/server/types";
import AutoTypeRoute from "frame-master-plugin-auto-type-route";

const config: FrameMasterConfig = {
  plugins: [
    AutoTypeRoute(
      {
        dir: "src",
        style: "nextjs",
      },
      {
        importAs: "my-routes",
      }
    ),
  ],
};

export default config;
```

---

### 📥 Import generated route types

```ts
import type Routes from "my-routes";
```

---

### 🧪 Example generated output

```ts
declare module "router" {
  type Routes = `/` | `/users/${string}`;
  export default Routes;
}
```

TypeScript now enforces valid routes at compile time:

```ts
const route: Routes = "/users/123"; // ✅
const route2: Routes = "/unknown"; // ❌ Type error
```

---

### ⚙️ Configuration

| Option     | Type     | Description                       |
| ---------- | -------- | --------------------------------- |
| `dir`      | `string` | Root directory to scan for routes |
| `style`    | `string` | Routing style (`"nextjs"`)        |
| `importAs` | `string` | Virtual module name for imports   |

---

### 🎯 Ideal for

- Frame-Master projects
- Large codebases with dynamic routes
- Developers who want **autocomplete + safety** for routing

---

### 📄 License

MIT

---
