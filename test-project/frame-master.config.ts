import type { FrameMasterConfig } from "frame-master/server/types";
import autoType from "frame-master-plugin-auto-type-route";

export default {
  HTTPServer: {
    port: 3001,
  },
  plugins: [
    autoType({
      routerOptions: {
        dir: "src",
        style: "nextjs",
      },
      importAs: "router",
    }),
  ],
} satisfies FrameMasterConfig;
