import { store } from '../store/store';
import { addToast, removeToast } from '../store/toastSlice';

type ToastType = 'success' | 'error' | 'info';

function push(type: ToastType, message: string) {
  const id =
    // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
    (globalThis.crypto?.randomUUID?.() ?? String(Date.now() + Math.random()));
  store.dispatch(addToast({ id, type, message }));
  // auto-dismiss after 5s (web parity)
  window.setTimeout(() => {
    store.dispatch(removeToast(id));
  }, 5000);
}

export const toast = {
  success: (message: string) => push('success', message),
  error: (message: string) => push('error', message),
  info: (message: string) => push('info', message),
};

// Backwards-compatible helpers (so existing imports keep working)
export const toastSuccess = toast.success;
export const toastError = toast.error;
export const toastInfo = toast.info;

