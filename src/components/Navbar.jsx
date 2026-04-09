import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false)

    return (
        <header className="fixed top-0 inset-x-0 z-50 bg-white border-b shadow-sm">
            <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
                <Link to="/" className="font-bold text-lg text-green-800">
                    🌿 Ghibli Explorer
                </Link>

                <nav className="hidden md:flex gap-4 items-center">
                    <Link to="/" className="text-sm font-medium hover:text-green-700">Semua Film</Link>
                    <a href="https://ghibliapi.vercel.app" target="_blank" className="text-xs bg-green-100 text-green-800 px-3 py-1 rounded-full">API Docs</a>
                </nav>

                <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden text-2xl">
                    {menuOpen ? '✕' : '☰'}
                </button>
            </div>
            {menuOpen && (
                <div className="md:hidden bg-white border-b px-4 py-4 flex flex-col gap-3">
                    <Link to="/" onClick={() => setMenuOpen(false)}>Semua Film</Link>
                    <a href="https://ghibliapi.vercel.app" target="_blank">API Docs</a>
                </div>
            )}
        </header>
    )
}