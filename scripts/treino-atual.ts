// Remembers the workout tab last selected on a multi-workout page, so the page reopens on the
// workout the owner is on. Workouts run in sequence (1, 2, … then 1 again), not by weekday: the
// owner taps the workout of the day and it stays selected until the next tap. The choice is kept
// in this browser's localStorage, one entry per page. Without this script, or where storage is
// unavailable, the page opens on the first workout.
//
// `html.ts` inlines the source of this function with `toString()` (Node has already stripped the
// types), so it runs in the browser and must not use anything from outside its own body.
export function treinoAtual(): void {
  const chave = `gym:treino-atual:${location.pathname}`
  const abas = document.querySelectorAll<HTMLInputElement>('.aba-radio')
  // Storage throws in private modes and on some `file:` pages; the page then just forgets.
  let salvo: string | null = null
  try {
    salvo = localStorage.getItem(chave)
  } catch {
    return
  }
  for (const aba of abas) {
    if (aba.id === salvo) aba.checked = true
    aba.addEventListener('change', () => {
      try {
        localStorage.setItem(chave, aba.id)
      } catch {
        // Storage full or blocked: nothing to remember.
      }
    })
  }
}
