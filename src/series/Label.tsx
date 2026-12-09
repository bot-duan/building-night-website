export function Label({ children }: { children: React.ReactNode }) {
  return (
    <div className="eyebrow">
      <span className="tiny-square" />
      {children}
    </div>
  );
}
