const SectionLabel = ({ label, centered = false }: { label: string; centered?: boolean }) => (
  <div className={`section-label ${centered ? "justify-center" : ""}`}>
    <span>{label}</span>
    <div className="section-line" />
  </div>
);

export default SectionLabel;
