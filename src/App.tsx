import { Navigate, Route, Routes } from 'react-router-dom'
import { AppShell } from './components/AppShell'
import AoVivo from './pages/AoVivo'
import Inicio from './pages/Inicio'
import Jogos from './pages/Jogos'
import Perfil from './pages/Perfil'
import Ranking from './pages/Ranking'

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Inicio />} />
        <Route path="jogos" element={<Jogos />} />
        <Route path="ao-vivo" element={<AoVivo />} />
        <Route path="ranking" element={<Ranking />} />
        <Route path="perfil" element={<Perfil />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
