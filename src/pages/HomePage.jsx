import { projects } from '@/data/projects'
import { About } from '@/features/about/About'
import { ServiceStrip } from '@/features/about/ServiceStrip'
import { Contact } from '@/features/contact/Contact'
import { Hero } from '@/features/hero/Hero'
import { MoreWork } from '@/features/work/MoreWork'
import { ProjectScene } from '@/features/work/ProjectScene'
import { usePageMeta } from '@/hooks/usePageMeta'

export function HomePage() {
  usePageMeta(
    'KASA | Satria Fitra, frontend developer',
    'Satria Fitra is a frontend developer in Cianjur, Indonesia, building web interfaces under the name KASA.',
  )

  return (
    <>
      <Hero />
      <div id="work" data-section="work" className="scroll-mt-0">
        {projects.map((project, index) => (
          <ProjectScene key={project.slug} project={project} priority={index === 0} />
        ))}
        <MoreWork />
      </div>
      <ServiceStrip />
      <About />
      <Contact />
    </>
  )
}
