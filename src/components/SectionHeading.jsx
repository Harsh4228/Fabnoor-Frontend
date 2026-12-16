import PropTypes from "prop-types";

const SectionHeading = ({ eyebrow, title, children }) => (
  <div className="text-center max-w-2xl mx-auto px-4 mb-8 md:mb-10">
    {eyebrow && <p className="text-[11px] md:text-xs tracking-[0.3em] uppercase text-gold font-semibold mb-2">{eyebrow}</p>}
    <h2 className="font-serif font-semibold text-3xl md:text-5xl text-primary leading-tight">{title}</h2>
    <div className="flex items-center justify-center gap-2 mt-3" aria-hidden="true">
      <span className="h-px w-12 bg-gold/60" />
      <span className="w-1.5 h-1.5 rotate-45 bg-gold" />
      <span className="h-px w-12 bg-gold/60" />
    </div>
    {children && <p className="mt-3 text-sm md:text-base text-stone-600">{children}</p>}
  </div>
);

SectionHeading.propTypes = {
  eyebrow: PropTypes.string,
  title: PropTypes.string.isRequired,
  children: PropTypes.node,
};

export default SectionHeading;
