import React from "react";
import "../styles/modal.css";

interface ModalProps {
  isOpen: boolean;
  title?: string;
  placeholder?: string;
  onClose: () => void;
  onSubmit: (value: string) => void;
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  title = "Add Card",
  placeholder = "Enter card title...",
  onClose,
  onSubmit,
}) => {
  const [value, setValue] = React.useState("");

  if (!isOpen) return null;

  const handleSubmit = () => {
    if (!value.trim()) return;
    onSubmit(value.trim());
    setValue("");
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>{title}</h3>

        <input
          autoFocus
          value={value}
          placeholder={placeholder}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        />

        <div className="modal-actions">
          <button className="btn cancel" onClick={onClose}>
            Cancel
          </button>
          <button className="btn primary" onClick={handleSubmit}>
            Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default Modal;
