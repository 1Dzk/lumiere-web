import { useAuth } from '../context/AuthContext'
import { useModal } from '../context/ModalContext'
import { LockIcon } from './icons/Icons'
import styles from './ProtectedSection.module.css'

export default function ProtectedSection({ titulo, children }) {
  const { logado } = useAuth()
  const { abrirAuthModal } = useModal()

  if (!logado) {
    return (
      <div className={styles.wrapper}>
        <span className={styles.iconWrap}>
          <LockIcon className={styles.icon} />
        </span>
        <p className={styles.message}>
          Entre na sua conta pra {titulo ?? 'usar essa área'}.
        </p>
        <button onClick={abrirAuthModal} className={styles.button}>
          Entrar ou criar conta
        </button>
      </div>
    )
  }

  return children
}
