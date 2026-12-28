import { kasatuneDemo, qrsarDemo } from '@/data/phoneDemos'
import { KasatuneDemo } from './KasatuneDemo'
import { QrsarDemo } from './QrsarDemo'

/** By project slug: what the phone of a project does when it is tapped. */
export const phoneDemos = {
  kasatune: { Screen: KasatuneDemo, hint: kasatuneDemo.hint },
  qrsar: { Screen: QrsarDemo, hint: qrsarDemo.hint },
}
