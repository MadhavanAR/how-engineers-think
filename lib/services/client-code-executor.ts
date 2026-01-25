/**
 * Client-Side Code Execution Service
 *
 * Executes Python and C++ code entirely in the browser using:
 * - Pyodide for Python execution
 * - WebAssembly for C++ compilation and execution
 */

export interface ExecutionResult {
  success: boolean;
  output?: string;
  error?: string;
  executionTime?: number;
  compiled?: boolean;
}

// Lazy load Pyodide
let pyodidePromise: Promise<any> | null = null;
let stdoutBuffer = '';
let stderrBuffer = '';
let isLoadingPyodide = false;

/**
 * Check if Pyodide is currently loading
 */
export function isPyodideLoading(): boolean {
  return isLoadingPyodide;
}

/**
 * Initialize Pyodide for Python execution
 * Uses the official Pyodide loading method
 */
async function initPyodide(): Promise<any> {
  if (pyodidePromise) {
    return pyodidePromise;
  }

  pyodidePromise = (async () => {
    if (typeof window === 'undefined') {
      throw new Error('Pyodide can only be loaded in browser environment');
    }

    isLoadingPyodide = true;

    try {
      // Check if Pyodide is already loaded and initialized
      // @ts-ignore
      if (window.pyodide) {
        isLoadingPyodide = false;
        // @ts-ignore
        return window.pyodide;
      }

      // Check if loadPyodide is already available
      // @ts-ignore
      if (window.loadPyodide) {
        try {
          // @ts-ignore
          const { loadPyodide } = window;
          const pyodide = await loadPyodide({
            indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.27.0/full/',
          });

          // Store globally for reuse
          // @ts-ignore
          window.pyodide = pyodide;

          // Set up stdout/stderr capture
          pyodide.setStdout({
            batched: (text: string) => {
              stdoutBuffer += text;
            },
          });
          pyodide.setStderr({
            batched: (text: string) => {
              stderrBuffer += text;
            },
          });

          isLoadingPyodide = false;
          return pyodide;
        } catch (error: any) {
          isLoadingPyodide = false;
          throw new Error(`Failed to initialize Pyodide: ${error.message || String(error)}`);
        }
      }

      // Try loading Pyodide using dynamic import first (more reliable)
      try {
        // @ts-ignore - Pyodide may be available as a module
        const pyodideModule =
          await import('https://cdn.jsdelivr.net/pyodide/v0.27.0/full/pyodide.mjs');
        if (pyodideModule.loadPyodide) {
          const pyodide = await pyodideModule.loadPyodide({
            indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.27.0/full/',
          });
          // @ts-ignore
          window.pyodide = pyodide;
          pyodide.setStdout({
            batched: (text: string) => {
              stdoutBuffer += text;
            },
          });
          pyodide.setStderr({
            batched: (text: string) => {
              stderrBuffer += text;
            },
          });
          isLoadingPyodide = false;
          return pyodide;
        }
      } catch (importError) {
        // Dynamic import failed, fall back to script tag
        console.log('Dynamic import failed, trying script tag method...');
      }

      // Load Pyodide using script tag (fallback method)
      return new Promise((resolve, reject) => {
        // Check if script is already being loaded
        const existingScript = document.querySelector(
          'script[src*="pyodide"]'
        ) as HTMLScriptElement;
        if (existingScript) {
          // Check if the existing script has an error
          if (existingScript.dataset.error === 'true') {
            isLoadingPyodide = false;
            // Don't reject - let backend fallback handle it silently
            reject(new Error('Pyodide CDN unavailable - using backend fallback'));
            return;
          }

          // Poll for loadPyodide to be available
          const checkInterval = setInterval(async () => {
            try {
              // @ts-ignore
              if (window.loadPyodide) {
                clearInterval(checkInterval);
                // @ts-ignore
                const { loadPyodide } = window;
                const pyodide = await loadPyodide({
                  indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.27.0/full/',
                });

                // @ts-ignore
                window.pyodide = pyodide;
                pyodide.setStdout({
                  batched: (text: string) => {
                    stdoutBuffer += text;
                  },
                });
                pyodide.setStderr({
                  batched: (text: string) => {
                    stderrBuffer += text;
                  },
                });

                isLoadingPyodide = false;
                resolve(pyodide);
              }
            } catch (error: any) {
              clearInterval(checkInterval);
              isLoadingPyodide = false;
              reject(new Error(`Failed to initialize Pyodide: ${error?.message || String(error)}`));
            }
          }, 100);

          // Timeout after 30 seconds
          setTimeout(() => {
            clearInterval(checkInterval);
            isLoadingPyodide = false;
            reject(new Error('Timeout waiting for Pyodide to load'));
          }, 30000);

          return;
        }

        // Try multiple CDN sources
        const cdnSources = [
          'https://cdn.jsdelivr.net/pyodide/v0.27.0/full/pyodide.js',
          'https://unpkg.com/pyodide@0.27.0/pyodide.js',
        ];

        let currentCdnIndex = 0;
        let script: HTMLScriptElement | null = null;

        const tryLoadScript = (cdnUrl: string) => {
          // Remove previous script if it exists
          if (script && script.parentNode) {
            script.parentNode.removeChild(script);
          }

          script = document.createElement('script');
          script.src = cdnUrl;
          script.type = 'text/javascript';
          script.async = true;
          script.crossOrigin = 'anonymous';

          script.onload = async () => {
            try {
              // Wait for Pyodide to be fully available (with retries)
              let attempts = 0;
              const maxAttempts = 150; // 15 seconds total

              while (attempts < maxAttempts) {
                // @ts-ignore
                const loadPyodide = window.loadPyodide || (window as any).pyodide?.loadPyodide;

                if (loadPyodide) {
                  try {
                    const pyodide = await loadPyodide({
                      indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.27.0/full/',
                    });

                    // Store globally for reuse
                    // @ts-ignore
                    window.pyodide = pyodide;
                    pyodide.setStdout({
                      batched: (text: string) => {
                        stdoutBuffer += text;
                      },
                    });
                    pyodide.setStderr({
                      batched: (text: string) => {
                        stderrBuffer += text;
                      },
                    });

                    isLoadingPyodide = false;
                    resolve(pyodide);
                    return;
                  } catch (loadError: any) {
                    isLoadingPyodide = false;
                    reject(
                      new Error(
                        `Failed to initialize Pyodide: ${loadError.message || String(loadError)}`
                      )
                    );
                    return;
                  }
                }

                await new Promise(resolve => setTimeout(resolve, 100));
                attempts++;
              }

              isLoadingPyodide = false;
              reject(
                new Error(
                  'loadPyodide function not available after loading script. Will use backend fallback.'
                )
              );
            } catch (error: any) {
              isLoadingPyodide = false;
              reject(new Error(`Failed to initialize Pyodide: ${error.message || String(error)}`));
            }
          };

          script.onerror = () => {
            // Mark script as failed
            if (script) {
              script.dataset.error = 'true';
            }

            // Try next CDN source
            currentCdnIndex++;
            if (currentCdnIndex < cdnSources.length) {
              tryLoadScript(cdnSources[currentCdnIndex]);
            } else {
              // All CDNs failed - reject silently to allow backend fallback
              isLoadingPyodide = false;
              reject(new Error('Pyodide CDN unavailable - using backend fallback'));
            }
          };

          document.head.appendChild(script);
        };

        // Start with first CDN
        tryLoadScript(cdnSources[0]);
      });
    } catch (error: any) {
      isLoadingPyodide = false;
      throw error;
    }
  })();

  return pyodidePromise;
}

