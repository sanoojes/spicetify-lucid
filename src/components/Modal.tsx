import UI from "@/components/ui";
import React, { useEffect } from "react";
import ReactDOM from "react-dom";

type ModalProps = {
  isOpen: boolean;
  title: string;
  children: React.ReactNode;
  onClose: () => void;
};

const Modal: React.FC<ModalProps> = ({ isOpen, title, children, onClose }) => {
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div className="lucid-modal-overlay" style={{ zIndex: 20 }} onClick={onClose}>
      <div
        className="lucid-modal"
        role="dialog"
        aria-label={title}
        aria-modal="true"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="lucid-modal-container">
          <div className="lucid-modal-header">
            <h1 className="lucid-modal-title">{title}</h1>
            <div className="btn-wrapper">
              <UI.HeaderButtons closeModal={onClose} />
            </div>
          </div>
          <div className="lucid-modal-body">
            <main className="lucid-modal-content">{children}</main>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default Modal;
