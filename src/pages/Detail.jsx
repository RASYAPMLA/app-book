import { useState, useEffect } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'

export default function Detail() {
    const { id } = useParams()
    const navigate = useNavigate()
    const [film, setFilm] = useState(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        fetch(`https://ghibliapi.vercel.app/films/${id}`)
            .then(res => res.json())
            .then(data => {
                setFilm(data)
                setLoading(false)
            })
    }, [id])

    if (loading) return <div className="p-20 text-center">Memuat film...</div>

    return (
        <div className="max-w-4xl mx-auto px-4 pt-24 pb-12">
            <button onClick={() => navigate(-1)} className="mb-6 text-green-700 font-medium">
                ← Kembali
            </button>

            <div className="bg-green-800 rounded-xl p-8 text-white mb-8 text-center">
                <h1 className="text-3xl font-bold mb-2">{film.title}</h1>
                <p className="text-xl opacity-80">{film.original_title}</p>
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                <div className="space-y-4">
                    <div className="bg-gray-100 p-4 rounded-lg border">
                        <p className="text-xs uppercase text-gray-500 font-bold">Rating</p>
                        <p className="text-2xl font-bold text-yellow-600">⭐ {film.rt_score}/100</p>
                    </div>
                    <div className="text-sm space-y-2">
                        <p>👤 <strong>Sutradara:</strong> {film.director}</p>
                        <p>👤 <strong>Produser:</strong> {film.producer}</p>
                        <p>📅 <strong>Rilis:</strong> {film.release_date}</p>
                        <p>🕒 <strong>Durasi:</strong> {film.running_time} mnt</p>
                    </div>
                </div>

                <div className="md:col-span-2">
                    <h2 className="text-xl font-bold mb-3 border-b pb-2">Sinopsis</h2>
                    <p className="text-gray-700 leading-relaxed mb-6">{film.description}</p>
                    
                    <h2 className="text-xl font-bold mb-3 border-b pb-2">Informasi Lainnya</h2>
                    <div className="flex flex-wrap gap-2 text-sm">
                        <span className="bg-gray-100 px-3 py-1 rounded">Karakter: {film.people?.length}</span>
                        <span className="bg-gray-100 px-3 py-1 rounded">Lokasi: {film.locations?.length}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}