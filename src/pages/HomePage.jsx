import { projects } from '@/data/projects'
import { About } from '@/features/about/About'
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
      <div id="work" data-section="work">
        {projects.map((project) => (
          <ProjectScene key={project.slug} project={project} />
        ))}
        <MoreWork />
      </div>
      <About />
      <Contact />
    </>
  )
}
