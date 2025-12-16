import type { FrameMasterPlugin } from "frame-master/plugin/types";
import { name, version } from "./package.json";
import { normalize } from "path";

export type autoTypeRoutePluginOptions = {
  routerOptions: {
    /**
     * The root directory containing the files to route
     *
     * There is no default value for this option.
     *
     * @example
     *   ```ts
     *   const router = new FileSystemRouter({
     *   dir:
     */
    dir: string;
    style: "nextjs";

    /** The base path to use when routing */
    assetPrefix?: string;
    origin?: string;
    /** Limit the pages to those with particular file extensions. */
    fileExtensions?: string[];
  };
  /**
   * The module name to import the route types from
   * can be wathever you want.
   * @default "frame-master-plugin-auto-type-route/routes"
   */
  importAs?: string;
};

const PATH_TO_TYPES = ".frame-master/route-types.d.ts";

function routeToTypeModuleTypes(routes: string[], moduleName: string): string {
  const formatedRoutes = routes
    .map((r) => r.replace(/\[(.+?)\]/g, "${string}"))
    .map((r) => "`" + r + "`");

  return `declare module "${moduleName}" {
  type Routes = ${formatedRoutes.join(" | ")};
  export default Routes;
}
`;
}

/**
 * frame-master-plugin-auto-type-route - Frame-Master Plugin
 *
 * Description: Add your plugin description here
 */
export default function autoTypeRoute(
  props: autoTypeRoutePluginOptions
): FrameMasterPlugin {
  const {
    routerOptions,
    importAs = "frame-master-plugin-auto-type-route/routes",
  } = props;

  const getRoutes = () => {
    const router = new Bun.FileSystemRouter(routerOptions);
    router.reload();
    return Object.keys(router.routes);
  };

  const writeRoutes = async () => {
    const typeModule = routeToTypeModuleTypes(getRoutes(), importAs);
    await Bun.write(PATH_TO_TYPES, typeModule);
  };

  return {
    name,
    version,
    async createContext(config) {
      writeRoutes();
    },

    fileSystemWatchDir: [routerOptions.dir],

    async onFileSystemChange(_, __, abs) {
      if (!abs.startsWith(normalize(routerOptions.dir))) return;
      await writeRoutes();
    },

    requirement: {
      frameMasterVersion: "^3.0.0",
      bunVersion: ">=1.2.0",
    },
  };
}
