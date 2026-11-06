import ListaTitulosUsuario from '../components/ListaTitulosUsuario'
import ProtectedSection from '../components/ProtectedSection'
import { useLibrary } from '../context/LibraryContext'
import styles from './Page.module.css'

export default function Favoritos() {
  const { favoritos } = useLibrary()

  return (
    <div>
      <h1 className={styles.title}>Favoritos</h1>
      <p className={styles.subtitle}>Títulos que você marcou com coração.</p>
      <ProtectedSection titulo="ver seus favoritos">
        <ListaTitulosUsuario itens={favoritos} mensagemVazio="Você ainda não favoritou nada." />
      </ProtectedSection>
    </div>
  )
}
