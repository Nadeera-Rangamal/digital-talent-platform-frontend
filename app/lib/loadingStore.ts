type LoadingListener = (count: number) => void;

let pendingRequests = 0;
const listeners = new Set<LoadingListener>();

const emit = () => {
  listeners.forEach((listener) => listener(pendingRequests));
};

export const startGlobalLoading = () => {
  pendingRequests += 1;
  emit();
};

export const stopGlobalLoading = () => {
  pendingRequests = Math.max(0, pendingRequests - 1);
  emit();
};

export const subscribeGlobalLoading = (listener: LoadingListener) => {
  listeners.add(listener);
  listener(pendingRequests);
  return () => {
    listeners.delete(listener);
  };
};
