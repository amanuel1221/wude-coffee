import PropTypes from "prop-types";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";

import {
  HiExclamationTriangle,
  HiXMark,
  HiTrash,
  HiPhoto,
} from "react-icons/hi2";

const DeleteConfirmModal = ({
  isOpen,
  item,
  onClose,
  onConfirm,
  isDeleting = false,
}) => {
  const { t } = useTranslation();

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && isOpen && !isDeleting) {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, isDeleting, onClose]);

  if (!isOpen || !item) {
    return null;
  }

  const handleConfirm = () => {
    if (isDeleting) {
      return;
    }

    onConfirm(item);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/45 p-5 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isDeleting) {
          onClose();
        }
      }}
    >
      <div className="w-full max-w-md overflow-hidden rounded-2xl bg-white shadow-2xl">
        <div className="flex items-start justify-between gap-4 p-6">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-red-50 text-red-500">
            <HiExclamationTriangle
              aria-hidden="true"
              className="text-xl"
            />
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            aria-label={t("deleteConfirmModal.close")}
            className="flex h-9 w-9 items-center justify-center rounded-full text-coffee-muted transition-colors hover:bg-coffee-surface hover:text-coffee-dark disabled:cursor-not-allowed disabled:opacity-50"
          >
            <HiXMark aria-hidden="true" className="text-xl" />
          </button>
        </div>

        <div className="px-6 pb-6">
          <p className="text-[9px] font-semibold uppercase tracking-[0.2em] text-red-500">
            {t("deleteConfirmModal.permanentAction")}
          </p>

          <h2
            id="delete-modal-title"
            className="mt-2 font-display text-2xl leading-tight text-coffee-dark"
          >
            {t("deleteConfirmModal.title")}
          </h2>

          <p className="mt-3 text-sm leading-6 text-coffee-muted">
            {t("deleteConfirmModal.description", {
              name: item.name,
            })}
          </p>

          <div className="mt-5 flex items-center gap-3 rounded-xl bg-coffee-surface p-3">
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-white">
              {item.image ? (
                <img
                  src={item.image}
                  alt={
                    item.name ||
                    t("deleteConfirmModal.menuThumbnail")
                  }
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center text-coffee-muted">
                  <HiPhoto
                    aria-hidden="true"
                    className="text-lg"
                  />

                  <span className="text-[8px]">
                    {t("deleteConfirmModal.noImage")}
                  </span>
                </div>
              )}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-coffee-dark">
                {item.name}
              </p>

              <p className="mt-0.5 text-[10px] capitalize text-coffee-muted">
                {item.category}
              </p>

              <p className="mt-1 text-xs font-semibold text-ethiopian-green">
                {item.price} ETB
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col-reverse gap-3 border-t border-coffee-dark/10 bg-[#FCFCFA] p-5 sm:flex-row sm:justify-end">
          <button
            type="button"
            onClick={onClose}
            disabled={isDeleting}
            className="rounded-xl border border-coffee-dark/10 px-5 py-3 text-sm font-semibold text-coffee-muted transition-colors hover:bg-coffee-surface hover:text-coffee-dark disabled:cursor-not-allowed disabled:opacity-50"
          >
            {t("deleteConfirmModal.cancel")}
          </button>

          <button
            type="button"
            onClick={handleConfirm}
            disabled={isDeleting}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 text-sm font-semibold text-white transition-all hover:bg-red-700 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isDeleting ? (
              <>
                <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                {t("deleteConfirmModal.deleting")}
              </>
            ) : (
              <>
                <HiTrash aria-hidden="true" />
                {t("deleteConfirmModal.deleteItem")}
              </>
            )}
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
  isDeleting: PropTypes.bool,
};

export default DeleteConfirmModal;