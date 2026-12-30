import { Minus, Plus, Trash } from "lucide-react";

type Props = {
  value: number;
  onChange: (n: number) => void;
  onRemove?: () => void;
};

export default function QuantityStepper({ value, onChange, onRemove }: Props) {
  const remove = value === 1 && onRemove;
  return (
    <div className="inline-flex items-center rounded-full border border-slate-200 text-sm">
      <button
        type="button"
        aria-label={remove ? "Hapus" : "Kurangi"}
        onClick={() => (remove ? onRemove() : onChange(value - 1))}
        className="grid size-10 place-items-center"
      >
        {remove ? <Trash className="size-4" /> : <Minus className="size-4" />}
      </button>
      <span className="w-8 text-center font-semibold">{value}</span>
      <button
        type="button"
        aria-label="Tambah"
        onClick={() => onChange(value + 1)}
        className="grid size-10 place-items-center"
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}
