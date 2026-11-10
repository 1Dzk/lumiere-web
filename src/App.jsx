import { useCallback, useState } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Header from './components/Header'
import NavTabs from './components/NavTabs'
import AuthModal from './components/AuthModal'
import Footer from './components/Footer'
import { AuthProvider } from './context/AuthContext'
import { ToastProvider } from './context/ToastContext'
import { LibraryProvider } from './context/LibraryContext'
import { ModalProvider } from './context/ModalContext'
import Home from './pages/Home'
import TituloDetalhe from './pages/TituloDetalhe'
import Favoritos from './pages/Favoritos'
import Desejos from './pages/Desejos'
import Streamings from './pages/Streamings'
import Notificacoes from './pages/Notificacoes'

export default function App() {
  const [menuAberto, setMenuAberto] = useState(false)
  const fecharMenu = useCallback(() => setMenuAberto(false), [])

  return (
    <BrowserRouter>
      <AuthProvider>
        <ToastProvider>
          <LibraryProvider>
            <ModalProvider>
              <Header menuAberto={menuAberto} onToggleMenu={() => setMenuAberto((v) => !v)} />
              <NavTabs aberto={menuAberto} onFechar={fecharMenu} />
              <main>
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/titulo/:tipo/:id" element={<TituloDetalhe />} />
                  <Route path="/favoritos" element={<Favoritos />} />
                  <Route path="/desejos" element={<Desejos />} />
                  <Route path="/streamings" element={<Streamings />} />
                  <Route path="/notificacoes" element={<Notificacoes />} />
                </Routes>
              </main>
              <Footer />
              <AuthModal />
            </ModalProvider>
          </LibraryProvider>
        </ToastProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
