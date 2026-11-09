import { motion } from 'motion/react'
import { ArrowsClockwise } from '@phosphor-icons/react'
import PageHeader from '../components/PageHeader'
import Manifesto from '../components/Manifesto'
import TiltedCard from '../components/ui/TiltedCard'
import CurvedLoop from '../components/ui/CurvedLoop'
import { funFacts, profile } from '../content'

const ease = [0.16, 1, 0.3, 1] as const

const facts = [
  { k: 'Based in', v: 'Lucknow, India' },
  { k: 'Studying', v: 'B.Tech CSE (AI and ML), Chandigarh University, 2025 to 2029' },
  { k: 'School', v: 'City Montessori School, Lucknow. ICSE 96%, ISC 94.75%' },
  { k: 'Speaks', v: 'English, Hindi' },
  { k: 'Looking for', v: 'Internships in AI/ML, data and software development' },
]

function Back() {
  return (
    <div className="flex h-full w-full flex-col justify-between rounded-[22px] bg-accent p-7 text-accent-ink">
      <p className="display text-6xl font-semibold leading-none tracking-[-0.04em]">AIR 3</p>
      <ul className="space-y-2 text-[15px] font-medium">
        <li>HacXLerate 2026, national</li>
        <li>InnovateX 2026, 1st of 38</li>
        <li>Technovate 2026, #1 in domain</li>
        <li>Sci Fusion Nexus 2026, 3rd</li>
      </ul>
      <p className="font-mono text-xs opacity-75">Click to flip back</p>
    </div>
  )
}

export default function About() {
  return (
    <>
      <PageHeader title="Builder from Lucknow." accent={['Lucknow']} intro="Third-semester AI and ML student who would rather ship a working product than talk about one." />

      <section className="mx-auto grid max-w-[1400px] gap-12 px-5 pb-24 pt-14 md:grid-cols-12 md:gap-10 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.6, ease }}
          className="md:col-span-5"
        >
          <TiltedCard
            imageSrc="/img/about-finale.webp"
            altText="Taqi at the HacXLerate 2026 Grand Finale with his certificate and trophy"
            captionText="HacXLerate 2026 Grand Finale, T-Hub Hyderabad"
            containerHeight="560px"
            containerWidth="100%"
            imageHeight="560px"
            imageWidth="100%"
            rotateAmplitude={10}
            scaleOnHover={1.03}
            showTooltip
            radius="22px"
            flipOnClick
            backContent={<Back />}
          />
          <p className="mt-4 inline-flex items-center gap-2 font-mono text-xs text-muted">
            <ArrowsClockwise size={14} weight="bold" /> Click the photo to flip it
          </p>
        </motion.div>

        <div className="md:col-span-7 md:pt-4">
          <div className="space-y-6 text-[clamp(1.15rem,1.7vw,1.4rem)] leading-relaxed text-fg/85">
            <p>
              I'm <span className="font-semibold text-fg">{profile.name}</span>. I grew up in Lucknow, went to City Montessori School, and finished ICSE with 96% and ISC with 94.75%.
            </p>
            <p>
              At Chandigarh University I found what I like most: taking a messy real problem, building the whole product end to end, and putting it in front of judges. In 2026 that meant leading a team to <span className="text-accent">All India Rank 3</span> at HacXLerate, winning InnovateX with a helmet-detection model, and rebuilding my own city in 3D.
            </p>
          </div>

          <dl className="mt-12 divide-y divide-line border-y border-line">
            {facts.map((f) => (
              <div key={f.k} className="grid gap-1 py-4 sm:grid-cols-[160px_1fr] sm:gap-6">
                <dt className="font-mono text-xs uppercase tracking-[0.14em] text-faint sm:pt-1">{f.k}</dt>
                <dd className="text-[15px] text-fg/90">{f.v}</dd>
              </div>
            ))}
          </dl>

          <h2 className="display mt-14 text-2xl font-semibold">Quick facts, slightly unserious</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {funFacts.map((f, i) => (
              <motion.li
                key={f}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.07, ease }}
                className="rounded-[22px] border border-line bg-bg-2 p-5 text-[15px] leading-relaxed text-fg/85"
              >
                {f}
              </motion.li>
            ))}
          </ul>

        </div>
      </section>

      {/* Drag it, or scroll and watch it speed up (React Bits CurvedLoop) */}
      <div className="display -mb-6 select-none text-accent">
        <CurvedLoop
          marqueeText="Lucknow ✦ AI and ML ✦ Team lead ✦ Builder ✦ AIR 3 ✦"
          speed={1.6}
          curveAmount={260}
          interactive
          fontSize={88}
          fontWeight={650}
          color="var(--accent)"
          separator=""
          scrollBoost={1.5}
        />
      </div>

      <Manifesto />
    </>
  )
}
