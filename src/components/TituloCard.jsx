import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useLibrary } from '../context/LibraryContext'
import { useModal } from '../context/ModalContext'
import { BellIcon, HeartIcon } from './icons/Icons'
import styles from './TituloCard.module.css'

export const tipoParaUrl = (tipo) => (tipo === 'SERIE' ? 'serie' : 'filme')

export default function TituloCard({ titulo }) {
  const { logado } = useAuth()
  const { isFavorito, isDesejo, toggleFavorito, toggleDesejo } = useLibrary()
  const { abrirAuthModal } = useModal()

  const ano = titulo.dataLancamento?.slice(0, 4)

  function aoClicarAcao(evento, acao) {
    evento.preventDefault()
    evento.stopPropagation()
    if (!logado) {
      abrirAuthModal()
      return
    }
    acao(titulo)
  }

  return (
    <Link to={`/titulo/${tipoParaUrl(titulo.tipo)}/${titulo.id}`} className={styles.card}>
      <div className={styles.posterWrap}>
        {titulo.posterUrl ? (
          <img src={titulo.posterUrl} alt={titulo.titulo} loading="lazy" className={styles.poster} />
        ) : (
          <div className={styles.posterFallback}>{titulo.titulo}</div>
        )}

        <div className={styles.actions}>
          <button
            onClick={(e) => aoClicarAcao(e, toggleFavorito)}
            title="Favoritar"
            className={`${styles.actionButton} ${isFavorito(titulo.id) ? styles.actionActive : ''}`}
          >
            <HeartIcon filled={isFavorito(titulo.id)} className={styles.actionIcon} />
          </button>
          <button
            onClick={(e) => aoClicarAcao(e, toggleDesejo)}
            title="Avisar quando chegar em um streaming"
            className={`${styles.actionButton} ${isDesejo(titulo.id) ? styles.actionActive : ''}`}
          >
            <BellIcon filled={isDesejo(titulo.id)} className={styles.actionIcon} />
          </button>
        </div>
      </div>

      <div className={styles.tear} />

      <div className={styles.info}>
        <h3 className={styles.titleText}>{titulo.titulo}</h3>
        {ano && <span className={styles.year}>{ano}</span>}
      </div>
    </Link>
  )
}
