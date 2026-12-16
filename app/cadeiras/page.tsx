'use client'

import useSWR from 'swr'
import {CadeiraResumo} from '@/models/interfaces'
import CadeiraCard from '@/components/CadeiraCard/CadeiraCard'

const fetcher = (url: string) => fetch(url).then(res => res.json())

export default function CadeirasPage() {
    const url = 'https://cadeiras.diw.lusofona.mdmourao.com/cadeiras'
    const {data, error, isLoading} = useSWR<CadeiraResumo[]>(url, fetcher)

    if (error) return <p>Erro a carregar</p>
    if (isLoading) return <p>A carregar...</p>
    if (!data) return <p>Sem cadeiras</p>

    return (
        <main className="max-w-3xl mx-auto p-8">
            <h1 className="text-2xl font-bold mb-4">Cadeiras de Engenharia Informática</h1>
            <div className="flex flex-col gap-3">
                {data.map((cadeira) => (
                    <CadeiraCard key={cadeira.id} cadeira={cadeira} />
                ))}
            </div>
        </main>
    )
}