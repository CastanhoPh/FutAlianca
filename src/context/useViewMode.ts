import { createContext, useContext } from 'react'

export type ViewMode = 'admin' | 'jogador'

export type ViewModeContextValue = {
  /** O usuário tem permissão de admin (vem do Firebase a partir da etapa 6). */
  isAdmin: boolean
  /** Como o app está sendo exibido agora. Quem não é admin está sempre em 'jogador'. */
  mode: ViewMode
  /** Atalho: é admin E está na visualização de admin. */
  adminView: boolean
  setMode: (mode: ViewMode) => void
  toggleMode: () => void
}

export const ViewModeContext = createContext<ViewModeContextValue | null>(null)

export function useViewMode() {
  const ctx = useContext(ViewModeContext)
  if (!ctx) throw new Error('useViewMode precisa estar dentro de <ViewModeProvider>')
  return ctx
}
