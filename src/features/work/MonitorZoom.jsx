import { Picture } from '@/components/ui/Picture'
import { sceneProps } from '@/lib/scene'
import '@/styles/monitor-zoom.css'

/** A monitor showing the project, standing on the edge of the project's scene. */
export function MonitorZoom({ project, children }) {
  const { desktop, mobile } = project.images

  return (
    <div className="mz pt-[14svh]">
      <div className="mz-caption wrap">{children}</div>
      <div className="mz-rig">
        <div className="mz-bezel" aria-hidden="true" />
        <div className="mz-screen" {...sceneProps(project)}>
          <Picture fill image={desktop} portrait={mobile} sizes="(orientation: portrait) 62vw, 80vw" />
        </div>
      </div>
      <div className="mz-stand" aria-hidden="true" />
    </div>
  )
}