/**
 * Execute Python code using Pyodide
 */
export async function executePython(code: string): Promise<ExecutionResult> {
  const startTime = performance.now();

  try {
    const pyodide = await initPyodide();

    // Clear previous output
    stdoutBuffer = '';
    stderrBuffer = '';

    // Execute code
    try {
      await pyodide.runPythonAsync(code);
      const executionTime = Math.round(performance.now() - startTime);

      return {
        success: true,
        output: stdoutBuffer || (stderrBuffer ? undefined : 'Code executed successfully'),
        error: stderrBuffer || undefined,
        executionTime,
      };
    } catch (error: any) {
      const executionTime = Math.round(performance.now() - startTime);
      return {
        success: false,
        error: error.message || String(error),
        executionTime,
      };
    }
  } catch (error: any) {
    const errorMessage = error.message || String(error);

    // Try fallback to backend API if available (silently suppress CDN errors)
    if (
      errorMessage.includes('Failed to load Pyodide') ||
      errorMessage.includes('CDN') ||
      errorMessage.includes('unavailable') ||
      errorMessage.includes('backend fallback')
    ) {
      try {
        // Silently fallback to backend - don't log errors for expected CDN failures
        const response = await fetch('/api/execute', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ code, language: 'python' }),
        });

        if (response.ok) {
          const result = await response.json();
          return result;
        }
      } catch (apiError) {
        // Only log if backend also fails
        console.error('Backend API execution failed:', apiError);
      }
    }

    // Provide helpful error message (only if backend fallback also failed)
    let userMessage = errorMessage;
    if (
      errorMessage.includes('Failed to load Pyodide') ||
      errorMessage.includes('CDN') ||
      errorMessage.includes('unavailable')
    ) {
      // If we got here, backend fallback also failed
      userMessage =
        'Unable to execute Python code. Both client-side and server-side execution failed.\n\nPlease check:\n• Your internet connection\n• Browser console for detailed errors\n• Server availability if using backend fallback';
    } else if (
      errorMessage.includes('loadPyodide not available') ||
      errorMessage.includes('Timeout')
    ) {
      userMessage =
        'Python runtime is taking longer than expected to load. Please wait a moment and try again.';
    }

    return {
      success: false,
      error: userMessage,
    };
  }
}

