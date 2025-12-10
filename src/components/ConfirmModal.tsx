type Props = {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
  message?: string;
};

export default function ConfirmModal({ open, onCancel, onConfirm, message }: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-fade-in"
        onClick={onCancel}
      />

      <div className="relative bg-white rounded-xl shadow-2xl w-[90%] max-w-sm p-6 animate-scale-in">
        <h2 className="text-xl font-semibold text-center text-gray-800 mb-2">
          Confirmación
        </h2>

        <p className="text-gray-600 text-center mb-6">
          {message || "¿Confirmar esta acción?"}
        </p>

        <div className="flex gap-4 justify-center">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300 font-semibold transition cursor-pointer"
          >
            Cancelar
          </button>

          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 font-semibold transition cursor-pointer"
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>
  );
}