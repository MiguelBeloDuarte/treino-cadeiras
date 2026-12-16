import Link from 'next/link'
import {CadeiraResumo} from '@/models/interfaces'

interface CadeiraCardProps {
    cadeira: CadeiraResumo
}

export default function CadeiraCard({cadeira}: CadeiraCardProps) {
    return (
        <Link 
            href={`/cadeiras/${cadeira.id}`}
            className="block border rounded-md p-4 hover:bg-gray-100"
        >
            {cadeira.nome}
        </Link>
    )
}