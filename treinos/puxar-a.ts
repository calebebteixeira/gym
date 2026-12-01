import { defineTreino } from '../scripts/treino.ts'

export default defineTreino({
  titulo: 'Puxar A',
  itens: [
    {
      exercicio: 'chinup_supinada',
      series: 4,
      repeticoes: '3 descidas',
      descanso: '2 min',
      obs: 'Só a descida: suba com um pulo ou apoiado numa cadeira até o queixo passar da barra e desça contando 5 s. Quando conseguir subir sozinho, faça a barra inteira.',
    },
    { exercicio: 'dead_hang', series: 3, repeticoes: '20–30 s', descanso: '60 s' },
    {
      exercicio: 'remada_unilateral',
      series: 3,
      repeticoes: '10 cada lado',
      carga: '20 kg',
      descanso: '90 s',
      obs: 'Mão livre e joelho apoiados numa cadeira. Cotovelo junto ao corpo.',
    },
    {
      exercicio: 'rosca_biceps',
      series: 3,
      repeticoes: '8–10',
      carga: '20 kg',
      descanso: '60 s',
      obs: 'Segure a alça com as duas mãos, cotovelos junto ao corpo.',
    },
    {
      exercicio: 'low_windmill',
      series: 3,
      repeticoes: '6 cada lado',
      carga: '16 kg',
      descanso: '60 s',
      obs: 'Kettlebell na mão de baixo, o outro braço esticado para cima. Desça com as pernas retas e o kettlebell junto à parte de dentro da coxa, só até onde as costas continuam retas.',
    },
  ],
})
