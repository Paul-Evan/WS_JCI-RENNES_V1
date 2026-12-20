import { useEffect, useRef, type ReactNode } from 'react';
import { X } from 'lucide-react';
export function MenuPanel({
  open,
  onClose,
  children,
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !open) return;
    const previous = document.activeElement;
    const overflow = document.body.style.overflow;
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      dialog.close();
      document.body.style.overflow = overflow;
      if (
        previous instanceof HTMLElement &&
        previous.isConnected &&
        previous.getClientRects().length
      )
        previous.focus();
      else document.getElementById('main-content')?.focus();
    };
  }, [open]);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog || !open) return;
    const outside = (e: MouseEvent) => {
      if (e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
        onClose();
    };
    const trap = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const nodes = Array.from(dialog.querySelectorAll<HTMLElement>('a[href],button')).filter(
        (x) => x.getClientRects().length,
      );
      const first = nodes[0],
        last = nodes.at(-1);
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
    dialog.addEventListener('click', outside);
    dialog.addEventListener('keydown', trap);
    return () => {
      dialog.removeEventListener('click', outside);
      dialog.removeEventListener('keydown', trap);
    };
  }, [open, onClose]);
  return (
    <dialog
      id="priority-menu"
      ref={ref}
      className="menu-panel"
      aria-labelledby="menu-heading"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
    >
      <div className="panel-heading">
        <p id="menu-heading">À vous de faire le premier pas.</p>
        <button className="icon-button" onClick={onClose} aria-label="Fermer le menu">
          <X />
        </button>
      </div>
      {children}
      <p className="panel-signature">
        L’envie d’agir.
        <br />
        La force du collectif.
      </p>
    </dialog>
  );
}
