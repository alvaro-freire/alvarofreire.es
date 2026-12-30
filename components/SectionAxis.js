/**
 * Tick-marked section baseline — the axis that separates sections.
 * `label` is the section name, rendered as its heading (h2) unless `as`
 * overrides it. `data-reveal` lets the ticks draw in on scroll.
 */
export default function SectionAxis({ label, as: Tag = 'h2' }) {
  return (
    <div className="section-axis mb-10 md:mb-14" data-reveal>
      <Tag className="heading-2 min-w-0 sm:whitespace-nowrap">{label}</Tag>
    </div>
  )
}
