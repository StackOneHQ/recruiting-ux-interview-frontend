type Listener = (msg: string) => void;

let listeners: Listener[] = [];

export function onToast(listener: Listener) {
  listeners.push(listener);
  return () => {
    listeners = listeners.filter((l) => l !== listener);
  };
}

export function showError(msg = 'Something went wrong') {
  listeners.forEach((l) => l(msg));
}
