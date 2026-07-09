/**
 * Type declarations for Pyodide CDN dynamic imports.
 * Pyodide is loaded at runtime from jsDelivr; no npm package types are available.
 */
declare module 'https://cdn.jsdelivr.net/pyodide/v0.27.0/full/pyodide.mjs' {
  export function loadPyodide(config: { indexURL: string }): Promise<PyodideRuntime>;
}

interface PyodideRuntime {
  runPythonAsync(code: string): Promise<unknown>;
  setStdout(options: { batched: (text: string) => void }): void;
  setStderr(options: { batched: (text: string) => void }): void;
}

interface Window {
  pyodide?: PyodideRuntime;
  loadPyodide?: (config: { indexURL: string }) => Promise<PyodideRuntime>;
}
