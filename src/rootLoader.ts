import type { DataNode } from "schema-node-core";

/**
 * Handles the lazy loading state of nodes owned by an application root.
 * App level view packages register an implementation, so the generic schema
 * view can support lazily loaded root fields without depending on the app layer.
 */
export interface IRootNodeLoader {
  /** Whether the loader owns the given node */
  match(node: DataNode): boolean;
  /** Whether the data of the node has been loaded */
  isLoaded(node: DataNode): boolean;
  /** Loads the data of the node */
  load(node: DataNode): Promise<void>;
  /** Subscribes the loaded state change of the node, returns the unsubscribe handle */
  subscribe(node: DataNode, handler: (loaded: boolean) => void): Function;
}

let rootNodeLoader: IRootNodeLoader | undefined;

/** Registers the root node loader, used by app level view packages */
export function regRootNodeLoader(loader: IRootNodeLoader) {
  rootNodeLoader = loader;
}

/** Gets the registered root node loader */
export function getRootNodeLoader(): IRootNodeLoader | undefined {
  return rootNodeLoader;
}
