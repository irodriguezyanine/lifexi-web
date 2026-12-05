export default function Loading() {
  return (
    <div className="adm-skel" aria-busy="true" aria-live="polite">
      <div className="adm-skel-line lg" />
      <div className="adm-skel-line" style={{ width: "72%" }} />
      <div className="adm-skel-card" />
      <div className="adm-skel-card" />
      <div className="adm-skel-card" />
    </div>
  );
}
