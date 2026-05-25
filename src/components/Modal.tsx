import ReactDOM from "react-dom";

type ModalProps = {
  title: string;
  message: string;
  onClose: () => void;
};

function Modal({ title, message, onClose }: ModalProps) {
  const modalRoot = document.getElementById("modal-root");

  if (!modalRoot) {
    return null;
  }

  return ReactDOM.createPortal(
    <div className="modal-backdrop">
      <div className="modal">
        <h2>{title}</h2>
        <p>{message}</p>

        <button className="button" onClick={onClose}>
          Close
        </button>
      </div>
    </div>,
    modalRoot
  );
}

export default Modal;