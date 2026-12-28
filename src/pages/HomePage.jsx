import { projects } from '@/data/projects'
import { homeMeta } from '@/data/seo'
import { About } from '@/features/about/About'
import { ServiceStrip } from '@/features/about/ServiceStrip'
import { Contact } from '@/features/contact/Contact'
import { Hero } from '@/features/hero/Hero'
import { Play } from '@/features/play/Play'
import { MoreWork } from '@/features/work/more/MoreWork'
import { ProjectScene } from '@/features/work/ProjectScene'
import { Stack } from '@/features/stack/Stack'
import { usePageMeta } from '@/hooks/usePageMeta'

export function HomePage() {
  usePageMeta(homeMeta)

  return (
    <>
      <Hero />
      <div id="work" data-section="work" className="scroll-mt-0">
        {projects.map((project, index) => (
          <ProjectScene key={project.slug} project={project} priority={index === 0} side={index % 2 ? -1 : 1} />
        ))}
        <MoreWork />
      </div>
      <ServiceStrip />
      <About />
      <Stack />
      <Play />
      <Contact />
    </>
  )
}
