'use client'

import { useEffect, useRef } from 'react'
import { trackSectionView } from '@/lib/analytics'

// Fires a section_view analytics event once when the element enters the viewport.
// Use the returned ref on any section wrapper element.
export function useSectionTracking<T extends HTMLElement>(sectionName: string) {
  const ref = useRef<T>(null)
  const hasTracked = useRef(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasTracked.current) {
          hasTracked.current = true
          trackSectionView(sectionName)
        }
      },
      // 30% visibility threshold — avoids firing on a 1px peek
      { threshold: 0.3 }
    )

    observer.observe(element)
    return () => observer.disconnect()
  }, [sectionName])

  return ref
}
