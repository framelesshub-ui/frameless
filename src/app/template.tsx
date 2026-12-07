/** Re-mounts on every route change, giving each page a soft enter transition. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="fx-page-enter">{children}</div>;
}
