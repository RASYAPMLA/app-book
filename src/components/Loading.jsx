/* ─── Skeleton Helper Sederhana ─── */
// Menggunakan class 'animate-pulse' bawaan Tailwind agar lebih ringan
const SkeletonBase = ({ className }) => (
    <div className={`bg-gray-200 dark:bg-gray-700 animate-pulse ${className}`} />
)

/* ─── Card skeleton (Versi Standar Flowbite) ─── */
function CardSkeleton() {
    return (
        <div className="max-w-sm bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700 p-4">
            {/* Image placeholder */}
            <SkeletonBase className="h-48 rounded-t-lg mb-4" />
            
            {/* Title & Subtitle */}
            <SkeletonBase className="h-4 w-3/4 mb-2.5" />
            <SkeletonBase className="h-3 w-1/2 mb-4" />
            
            {/* Description lines */}
            <div className="space-y-2 mb-4">
                <SkeletonBase className="h-2 w-full" />
                <SkeletonBase className="h-2 w-full" />
                <SkeletonBase className="h-2 w-2/3" />
            </div>

            {/* Footer / Button */}
            <div className="flex justify-between items-center">
                <SkeletonBase className="h-8 w-24 rounded-lg" />
                <SkeletonBase className="h-3 w-12" />
            </div>
        </div>
    )
}

/* ─── Detail skeleton (Versi Standar) ─── */
export function SkeletonDetail() {
    return (
        <div className="max-w-screen-xl mx-auto p-4 space-y-8">
            {/* Breadcrumb / Back button */}
            <SkeletonBase className="h-4 w-20 rounded" />

            <div className="grid md:grid-cols-3 gap-8">
                {/* Poster / Sidebar */}
                <div className="space-y-4">
                    <SkeletonBase className="h-80 rounded-lg" />
                    <div className="flex gap-2">
                         <SkeletonBase className="h-10 w-full rounded-lg" />
                         <SkeletonBase className="h-10 w-full rounded-lg" />
                    </div>
                </div>

                {/* Content area */}
                <div className="md:col-span-2 space-y-6">
                    <div className="space-y-3">
                        <SkeletonBase className="h-8 w-3/4 rounded-lg" />
                        <SkeletonBase className="h-4 w-1/4 rounded-lg" />
                    </div>
                    
                    <div className="flex gap-2">
                        <SkeletonBase className="h-6 w-16 rounded-full" />
                        <SkeletonBase className="h-6 w-16 rounded-full" />
                        <SkeletonBase className="h-6 w-16 rounded-full" />
                    </div>

                    <div className="space-y-3 pt-4">
                        <SkeletonBase className="h-3 w-full" />
                        <SkeletonBase className="h-3 w-full" />
                        <SkeletonBase className="h-3 w-full" />
                        <SkeletonBase className="h-3 w-full" />
                        <SkeletonBase className="h-3 w-4/5" />
                    </div>
                </div>
            </div>
        </div>
    )
}

/* ─── Default Export: Grid ─── */
export default function Loading({ count = 8 }) {
    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: count }).map((_, i) => (
                <CardSkeleton key={i} />
            ))}
        </div>
    )
}