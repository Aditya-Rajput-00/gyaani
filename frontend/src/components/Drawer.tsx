import { useEffect, useId, useRef, type ReactNode } from 'react';
import { Button } from './Button';
import './components.css';

export interface DrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  side?: 'left' | 'right';
  footer?: ReactNode;
  children: ReactNode;
}

export function Drawer({ open, onClose, title, side = 'right', footer, children }: DrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      openerRef.current = document.activeElement as HTMLElement | null;
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
      if (openerRef.current?.isConnected) openerRef.current.focus();
      openerRef.current = null;
    }

    return () => {
      if (dialog.open) dialog.close();
      if (open && openerRef.current?.isConnected) openerRef.current.focus();
      if (open) openerRef.current = null;
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className={`gy-dialog gy-dialog--drawer gy-dialog--drawer-${side}`}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <div className="gy-dialog__surface">
        <div className="gy-dialog__header">
          <h2 id={titleId} className="gy-dialog__title">
            {title}
          </h2>
          <Button variant="icon" aria-label="Close panel" onClick={onClose}>
            ×
          </Button>
        </div>
        <div className="gy-dialog__body">{children}</div>
        {footer && <div className="gy-dialog__footer">{footer}</div>}
      </div>
    </dialog>
  );
}

export type BottomSheetVariant = 'standard' | 'ask-ai';

export interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  /** Standard sheets cap at 85vh; Ask AI sheets cap at 92vh. */
  variant?: BottomSheetVariant;
  footer?: ReactNode;
  children: ReactNode;
}

export function BottomSheet({
  open,
  onClose,
  title,
  variant = 'standard',
  footer,
  children,
}: BottomSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      openerRef.current = document.activeElement as HTMLElement | null;
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
      if (openerRef.current?.isConnected) openerRef.current.focus();
      openerRef.current = null;
    }

    return () => {
      if (dialog.open) dialog.close();
      if (open && openerRef.current?.isConnected) openerRef.current.focus();
      if (open) openerRef.current = null;
    };
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className={`gy-dialog gy-dialog--sheet gy-dialog--sheet-${variant}`}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onClose();
      }}
    >
      <div className="gy-dialog__surface">
        <div className="gy-dialog__grabber" aria-hidden="true" />
        <div className="gy-dialog__header">
          <h2 id={titleId} className="gy-dialog__title">
            {title}
          </h2>
          <Button variant="icon" aria-label="Close sheet" onClick={onClose}>
            ×
          </Button>
        </div>
        <div className="gy-dialog__body">{children}</div>
        {footer && <div className="gy-dialog__footer">{footer}</div>}
      </div>
    </dialog>
  );
}
