type ProgressProps = {
  value: number;
};

export function Progress({ value }: ProgressProps) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-[#e6edf4]">
      <div
        className="h-full rounded-full bg-accent transition-all"
        style={{ width: `${value}%` }}
      />
    </div>
  );
}
