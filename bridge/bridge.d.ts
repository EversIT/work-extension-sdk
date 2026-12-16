export declare const PROTOCOL: 1;

export type ErrorCode =
  | 'forbidden' | 'not_found' | 'invalid' | 'too_large' | 'rate_limited' | 'quota_exceeded'
  | 'conflict' | 'unsupported' | 'unavailable' | 'internal' | 'timeout';

export declare class BridgeError extends Error {
  code: ErrorCode;
  constructor(code: ErrorCode, message: string);
}

export type Scope = 'user' | 'app';
export type Mode = 'light' | 'dark';

export interface Context {
  protocol: 1;
  app: { id: string; version: string; installationId: string };
  placement: { type: string; id: string };
  locale: string;
  theme: { mode: Mode; accent: string };
  user: { id: string; displayName: string; email?: string };
  issue?: { id: string; key: string; [field: string]: unknown };
  project?: { id: string; key: string; name?: string };
  args: Record<string, unknown>;
}

export interface ApiResult<T = unknown> { status: number; body: T }

export interface HostEvents {
  'theme.changed': { mode: Mode; accent: string };
  'locale.changed': { locale: string };
  'context.changed': Context;
  visibility: { visible: boolean };
}

export declare class Bridge {
  capabilities: string[];
  call<T = unknown>(method: string, params?: unknown, opts?: { timeoutMs?: number }): Promise<T>;
  notify(method: string, params?: unknown): void;
  on<K extends keyof HostEvents>(event: K, fn: (data: HostEvents[K]) => void): () => boolean;
  ready(): void;
  context(): Promise<Context>;
  resize(height: number): Promise<{}>;
  toast(kind: 'info' | 'success' | 'error', message: string): Promise<{}>;
  navigate(to: { type: 'issue' | 'project'; key: string } | { type: 'appPage'; pageId: string }): Promise<{}>;
  close(): Promise<{}>;
  storage: {
    get(key: string, scope: Scope): Promise<{ value: unknown; version: number } | null>;
    set(key: string, scope: Scope, value: unknown, ifVersion?: number): Promise<{ version: number }>;
    delete(key: string, scope: Scope, ifVersion?: number): Promise<{}>;
    list(scope: Scope, opts?: { prefix?: string; limit?: number; cursor?: string }): Promise<{ keys: string[]; cursor?: string }>;
  };
  api<T = unknown>(method: string, path: string, opts?: { query?: Record<string, string>; body?: unknown }): Promise<ApiResult<T>>;
  app<T = unknown>(method: string, path: string, opts?: { query?: Record<string, string>; body?: unknown }): Promise<ApiResult<T>>;
}

export declare function connect(opts?: { win?: Window; timeoutMs?: number }): Promise<Bridge>;
