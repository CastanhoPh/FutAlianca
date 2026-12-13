import { Outlet } from 'react-router-dom'
import { BottomNav } from './BottomNav'

/** Moldura do app: conteúdo centralizado em largura de celular + barra inferior. */
export function AppShell() {
  return (
    <div className="mx-auto min-h-dvh w-full max-w-[430px]">
      <main
        className="pb-nav flex flex-col gap-4 px-5"
        style={{ paddingTop: 'calc(20px + env(safe-area-inset-top))' }}
      >
        <Outlet />
      </main>
      <BottomNav />
    </div>
  )
}
