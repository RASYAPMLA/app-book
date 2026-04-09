import { Link } from 'react-router-dom'

export default function Movie({ film }) {
    return (
        <Link to={`/film/${film.id}`} className="block border rounded-lg overflow-hidden hover:shadow-md transition-shadow bg-white">
            <div className="h-40 bg-green-700 flex items-center justify-center text-white text-4xl font-bold">
                {film.title?.charAt(0)}
            </div>
            <div className="p-4 space-y-2">
                <h3 className="font-bold text-gray-900 leading-tight">{film.title}</h3>
                <div className="flex gap-3 text-xs text-gray-500">
                    <span>📅 {film.release_date}</span>
                    <span>🕒 {film.running_time} mnt</span>
                </div>
                <p className="text-sm text-gray-600 line-clamp-2">{film.description}</p>
                <div className="flex justify-between items-center pt-2">
                    <span className="bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5 rounded">⭐ {film.rt_score}%</span>
                    <span className="text-xs font-bold text-green-700">Detail →</span>
                </div>
            </div>
        </Link>
    )
}