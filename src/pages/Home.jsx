import { useState, useEffect, useMemo } from 'react'
import Movie from '../components/Movie'
import Loading from '../components/Loading'

const SORT_OPTIONS = [
    { value: 'title', label: 'Judul A–Z' },
    { value: 'year', label: 'Tahun Rilis' },
    { value: 'score', label: 'Skor' },
]

export default function Home() {
    const [films, setFilms] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [search, setSearch] = useState('')
    const [sortBy, setSortBy] = useState('title')

    useEffect(() => {
        const fetchFilms = async () => {
            try {
                setLoading(true)
                setError(null)
                const res = await fetch('https://ghibliapi.vercel.app/films')
                if (!res.ok) throw new Error(`HTTP ${res.status}`)
                const data = await res.json()
                setFilms(data)
            } catch (e) {
                setError('Gagal memuat data. Periksa koneksi internet Anda.')
            } finally {
                setLoading(false)
            }
        }
        fetchFilms()
    }, [])

    const filtered = useMemo(() => {
        const q = search.toLowerCase()
        let result = films.filter(f =>
            f.title?.toLowerCase().includes(q) ||
            f.original_title?.toLowerCase().includes(q) ||
            f.director?.toLowerCase().includes(q)
        )
        
        if (sortBy === 'title') result.sort((a, b) => a.title.localeCompare(b.title))
        if (sortBy === 'year') result.sort((a, b) => +b.release_date - +a.release_date)
        if (sortBy === 'score') result.sort((a, b) => +b.rt_score - +a.rt_score)
        
        return result
    }, [films, search, sortBy])

    return (
        <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
            
            <header className="bg-white border-b">
                <div className="max-w-6xl mx-auto px-4 py-12 text-center">
                    <h1 className="text-4xl font-bold tracking-tight mb-2">
                        Studio Ghibli Database
                    </h1>
                    <p className="text-gray-600"> Daftar lengkap film animasi Studio Ghibli. </p>
                </div>
            </header>

            <main className="max-w-6xl mx-auto px-4 py-8">
                <div className="flex flex-col md:flex-row gap-4 mb-8">
                    {/* Search Input Tanpa Ikon */}
                    <div className="relative flex-1">
                        <input
                            type="text"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Cari film atau sutradara..."
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                        />
                        {search && (
                            <button 
                                onClick={() => setSearch('')}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 font-bold"
                            >
                                ✕
                            </button>
                        )}
                    </div>

                    <div className="flex items-center gap-2">
                        <label className="text-sm font-medium text-gray-700">Urutkan:</label>
                        <select
                            value={sortBy}
                            onChange={e => setSortBy(e.target.value)}
                            className="bg-white border border-gray-300 rounded-lg px-3 py-2 outline-none"
                        >
                            {SORT_OPTIONS.map(o => (
                                <option key={o.value} value={o.value}>{o.label}</option>
                            ))}
                        </select>
                    </div>
                </div>

                {!loading && !error && (
                    <div className="text-sm text-gray-500 mb-6">
                        Menampilkan {filtered.length} film
                    </div>
                )}

                {loading && <Loading count={8} />}

                {error && (
                    <div className="py-20 text-center">
                        <p className="text-red-500 mb-4">{error}</p>
                        <button 
                            onClick={() => window.location.reload()} 
                            className="px-4 py-2 bg-blue-600 text-white rounded-md"
                        >
                            Coba Lagi
                        </button>
                    </div>
                )}

                {!loading && !error && filtered.length === 0 && (
                    <div className="py-20 text-center text-gray-500">
                        <p>Tidak ada film yang cocok.</p>
                        <button onClick={() => setSearch('')} className="text-blue-600 underline">Reset</button>
                    </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filtered.map((film) => (
                        <Movie key={film.id} film={film} />
                    ))}
                </div>
            </main>
        </div>
    )
}