import ListaTitulosUsuario from '../components/ListaTitulosUsuario'
import ProtectedSection from '../components/ProtectedSection'
import { useLibrary } from '../context/LibraryContext'
import styles from './Page.module.css'

export default function Desejos() {
  const { desejos } = useLibrary()

  return (
    <div>
      <h1 className={styles.title}>Desejos</h1>
      <p className={styles.subtitle}>Avisamos você assim que um destes títulos chegar em um streaming.</p>
      <ProtectedSection titulo="ver sua lista de desejos">
        <ListaTitulosUsuario
          itens={desejos}
          mensagemVazio="Você ainda não adicionou nada à lista de desejos."
        />
      </ProtectedSection>
    </div>
  )
}
