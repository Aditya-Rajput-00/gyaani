import { useEffect, useId, useRef, type ReactNode } from 'react';
import { Button } from './Button';
import './components.css';

export interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  footer?: ReactNode;
  children: ReactNode;
}

export function Modal({ open, onClose, title, footer, children }: ModalProps) {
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
      className="gy-dialog gy-dialog--modal"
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
          <Button variant="icon" aria-label="Close dialog" onClick={onClose}>
            ×
          </Button>
        </div>
        <div className="gy-dialog__body">{children}</div>
        {footer && <div className="gy-dialog__footer">{footer}</div>}
      </div>
    </dialog>
  );
}

export interface ConfirmDialogProps {
  open: boolean;
  title: string;
  description: string;
  confirmLabel?: string;
  cancelLabel?: string;
  destructive?: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export function ConfirmDialog({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  destructive = false,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const cancelRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      openerRef.current = document.activeElement as HTMLElement | null;
      if (!dialog.open) dialog.showModal();
      // Keep Cancel focused by default so accidental Enter never triggers confirm.
      cancelRef.current?.focus();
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
      className="gy-dialog gy-dialog--modal"
      role="alertdialog"
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onCancel();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) onCancel();
      }}
    >
      <div className="gy-dialog__surface">
        <div className="gy-dialog__header">
          <h2 id={titleId} className="gy-dialog__title">
            {destructive && (
              <svg
                className="gy-icon"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                style={{ color: 'var(--state-error-text)' }}
              >
                <path d="M8 1.75 14.5 13.5h-13L8 1.75Z" stroke="currentColor" strokeWidth="1.5" />
                <path d="M8 6v3.5M8 11.25v.25" stroke="currentColor" strokeWidth="1.5" />
              </svg>
            )}
            <span>{title}</span>
          </h2>
        </div>
        <div className="gy-dialog__body">
          <p>{description}</p>
        </div>
        <div className="gy-dialog__footer">
          <button
            ref={cancelRef}
            type="button"
            className="gy-btn gy-btn--secondary"
            onClick={onCancel}
          >
            {cancelLabel}
          </button>
          <Button variant={destructive ? 'destructive' : 'primary'} onClick={onConfirm}>
            {confirmLabel}
          </Button>
        </div>
      </div>
    </dialog>
  );
}
