import { ACHIEVERS } from '../config/achievers'
import { container } from '../config/ui'
import { PodiumArt } from './Art3D'
import { CardSlider } from './CardSlider'
import { CapIcon } from './icons'
import { SectionHeading } from './SectionHeading'
import { Tilt } from './Tilt'

export function Achievers() {
  return (
    <section id="achievers" className="scroll-mt-20 overflow-x-clip py-20 md:py-28">
      <div className={container}>
        <SectionHeading
          eyebrow="Final college admission"
          title="Congratulations to our proud achievers."
          subtitle="Students we guided who have secured their college seat. Proud to be a part of your journey."
          art={<PodiumArt />}
        />
        <div>
          <h3 className="flex items-center gap-3 font-display text-2xl font-extrabold md:text-3xl">
            <span className="h-8 w-1.5 bg-brand" aria-hidden />
            Medical results
          </h3>
          <p className="mt-2 text-ink-soft">NEET UG and AYUSH (BAMS, BHMS, BUMS) college seats.</p>
          <div className="mt-8">
            <CardSlider
              label="Medical results"
              items={ACHIEVERS}
              renderItem={(s, key) => (
                <Tilt key={key} as="li" className="flex flex-col border border-line border-t-4 border-t-brand bg-paper-2 transition-colors hover:bg-brand hover:shadow-2xl">
                  <div className={`flex h-60 items-end justify-center overflow-hidden ${s.fill ? '' : 'px-6 pt-6'}`}>
                    {s.photo ? (
                      <img
                        src={s.photo}
                        alt={`${s.name}, final college admission`}
                        loading="lazy"
                        width={s.width}
                        height={s.height}
                        style={s.fill ? { ...(s.pos ? { objectPosition: s.pos } : {}), ...(s.fit ? { objectFit: s.fit } : {}) } : undefined}
                        className={
                          s.fill ? 'h-full w-full object-cover object-[50%_8%]' : 'max-h-full w-auto max-w-full object-contain drop-shadow-[0_14px_14px_rgba(0,0,0,0.18)] [transform:translateZ(50px)]'
                        }
                      />
                    ) : (
                      <span aria-hidden className="mb-8 flex h-36 w-36 items-center justify-center rounded-full bg-brand font-display text-5xl font-extrabold text-ink shadow-lg">
                        {s.name
                          .split(' ')
                          .filter(Boolean)
                          .slice(0, 2)
                          .map((w) => w[0])
                          .join('')}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col bg-white p-6 [transform:translateZ(8px)]">
                    <p className="font-display text-xl font-extrabold leading-tight">{s.name}</p>
                    {s.course ? <p className="mt-3 self-center bg-brand px-4 py-1 text-center font-display text-base font-extrabold tracking-[0.08em] text-ink">{s.course}</p> : null}
                    <p className="mt-3 flex flex-1 items-start gap-2 text-sm leading-relaxed text-ink-soft">
                      <CapIcon className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
                      <span>{s.college}</span>
                    </p>
                    <p className="mt-4 inline-block self-start bg-brand px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-[0.12em]">{s.round ? `${s.round} · ` : null}Final admission</p>
                  </div>
                </Tilt>
              )}
            />
          </div>
        </div>

        <div className="mt-20">
          <h3 className="flex items-center gap-3 font-display text-2xl font-extrabold md:text-3xl">
            <span className="h-8 w-1.5 bg-brand" aria-hidden />
            Engineering results
          </h3>
          <p className="mt-2 text-ink-soft">MHT CET (CAP) and JoSAA college seats.</p>
          <div className="mt-8 flex flex-col items-center justify-center border-2 border-dashed border-brand-deep bg-paper-2 px-6 py-14 text-center">
            <span className="bg-brand px-3 py-1 text-xs font-extrabold uppercase tracking-[0.18em]">Coming soon</span>
            <p className="mt-4 font-display text-xl font-extrabold">Our engineering students&rsquo; results will be added here.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
