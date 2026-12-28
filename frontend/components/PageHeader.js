/**
 * PageHeader — v5
 * Full-width navy band with leaf texture used at the top of every inner
 * page: eyebrow, Fraunces title, lead, optional actions and an optional
 * right-hand slot (e.g. a proof panel or key facts).
 */

export default function PageHeader({ eyebrow, title, lead, actions, aside, children }) {
  return (
    <header className="bg-navy-band tex-leaf text-white pt-[8.5rem] pb-16 sm:pt-40 sm:pb-20">
      <div className={`container-site ${aside ? 'grid lg:grid-cols-[1.1fr_0.9fr] gap-12 items-end' : ''}`}>
        <div className="max-w-3xl">
          {eyebrow && <p className="eyebrow-on-navy mb-5">{eyebrow}</p>}
          <h1 className="text-[2.6rem] sm:text-6xl lg:text-[4.25rem] leading-[1.03] tracking-[-0.035em]">{title}</h1>
          {lead && <p className="text-lg sm:text-[1.15rem] text-white/75 leading-relaxed mt-6 max-w-2xl">{lead}</p>}
          {actions && <div className="flex flex-wrap gap-3 mt-9">{actions}</div>}
          {children}
        </div>
        {aside && <div>{aside}</div>}
      </div>
    </header>
  );
}
