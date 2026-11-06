import { useEffect, useState } from 'react'
import * as catalogoApi from '../api/catalogo'
import { ApiError } from '../api/client'
import TituloGrid from './TituloGrid'
import { useToast } from '../context/ToastContext'

export default function ListaTitulosUsuario({ itens, mensagemVazio }) {
  const { notificar } = useToast()
  const [titulos, setTitulos] = useState([])
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    let cancelado = false
    setCarregando(true)

    Promise.all(itens.map((item) => catalogoApi.detalhe(item.tipo, item.tituloId)))
      .then((detalhes) => {
        if (!cancelado) setTitulos(detalhes)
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
  }, [itens, notificar])

  return <TituloGrid titulos={titulos} carregando={carregando} mensagemVazio={mensagemVazio} />
}
