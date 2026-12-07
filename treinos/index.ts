// Every workout that `pnpm gerar` renders. The key is the output file name: `dist/<key>.html`.
import type { Plano } from '../scripts/treino.ts'
import empurrar from './empurrar.ts'
import exemplo from './exemplo.ts'
import kbPernasA from './kb-pernas-a.ts'
import kbPuxarA from './kb-puxar-a.ts'
import kbPuxarB from './kb-puxar-b.ts'
import pernasA from './pernas-a.ts'
import pernasB from './pernas-b.ts'
import puxarA from './puxar-a.ts'
import puxarB from './puxar-b.ts'

export const treinos = {
  exemplo,
  'puxar-a': puxarA,
  'pernas-a': pernasA,
  empurrar,
  'puxar-b': puxarB,
  'pernas-b': pernasB,
  'kb-puxar-a': kbPuxarA,
  'kb-pernas-a': kbPernasA,
  'kb-puxar-b': kbPuxarB,
}

const descricao = '5 treinos em sequência. A página lembra em qual você parou.'
const nota =
  'Aqueça 5 minutos antes de cada treino. Quando fizer o máximo de repetições em todas as séries, suba a carga ou as repetições.'

// Pages with several workouts done in sequence, one numbered tab each: `dist/<key>.html`. The file
// names keep `semana` from when the workouts were tied to weekdays, so the published links hold.
export const planos: Record<string, Plano<keyof typeof treinos>> = {
  semana: {
    titulo: 'Kettlebell e barra fixa',
    descricao,
    nota,
    treinos: ['puxar-a', 'pernas-a', 'empurrar', 'puxar-b', 'pernas-b'],
  },
  // The same sequence without the pull-up bar. `empurrar` and `pernas-b` already use no bar.
  'semana-kettlebell': {
    titulo: 'Só kettlebell',
    descricao,
    nota,
    treinos: ['kb-puxar-a', 'kb-pernas-a', 'empurrar', 'kb-puxar-b', 'pernas-b'],
  },
}
