import { Link } from 'react-router-dom'

const TECH = ['React', 'Vite', 'Tailwind CSS', 'Flowbite']

export default function Footer() {
    return (
        <footer className="mt-12 border-t bg-gray-50 py-8">
            <div className="max-w-6xl mx-auto px-4 text-center sm:text-left">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
                    <div>
                        <Link to="/" className="font-bold text-xl text-green-800 flex items-center gap-2 justify-center sm:justify-start">
                            🌿 Ghibli Explorer
                        </Link>
                        <p className="text-sm text-gray-600 mt-2">Jelajahi keajaiban animasi Studio Ghibli.</p>
                    </div>
                    <div>
                        <p className="font-semibold text-sm mb-2">Navigasi</p>
                        <div className="flex flex-col gap-1 text-sm text-gray-600">
                            <Link to="/" className="hover:text-green-700">Semua Film</Link>
                            <a href="https://ghibliapi.vercel.app" target="_blank" className="hover:text-green-700">Ghibli API 🔗</a>
                        </div>
                    </div>
                    <div>
                        <p className="font-semibold text-sm mb-2">Tech Stack</p>
                        <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
                            {TECH.map(t => <span key={t} className="bg-gray-200 px-2 py-1 rounded text-xs">{t}</span>)}
                        </div>
                    </div>
                </div>
                <div className="mt-8 pt-4 border-t text-center text-xs text-gray-500">
                    © {new Date().getFullYear()} Ghibli Explorer — Dibuat dengan ❤️ pakai React
                </div>
            </div>
        </footer>
    )
}