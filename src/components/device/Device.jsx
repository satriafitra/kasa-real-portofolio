import '@/styles/device.css'
import { Box3D } from './Box3D'

function Stand() {
  return (
    <div className="device-stand" aria-hidden="true">
      <Box3D className="device-neck" segments={1} />
      <div className="device-floor">
        <div className="device-shadow" />
        <Box3D className="device-foot" />
      </div>
    </div>
  )
}

function Buttons() {
  return (
    <>
      <Box3D className="device-button device-power" segments={1} />
      <Box3D className="device-button device-louder" segments={1} />
      <Box3D className="device-button device-quieter" segments={1} />
    </>
  )
}

/**
 * The case of a monitor or a phone in 3D, built around its parent, a .device-rig. Put the
 * screen next to it and turn both together: they share the class .device-turn. The screen
 * stays out of the 3D case, or the browser cuts it up along the planes of the walls.
 */
export function Device({ kind }) {
  return (
    <div className="device device-turn">
      {kind === 'monitor' ? <Stand /> : <Buttons />}
      <Box3D className="device-case" />
    </div>
  )
}
