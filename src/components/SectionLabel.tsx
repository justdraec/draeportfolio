const SectionLabel = ({ label, centered = false }: { label: string; centered?: boolean }) => (
  <div className={`section-label ${centered ? "justify-center" : ""}`}>
    <span>{label}</span>
    {centered && (
      <div className="w-10 h-[2px] bg-primary" />
    )}
  </div>
);

export default SectionLabel;
