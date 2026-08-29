import PropTypes from "prop-types";
import {
  HiExclamationTriangle,
  HiXMark,
} from "react-icons/hi2";

const DeleteConfirmModal = ({
  isOpen,
  item,
  onClose,
  onConfirm,
}) => {
  if (!isOpen || !item) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/45 p-5 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl sm:p-7">

        {/* Top */}
        <div className="flex items-start justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-red-50 text-red-500">
            <HiExclamationTriangle className="text-xl" />
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close delete confirmation"
            className="flex h-9 w-9 items-center justify-center rounded-full text-coffee-muted transition-colors hover:bg-coffee-surface hover:text-coffee-dark focus:outline-none"
          >
            <HiXMark className="text-xl" />
          </button>
        </div>

        <h2 className="mt-5 font-display text-2xl text-coffee-dark">
          Delete this item?
        </h2>

        <p className="mt-3 text-sm leading-6 text-coffee-muted">
          You are about to delete{" "}
          <span className="font-semibold text-coffee-dark">
            {item.name}
          </span>
          . This action cannot be undone.
        </p>

        <div className="mt-7 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-coffee-dark/10 px-5 py-3 text-sm font-semibold text-coffee-muted transition-colors hover:bg-coffee-surface hover:text-coffee-dark"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={onConfirm}
            className="rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-red-700"
          >
            Delete Item
          </button>
        </div>
      </div>
    </div>
  );
};

DeleteConfirmModal.propTypes = {
  isOpen: PropTypes.bool.isRequired,
  item: PropTypes.object,
  onClose: PropTypes.func.isRequired,
  onConfirm: PropTypes.func.isRequired,
};

export default DeleteConfirmModal;