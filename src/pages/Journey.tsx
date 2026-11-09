import PageHeader from '../components/PageHeader'
import Milestones from '../components/Milestones'
import ScrollVelocity from '../components/ui/ScrollVelocity'

export default function Journey() {
  return (
    <>
      <PageHeader
        title="From 96% in Class X to AIR 3."
        accent={['AIR', '3']}
        intro="Seven milestones in order. Use the tabs, the arrows or your keyboard to move between them."
      />
      <Milestones />
      {/* Scroll faster and the bands speed up (React Bits ScrollVelocity) */}
      <section aria-label="Highlights" className="overflow-hidden border-y border-line bg-bg-2 py-10">
        <ScrollVelocity
          texts={['96% ICSE  /  94.75% ISC  /  #3 Sci Fusion Nexus  /  ', '#1 InnovateX  /  #1 Technovate  /  AIR 3 HacXLerate  /  ']}
          velocity={60}
          className="display px-4 text-[clamp(2.4rem,6vw,5rem)] font-semibold tracking-[-0.04em] text-fg/90"
        />
      </section>
    </>
  )
}
