const dialogs = new Map(
  Array.from(document.querySelectorAll<HTMLDialogElement>('dialog[data-project-path]'),
    (dialog) => [dialog.dataset.projectPath, dialog] as const),
);

let activeDialog: HTMLDialogElement | undefined;
let closing = false;

function syncDialog() {
  const nextDialog = dialogs.get(location.pathname);

  if (activeDialog !== nextDialog) {
    activeDialog?.close();
    activeDialog = nextDialog;
    activeDialog?.showModal();
  }
}

function dismissDialog() {
  if (closing) return;
  closing = true;
  history.back();
}

document.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
      event.shiftKey || event.altKey || !(event.target instanceof Element)) return;

  const link = event.target.closest<HTMLAnchorElement>('a[data-project-link]');
  if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;

  const destination = new URL(link.href);
  if (destination.origin !== location.origin || !dialogs.has(destination.pathname)) return;

  event.preventDefault();
  if (closing || activeDialog) return;

  link.focus({ preventScroll: true });
  history.pushState(null, '', destination);
  syncDialog();
});

window.addEventListener('popstate', () => {
  if (closing && location.pathname === '/') history.replaceState(history.state, '', '/');
  closing = false;
  syncDialog();
});

for (const dialog of dialogs.values()) {
  dialog.querySelector('.case-study__close')?.addEventListener('click', dismissDialog);

  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    dismissDialog();
  });

  let startedOnBackdrop = false;
  dialog.addEventListener('pointerdown', (event) => {
    startedOnBackdrop = event.target === dialog;
  });
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog && startedOnBackdrop) dismissDialog();
    startedOnBackdrop = false;
  });
}
