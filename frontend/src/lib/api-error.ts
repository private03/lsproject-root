type ApiErrorOptions = {
  body?: unknown;
  status: number;
  statusText: string;
  url: string;
};

export class ApiError extends Error {
  readonly body: unknown;
  readonly status: number;
  readonly statusText: string;
  readonly url: string;

  constructor(message: string, options: ApiErrorOptions) {
    super(`API request failed (${options.status}): ${message}`);
    this.name = "ApiError";
    this.body = options.body;
    this.status = options.status;
    this.statusText = options.statusText;
    this.url = options.url;
  }
}