/**
 * Compile C++ code
 * Uses backend API for actual compilation
 */
export async function compileCpp(code: string): Promise<ExecutionResult> {
  const startTime = performance.now();

  try {
    // Use backend API for actual compilation
    const response = await fetch('/api/execute', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        code,
        language: 'cpp',
        action: 'compile',
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
      throw new Error(errorData.error || `HTTP ${response.status}`);
    }

    const result: ExecutionResult = await response.json();
    const executionTime = Math.round(performance.now() - startTime);

    return {
      ...result,
      executionTime: result.executionTime || executionTime,
    };
  } catch (error: any) {
    const executionTime = Math.round(performance.now() - startTime);

    // Fallback to basic syntax checking if backend is unavailable
    const hasMain = code.includes('int main') || code.includes('void main');

    if (!hasMain) {
      return {
        success: false,
        error: 'C++ code must have a main() function',
        compiled: false,
        executionTime,
      };
    }

    const errorMessage = error.message || String(error);

    if (errorMessage.includes('fetch') || errorMessage.includes('network')) {
      return {
        success: false,
        error:
          'C++ compilation requires a backend service. The backend API is currently unavailable. Basic syntax check passed (has main function), but full compilation cannot be performed.',
        compiled: false,
        executionTime,
      };
    }

    return {
      success: false,
      error: errorMessage,
      compiled: false,
      executionTime,
    };
  }
}

/**
 * Execute C++ code
 * Falls back to backend API since full browser execution requires WASM compilation
 */
export async function executeCpp(code: string): Promise<ExecutionResult> {
  const startTime = performance.now();

  try {
    // Try to use backend API as fallback (since full C++ execution in browser requires WASM)
    console.log('C++ execution: Attempting to use backend API...');

    const response = await fetch('/api/execute', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        code,
        language: 'cpp',
        action: 'run',
      }),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ error: 'Unknown error' }));
      throw new Error(errorData.error || `HTTP ${response.status}`);
    }

    const result: ExecutionResult = await response.json();
    const executionTime = Math.round(performance.now() - startTime);

    return {
      ...result,
      executionTime: result.executionTime || executionTime,
    };
  } catch (error: any) {
    const executionTime = Math.round(performance.now() - startTime);

    // If backend is also unavailable, provide helpful message
    const errorMessage = error.message || String(error);

    if (errorMessage.includes('fetch') || errorMessage.includes('network')) {
      return {
        success: false,
        error:
          'C++ execution requires a backend service. The backend API is currently unavailable. Please check your connection or use Python for browser-based execution.',
        executionTime,
      };
    }

    return {
      success: false,
      error: errorMessage,
      executionTime,
    };
  }
}

/**
 * Execute code based on language
 */
export async function executeCode(
  code: string,
  language: 'python' | 'cpp',
  action?: 'compile' | 'run'
): Promise<ExecutionResult> {
  if (language === 'python') {
    return executePython(code);
  }

  if (language === 'cpp') {
    if (action === 'compile') {
      return compileCpp(code);
    }
    return executeCpp(code);
  }

  return {
    success: false,
    error: `Unsupported language: ${language}`,
  };
}

/**
 * Check if Pyodide is available
 */
export function isPythonSupported(): boolean {
  return typeof window !== 'undefined';
}

/**
 * Check if C++ execution is fully supported
 */
export function isCppFullySupported(): boolean {
  // C++ full execution requires WebAssembly compilation
  // For now, return false as we only support compilation checking
  return false;
}
