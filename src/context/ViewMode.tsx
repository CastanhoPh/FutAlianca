import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { ViewModeContext, type ViewMode, type ViewModeContextValue } from './useViewMode'

const STORAGE_KEY = 'futalianca:modo'

function readStoredMode(): ViewMode {
  try {
    return localStorage.getItem(STORAGE_KEY) === 'jogador' ? 'jogador' : 'admin'
  } catch {
    return 'admin'
  }
}

type Props = {
  children: ReactNode
  /**
   * Até a etapa 6 (login), o app trata o usuário como admin para que
   * as telas de admin possam ser desenvolvidas e testadas.
   */
  isAdmin?: boolean
}

export function ViewModeProvider({ children, isAdmin = true }: Props) {
  const [stored, setStored] = useState<ViewMode>(readStoredMode)

  const setMode = useCallback((next: ViewMode) => {
    setStored(next)
    try {
      localStorage.setItem(STORAGE_KEY, next)
    } catch {
      // armazenamento indisponível: a escolha vale só nesta sessão
    }
  }, [])

  const value = useMemo<ViewModeContextValue>(() => {
    const mode: ViewMode = isAdmin ? stored : 'jogador'
    return {
      isAdmin,
      mode,
      adminView: isAdmin && mode === 'admin',
      setMode,
      toggleMode: () => setMode(mode === 'admin' ? 'jogador' : 'admin'),
    }
  }, [isAdmin, stored, setMode])

  return <ViewModeContext.Provider value={value}>{children}</ViewModeContext.Provider>
}
