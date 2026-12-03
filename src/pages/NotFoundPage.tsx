import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { SeoHead } from '@/components/seo/SeoHead'

export function NotFoundPage() {
  return (
    <div className="flex min-h-[75vh] flex-col items-center justify-center px-4 pt-[76px] text-center">
      <SeoHead
        title="Page Not Found | CALYBZO"
        description="Return to CALYBZO Footwear to explore Women's, Men's, and Kids' sneakers."
        noIndex
      />
      <span className="rounded-full bg-[#CC1D5A]/10 px-4 py-1 text-xs font-bold tracking-[0.2em] text-[#CC1D5A] uppercase">
        404
      </span>
      <h1 className="mt-4 font-display text-4xl font-bold text-[#231F20] sm:text-5xl">
        Page Not Found
      </h1>
      <p className="mt-2 max-w-md text-sm text-[#645C60]">
        The silhouette or page you are looking for has moved. Return home to explore Calybzo footwear.
      </p>
      <Link
        to="/"
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#231F20] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#CC1D5A]"
      >
        <ArrowLeft className="size-4" />
        Return Home
      </Link>
    </div>
  )
}
