const SectionLabel = ({ label }: { label: string }) => (
  <div className="section-label">
    <span>{label}</span>
    <div className="section-line" />
    <div className="section-dash" />
  </div>
);

export default SectionLabel;
