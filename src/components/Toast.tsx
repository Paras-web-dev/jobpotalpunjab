import { Check } from "@/components/icons";

export default function Toast({ message }: { message: string | null }) {
  if (!message) return null;

  return (
    <div className="toast fixed bottom-6 right-6 z-[9999] flex items-center gap-2.5 rounded-[10px] border border-[var(--border)] bg-[var(--page)] px-4 py-3 shadow-[0_14px_44px_rgba(28,43,58,.14)]">
      <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-md border border-[var(--gold-b)] bg-[var(--gold-dim)] text-[var(--gold)]">
        <Check className="h-3.5 w-3.5" />
      </div>
      <span className="max-w-[220px] text-[0.8rem] font-semibold text-[var(--ink)]">{message}</span>
    </div>
  );
}