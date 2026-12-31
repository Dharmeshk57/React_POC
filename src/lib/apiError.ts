import axios from 'axios';

// Turns anything thrown by a request into a message a user can read.
// `catch` gives `unknown` in strict TypeScript, so we narrow it step by step instead of using `any`.
export function getErrorMessage(error: unknown): string {
  // axios.isAxiosError is a type guard: inside this block `error` is typed as AxiosError
  if (axios.isAxiosError(error)) {
    if (error.code === 'ECONNABORTED') {
      return 'The server took too long to respond. Please try again.';
    }
    if (!error.response) {
      // No response at all: server down, wrong URL or network failure
      return 'Cannot reach the server. Is the API running (npm run api)?';
    }
    if (error.response.status === 404) {
      return 'That task no longer exists. Refresh the list.';
    }
    return `The server returned an error (${error.response.status}). Please try again.`;
  }
  if (error instanceof Error) {
    return error.message;
  }
  return 'Something went wrong.';
}

// True when a request was cancelled on purpose (for example, the component unmounted)
export function isCancelled(error: unknown): boolean {
  return axios.isCancel(error);
}
