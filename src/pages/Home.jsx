import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import * as catalogoApi from '../api/catalogo'
import { ApiError } from '../api/client'
import TituloGrid from '../components/TituloGrid'
import FilterBar from '../components/FilterBar'
import { useToast } from '../context/ToastContext'
import styles from './Page.module.css'

const nomesTipo = { FILME: 'filmes', SERIE: 'séries' }

export default function Home() {
  const [searchParams] = useSearchParams()
  const termo = searchParams.get('q')?.trim()
  const { notificar } = useToast()

  const [tipo, setTipo] = useState('')
  const [genero, setGenero] = useState('')
  const [generos, setGeneros] = useState([])

  const [titulos, setTitulos] = useState([])
  const [carregando, setCarregando] = useState(true)

  const temFiltro = Boolean(tipo) || Boolean(genero)

  useEffect(() => {
    catalogoApi
      .generos()
      .then(setGeneros)
      .catch((erro) => {
        if (erro instanceof ApiError) notificar(erro.message)
      })
    // só precisa carregar a lista de gêneros uma vez
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    let cancelado = false
    setCarregando(true)

    const chamada = termo
      ? catalogoApi.buscar(termo)
      : temFiltro
        ? catalogoApi.descobrir({ tipo: tipo || undefined, genero: genero || undefined })
        : catalogoApi.emAlta()

    chamada
      .then((resultado) => {
        if (!cancelado) setTitulos(resultado)
      })
      .catch((erro) => {
        if (!cancelado && erro instanceof ApiError) notificar(erro.message)
      })
      .finally(() => {
        if (!cancelado) setCarregando(false)
      })

    return () => {
      cancelado = true
    }
  }, [termo, tipo, genero, temFiltro, notificar])

  const nomeGenero = generos.find((g) => String(g.id) === genero)?.nome

  function titulo() {
    if (termo) return `Resultados para "${termo}"`
    if (temFiltro) return nomeGenero ? `${nomeGenero}` : tipo ? `Catálogo de ${nomesTipo[tipo]}` : 'Catálogo'
    return 'Em alta'
  }

  function subtitulo() {
    if (carregando) return 'Carregando...'
    if (termo) return `${titulos.length} título${titulos.length === 1 ? '' : 's'} encontrado${titulos.length === 1 ? '' : 's'}`
    if (temFiltro) return 'Ordenado por popularidade'
    return 'Os filmes e séries mais buscados agora'
  }

  return (
    <div>
      <h1 className={styles.title}>{titulo()}</h1>
      <p className={styles.subtitle}>{subtitulo()}</p>

      {!termo && (
        <FilterBar
          generos={generos}
          tipo={tipo}
          genero={genero}
          onChangeTipo={setTipo}
          onChangeGenero={setGenero}
        />
      )}

      <TituloGrid
        titulos={titulos}
        carregando={carregando}
        mensagemVazio={termo ? 'Nenhum título encontrado.' : 'Nada encontrado com esse filtro.'}
      />
    </div>
  )
}
