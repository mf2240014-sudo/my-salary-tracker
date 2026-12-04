import {AlertTriangle} from 'lucide-react';
import {useLanguage} from '../i18n/LanguageContext';

interface ResetModalProps {
  isOpen: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export function ResetModal({isOpen, onCancel, onConfirm}: ResetModalProps) {
  const {t} = useLanguage();
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-dialog-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
    >
      <div className="w-full max-w-md bg-[#0b1324] border border-rose-500/35 rounded-3xl p-6 shadow-[0_0_40px_rgba(244,63,94,0.2)]">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-rose-500/15 border border-rose-400/35 text-rose-400 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-5 h-5" aria-hidden="true" />
          </div>
          <div>
            <h2
              id="reset-dialog-title"
              className="text-lg font-bold text-white leading-[1.5]"
            >
              {t.resetModal.title}
            </h2>
            <p className="text-sm font-medium text-slate-300 mt-1 leading-[1.5]">
              {t.resetModal.description}
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5">
          <button
            type="button"
            aria-label={t.cancel}
            onClick={onCancel}
            className="min-h-[44px] px-4 py-2 text-sm font-semibold text-slate-200 bg-white/10 hover:bg-white/15 rounded-xl transition-colors cursor-pointer"
          >
            {t.cancel}
          </button>
          <button
            type="button"
            aria-label={t.resetModal.confirmBtn}
            onClick={onConfirm}
            className="min-h-[44px] px-4 py-2 text-sm font-bold text-white bg-rose-600 hover:bg-rose-500 rounded-xl transition-colors cursor-pointer"
          >
            {t.resetModal.confirmBtn}
          </button>
        </div>
      </div>
    </div>
  );
}
