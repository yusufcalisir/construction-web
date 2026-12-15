'use client'

import React, { useState, useEffect, useMemo, useCallback } from 'react'
import Image from 'next/image'
import { useLanguage } from './LanguageProvider'

const FIRST_PHOTOS = [118, 109, 104, 93, 67, 50, 25, 24, 10, 5, 47, 12]
const EXCLUDED_PHOTOS = new Set([16, 20, 30, 31, 35, 38, 42, 46, 54, 78])
const TOTAL_CARDS = 48

interface GalleryVideoItem {
  id: number
  src: string
  poster: string
  duration: string
  orientation: 'landscape' | 'portrait'
  titleKey: string
  tagKey: string
}

const GALLERY_VIDEOS: GalleryVideoItem[] = [
  {
    id: 2,
    src: '/galeri-video/video-2.mp4',
    poster: '/galeri-video/poster-2.jpg',
    duration: '0:10',
    orientation: 'landscape',
    titleKey: 'gallery2.video2.title',
    tagKey: 'gallery2.video2.tag',
  },
  {
    id: 4,
    src: '/galeri-video/video-4.mp4',
    poster: '/galeri-video/poster-4.jpg',
    duration: '0:25',
    orientation: 'portrait',
    titleKey: 'gallery2.video4.title',
    tagKey: 'gallery2.video4.tag',
  },
  {
    id: 1,
    src: '/galeri-video/video-1.mp4',
    poster: '/galeri-video/poster-1.jpg',
    duration: '0:10',
    orientation: 'portrait',
    titleKey: 'gallery2.video1.title',
    tagKey: 'gallery2.video1.tag',
  },
  {
    id: 3,
    src: '/galeri-video/video-3.mp4',
    poster: '/galeri-video/poster-3.jpg',
    duration: '0:10',
    orientation: 'portrait',
    titleKey: 'gallery2.video3.title',
    tagKey: 'gallery2.video3.tag',
  },
]

const PROJECT_DESCRIPTIONS = [
  'Kadıköy Modern Salon ve Mutfak Renovasyonu',
  'Beşiktaş Lüks Villa İçi Anahtar Teslim Tadilat',
  'Sarıyer Özel Tasarım Mutfak Yenileme ve Dolap Tasarımı',
  'Bakırköy Ebeveyn Banyosu ve Doğal Taş Kaplama',
  'Üsküdar Boğaz Manzaralı Daire İç Mimari Yenileme',
  'Ataşehir Rezidans Komple Dekorasyon ve Asma Tavan',
  'Şişli Nişantaşı Daire Tadilatı ve Ahşap Parke Döşeme',
  'Maltepe Deniz Manzaralı Daire Teras ve Salon Tasarımı',
  'Beyoğlu Cihangir Tarihi Daire Komple Yenileme ve Tesisat',
  'Kadıköy Caddebostan Lüks Banyo ve Seramik Uygulaması',
  'Beşiktaş Bebek Daire Modern Mimari Renovasyon',
  'Sarıyer Zekeriyaköy Müstakil Villa İçi Restorasyon',
  'Beyoğlu Galata Modern Loft Mutfak ve Yaşam Alanı',
  'Beykoz Riva Müstakil Villa Çatı ve Isı Yalıtımı Projesi',
  'Kadıköy Moda Tarihi Apartman Dairesi Restorasyonu',
  'Florya Lüks Konut Akıllı Ev ve Aydınlatma Sistemleri',
  'Göktürk Eyüpsultan Müstakil Villa Mimari Renovasyonu',
  'Çekmeköy Modern Konut Komple Tadilat ve Dekorasyon',
  'Beylikdüzü Geniş Daire ve Mutfak Yenileme Projesi',
]

interface LightboxState {
  cardIndex: number
  photoIndex: number
}

interface GalleryCardProps {
  photos: string[]
  cardIndex: number
  photoIndex: number
  onOpen: (photoIndex: number) => void
}

function GalleryCard({ photos, cardIndex, photoIndex, onOpen }: GalleryCardProps) {
  const [currentIdx, setCurrentIdx] = useState(photoIndex)
  const [prevIdx, setPrevIdx] = useState<number | null>(null)
  const [isSliding, setIsSliding] = useState(false)
  const projectLabel = PROJECT_DESCRIPTIONS[cardIndex % PROJECT_DESCRIPTIONS.length]

  // Preload next and previous images for this card on idle/hover
  const handleMouseEnter = () => {
    if (photos.length > 1) {
      const nextIdx = (currentIdx + 1) % photos.length
      const nextImg = new window.Image()
      nextImg.src = photos[nextIdx]
    }
  }

  useEffect(() => {
    if (photoIndex !== currentIdx) {
      setPrevIdx(currentIdx)
      setCurrentIdx(photoIndex)
      setIsSliding(true)

      const timer = setTimeout(() => {
        setIsSliding(false)
        setPrevIdx(null)
      }, 700)

      return () => clearTimeout(timer)
    }
  }, [photoIndex, currentIdx])

  return (
    <div
      onClick={() => onOpen(currentIdx)}
      onMouseEnter={handleMouseEnter}
      className="group relative aspect-[4/3] rounded-2xl overflow-hidden border border-stone-200/60 shadow-[0_8px_30px_rgb(0,0,0,0.02)] transition-all duration-500 hover:scale-[1.02] hover:shadow-2xl hover:border-amber-400/50 bg-stone-900 cursor-pointer select-none"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpen(currentIdx)
        }
      }}
      aria-label={`${projectLabel} - Proje ${cardIndex + 1}`}
    >
      {/* Sliding Outgoing Photo */}
      {isSliding && prevIdx !== null && (
        <div className="absolute inset-0 animate-gallery-slide-out z-0">
          <Image
            src={photos[prevIdx]}
            alt={`Ber Tadilat | ${projectLabel} - Görsel ${prevIdx + 1}`}
            fill
            className="object-cover"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
            unoptimized
          />
        </div>
      )}

      {/* Active / Incoming Photo */}
      <div
        className={`absolute inset-0 ${isSliding ? 'animate-gallery-slide-in z-10' : 'z-0'}`}
      >
        <Image
          src={photos[currentIdx]}
          alt={`Ber Tadilat | ${projectLabel} - Görsel ${currentIdx + 1}`}
          fill
          className="object-cover"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
          loading={cardIndex < 8 ? 'eager' : 'lazy'}
          unoptimized
        />
      </div>

      {/* Subtle luxury hover overlay without buttons or text */}
      <div className="absolute inset-0 bg-stone-950/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-20" />
    </div>
  )
}

export default function ProjectGallery() {
  const { t } = useLanguage()
  const [lightbox, setLightbox] = useState<LightboxState | null>(null)
  const [activeVideoIndex, setActiveVideoIndex] = useState<number | null>(null)
  const [touchStartX, setTouchStartX] = useState<number | null>(null)
  const [isHovered, setIsHovered] = useState(false)

  // 48 cards, starting with FIRST_PHOTOS + other unique photos for initial view
  // All 108 valid photos distributed evenly across the 48 cards (36 cards with 2 photos, 12 cards with 3 photos)
  const cardBuckets = useMemo(() => {
    const allValid: number[] = []
    for (let i = 1; i <= 118; i++) {
      if (!EXCLUDED_PHOTOS.has(i)) {
        allValid.push(i)
      }
    }

    const firstSet = new Set(FIRST_PHOTOS)
    const remainingForFirst = allValid.filter((id) => !firstSet.has(id))
    const cardStarts = [
      ...FIRST_PHOTOS,
      ...remainingForFirst.slice(0, TOTAL_CARDS - FIRST_PHOTOS.length),
    ]

    const startSet = new Set(cardStarts)
    const remainingPool = allValid.filter((id) => !startSet.has(id))

    // Distribute remainingPool across the 48 cards
    const buckets: number[][] = cardStarts.map((start) => [start])
    remainingPool.forEach((photoId, idx) => {
      buckets[idx % TOTAL_CARDS].push(photoId)
    })

    return buckets.map((cardPhotos) =>
      cardPhotos.map((num) => `/galeri/image-${num}.jpg`)
    )
  }, [])

  // Track the active photo index for each of the 48 cards
  const [cardIndices, setCardIndices] = useState<number[]>(() =>
    Array(TOTAL_CARDS).fill(0)
  )

  // Occasional sliding transition:
  // Instead of all cards changing at once, only ONE card slides at a time every 6 seconds.
  useEffect(() => {
    if (lightbox !== null || activeVideoIndex !== null || isHovered) return

    const timer = setInterval(() => {
      setCardIndices((prev) => {
        const randomCard = Math.floor(Math.random() * TOTAL_CARDS)
        const next = [...prev]
        const cardPhotos = cardBuckets[randomCard]
        next[randomCard] = (next[randomCard] + 1) % cardPhotos.length
        return next
      })
    }, 6000)

    return () => clearInterval(timer)
  }, [lightbox, activeVideoIndex, isHovered, cardBuckets])

  const activePhotos = lightbox ? cardBuckets[lightbox.cardIndex] : []

  // Preload all photos of the active card when lightbox is opened for 0ms instantaneous transitions
  useEffect(() => {
    if (lightbox) {
      const photos = cardBuckets[lightbox.cardIndex]
      photos.forEach((src) => {
        const img = new window.Image()
        img.src = src
      })
    }
  }, [lightbox, cardBuckets])

  // Synchronized photo update: updates lightbox state and card index simultaneously
  const goToPhoto = useCallback((newIdx: number) => {
    if (!lightbox) return
    setLightbox((prev) => (prev ? { ...prev, photoIndex: newIdx } : null))
    setCardIndices((prev) => {
      const next = [...prev]
      next[lightbox.cardIndex] = newIdx
      return next
    })
  }, [lightbox])

  // Lightbox navigation handlers
  const handleNextPhoto = useCallback(() => {
    if (!lightbox) return
    const photos = cardBuckets[lightbox.cardIndex]
    const nextIdx = (lightbox.photoIndex + 1) % photos.length
    goToPhoto(nextIdx)
  }, [lightbox, cardBuckets, goToPhoto])

  const handlePrevPhoto = useCallback(() => {
    if (!lightbox) return
    const photos = cardBuckets[lightbox.cardIndex]
    const prevIdx = (lightbox.photoIndex - 1 + photos.length) % photos.length
    goToPhoto(prevIdx)
  }, [lightbox, cardBuckets, goToPhoto])

  const handleClose = useCallback(() => {
    setLightbox(null)
    setActiveVideoIndex(null)
  }, [])

  const handleNextVideo = useCallback(() => {
    setActiveVideoIndex((prev) =>
      prev === null ? null : (prev + 1) % GALLERY_VIDEOS.length
    )
  }, [])

  const handlePrevVideo = useCallback(() => {
    setActiveVideoIndex((prev) =>
      prev === null ? null : (prev - 1 + GALLERY_VIDEOS.length) % GALLERY_VIDEOS.length
    )
  }, [])

  // Keyboard navigation for both photo and video lightboxes
  useEffect(() => {
    if (!lightbox && activeVideoIndex === null) return

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') handleClose()
      if (e.key === 'ArrowRight') {
        if (activeVideoIndex !== null) handleNextVideo()
        else handleNextPhoto()
      }
      if (e.key === 'ArrowLeft') {
        if (activeVideoIndex !== null) handlePrevVideo()
        else handlePrevPhoto()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'unset'
    }
  }, [
    lightbox,
    activeVideoIndex,
    handleClose,
    handleNextPhoto,
    handlePrevPhoto,
    handleNextVideo,
    handlePrevVideo,
  ])

  // Touch swipe support for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0].clientX)
  }

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return
    const touchEndX = e.changedTouches[0].clientX
    const diff = touchStartX - touchEndX

    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        if (activeVideoIndex !== null) handleNextVideo()
        else handleNextPhoto()
      } else {
        if (activeVideoIndex !== null) handlePrevVideo()
        else handlePrevPhoto()
      }
    }
    setTouchStartX(null)
  }

  const featuredVideo = GALLERY_VIDEOS[0]
  const portraitVideos = GALLERY_VIDEOS.slice(1)
  const activeVideo =
    activeVideoIndex !== null ? GALLERY_VIDEOS[activeVideoIndex] : null

  return (
    <section
      id="gallery"
      className="py-24 sm:py-32 px-4 sm:px-6 lg:px-8 transition-colors duration-300 bg-white"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-14 sm:mb-16 max-w-3xl mx-auto">
          <span className="font-mono text-xs sm:text-sm tracking-[0.3em] text-amber-600 font-bold uppercase block mb-3">
            {t('gallery2.badge')}
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-stone-900 tracking-tight leading-tight font-serif mb-4">
            {t('gallery2.title')}
          </h2>
          <p className="text-stone-600 text-sm sm:text-base lg:text-lg leading-relaxed max-w-2xl mx-auto font-normal">
            {t('gallery2.subtitle')}
          </p>
        </div>

        {/* Project & Craftsmanship Videos Bento Showcase */}
        <div className="mb-14 sm:mb-16 pb-14 sm:pb-16 border-b border-stone-200/80">
          <div className="flex items-center gap-2.5 mb-5 sm:mb-6">
            <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0" />
            <h3 className="font-mono text-xs sm:text-sm tracking-[0.22em] text-stone-700 font-bold uppercase">
              {t('gallery2.videos.label')}
            </h3>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch">
            {/* Featured Landscape Video (16:9) */}
            <div className="lg:col-span-6">
              <button
                type="button"
                onClick={() => setActiveVideoIndex(0)}
                className="group relative w-full h-full aspect-video rounded-2xl overflow-hidden border border-stone-200/80 shadow-md hover:shadow-2xl hover:border-amber-400/60 bg-stone-950 transition-all duration-500 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 touch-manipulation active:scale-[0.99] cursor-pointer block"
                aria-label={`${t(featuredVideo.titleKey)} - ${t('gallery2.videos.play')}`}
              >
                <Image
                  src={featuredVideo.poster}
                  alt={t(featuredVideo.titleKey)}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  unoptimized
                />
                <div className="absolute inset-0 bg-stone-950/15 group-hover:bg-stone-950/25 transition-colors duration-300" />

                {/* Center Play Trigger */}
                <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                  <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-stone-950/60 backdrop-blur-md border border-white/30 text-white flex items-center justify-center shadow-2xl group-hover:bg-amber-500 group-hover:text-stone-950 group-hover:border-amber-400 group-hover:scale-110 transition-all duration-300">
                    <svg className="w-6 h-6 translate-x-0.5 fill-current" viewBox="0 0 24 24">
                      <path d="M8 5.14v14l11-7-11-7z" />
                    </svg>
                  </span>
                </div>
              </button>
            </div>

            {/* 3 Portrait Videos (9:16) */}
            <div className="lg:col-span-6 flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 sm:pb-0 sm:grid sm:grid-cols-3 sm:gap-4 lg:gap-5 sm:overflow-visible">
              {portraitVideos.map((video, idx) => {
                const videoIndex = idx + 1
                return (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => setActiveVideoIndex(videoIndex)}
                    className="group relative w-[60vw] sm:w-auto shrink-0 snap-start aspect-[9/16] lg:aspect-auto lg:h-full rounded-2xl overflow-hidden border border-stone-200/80 shadow-md hover:shadow-2xl hover:border-amber-400/60 bg-stone-950 transition-all duration-500 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 touch-manipulation active:scale-[0.98] cursor-pointer block"
                    aria-label={`${t(video.titleKey)} - ${t('gallery2.videos.play')}`}
                  >
                    <Image
                      src={video.poster}
                      alt={t(video.titleKey)}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="(max-width: 640px) 60vw, (max-width: 1024px) 33vw, 17vw"
                      unoptimized
                    />
                    <div className="absolute inset-0 bg-stone-950/15 group-hover:bg-stone-950/25 transition-colors duration-300" />

                    {/* Center Play Trigger */}
                    <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                      <span className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-stone-950/60 backdrop-blur-md border border-white/30 text-white flex items-center justify-center shadow-xl group-hover:bg-amber-500 group-hover:text-stone-950 group-hover:border-amber-400 group-hover:scale-110 transition-all duration-300">
                        <svg className="w-5 h-5 translate-x-0.5 fill-current" viewBox="0 0 24 24">
                          <path d="M8 5.14v14l11-7-11-7z" />
                        </svg>
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        </div>

        {/* Photo Gallery Subheader */}
        <div className="flex items-center gap-2.5 mb-6">
          <span className="w-2 h-2 rounded-full bg-stone-400 shrink-0" />
          <h3 className="font-mono text-xs sm:text-sm tracking-[0.22em] text-stone-600 font-bold uppercase">
            {t('gallery2.photos.label')}
          </h3>
        </div>

        {/* 48 Responsive Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {cardBuckets.map((photos, cardIndex) => (
            <GalleryCard
              key={cardIndex}
              photos={photos}
              cardIndex={cardIndex}
              photoIndex={cardIndices[cardIndex]}
              onOpen={(photoIdx) =>
                setLightbox({ cardIndex, photoIndex: photoIdx })
              }
            />
          ))}
        </div>
      </div>

      {/* Lightbox Enlarged View Modal (Opens when any card is clicked) */}
      {lightbox && activePhotos.length > 0 && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-6 select-none animate-[fadeIn_0.2s_ease-out]"
          onClick={handleClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top Bar: Title & Minimal Close Icon (No text, No #) */}
          <div
            className="flex items-center justify-between w-full max-w-6xl mx-auto z-10 pt-2"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="text-sm sm:text-base font-bold text-white font-serif">
                {t('gallery2.title')}
              </span>
              {activePhotos.length > 1 && (
                <span className="text-xs px-2.5 py-1 rounded-full bg-white/10 text-stone-300 font-mono">
                  {lightbox.photoIndex + 1} / {activePhotos.length}
                </span>
              )}
            </div>

            {/* Minimal Close Button */}
            <button
              type="button"
              onClick={handleClose}
              className="p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors focus:outline-none touch-manipulation active:scale-95"
              aria-label={t('gallery2.close')}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Center: Main Image with Minimal Chevron Arrows */}
          <div
            className="relative flex-1 w-full max-w-5xl mx-auto my-4 flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Previous Arrow (Only minimal icon) */}
            {activePhotos.length > 1 && (
              <button
                type="button"
                onClick={handlePrevPhoto}
                className="absolute left-2 sm:left-4 z-20 p-3 rounded-full bg-stone-900/70 text-white hover:bg-amber-500 transition-all focus:outline-none border border-white/10 backdrop-blur-md shadow-xl touch-manipulation active:scale-95"
                aria-label="Previous"
              >
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
            )}

            {/* Active Image with instantaneous unoptimized static serving */}
            <div className="relative w-full h-full max-h-[72vh] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                key={activePhotos[lightbox.photoIndex]}
                src={activePhotos[lightbox.photoIndex]}
                alt={`Ber Tadilat Proje | ${PROJECT_DESCRIPTIONS[lightbox.cardIndex % PROJECT_DESCRIPTIONS.length]} - Fotoğraf ${lightbox.photoIndex + 1}`}
                fill
                className="object-contain"
                sizes="(max-width: 1200px) 100vw, 1200px"
                priority
                unoptimized
              />
            </div>

            {/* Next Arrow (Only minimal icon) */}
            {activePhotos.length > 1 && (
              <button
                type="button"
                onClick={handleNextPhoto}
                className="absolute right-2 sm:right-4 z-20 p-3 rounded-full bg-stone-900/70 text-white hover:bg-amber-500 transition-all focus:outline-none border border-white/10 backdrop-blur-md shadow-xl touch-manipulation active:scale-95"
                aria-label="Next"
              >
                <svg
                  className="w-5 h-5 sm:w-6 sm:h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            )}
          </div>

          {/* Bottom Bar: Thumbnails of photos for this card */}
          {activePhotos.length > 1 && (
            <div
              className="w-full max-w-2xl mx-auto z-10 pb-2 overflow-x-auto py-2 flex items-center justify-center gap-2 sm:gap-3"
              onClick={(e) => e.stopPropagation()}
            >
              {activePhotos.map((src, pIdx) => {
                const isCurrent = pIdx === lightbox.photoIndex
                return (
                  <button
                    key={src}
                    type="button"
                    onClick={() => goToPhoto(pIdx)}
                    className={`relative w-12 h-12 sm:w-14 sm:h-14 rounded-xl overflow-hidden transition-all focus:outline-none flex-shrink-0 touch-manipulation ${
                      isCurrent
                        ? 'ring-2 ring-amber-500 scale-105 opacity-100 shadow-md'
                        : 'opacity-50 hover:opacity-85 border border-white/10'
                    }`}
                    aria-label={`Fotoğraf ${pIdx + 1}`}
                  >
                    <Image
                      src={src}
                      alt={`${PROJECT_DESCRIPTIONS[lightbox.cardIndex % PROJECT_DESCRIPTIONS.length]} Küçük Resim ${pIdx + 1}`}
                      fill
                      className="object-cover"
                      sizes="56px"
                      unoptimized
                    />
                  </button>
                )
              })}
            </div>
          )}
        </div>
      )}

      {/* Video Lightbox Modal */}
      {activeVideo && activeVideoIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-stone-950/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-6 select-none animate-[fadeIn_0.2s_ease-out]"
          onClick={handleClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          role="dialog"
          aria-modal="true"
          aria-label={t(activeVideo.titleKey)}
        >
          {/* Top Bar */}
          <div
            className="flex items-center justify-between w-full max-w-6xl mx-auto z-10 pt-2 gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3">
              <span className="text-xs px-2.5 py-1 rounded-full bg-white/10 text-stone-300 font-mono shrink-0">
                {activeVideoIndex + 1} / {GALLERY_VIDEOS.length}
              </span>
            </div>

            <button
              type="button"
              onClick={handleClose}
              className="p-2.5 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors focus:outline-none touch-manipulation active:scale-95 shrink-0"
              aria-label={t('gallery2.close')}
            >
              <svg
                className="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Center: Video Player with Prev/Next Arrows */}
          <div
            className="relative flex-1 w-full max-w-5xl mx-auto my-4 flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handlePrevVideo}
              className="absolute left-1 sm:left-4 z-20 p-3 rounded-full bg-stone-900/75 text-white hover:bg-amber-500 hover:text-stone-950 transition-all focus:outline-none border border-white/10 backdrop-blur-md shadow-xl touch-manipulation active:scale-95"
              aria-label="Previous video"
            >
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <div className="relative flex items-center justify-center w-full h-full max-h-[72vh]">
              <video
                key={activeVideo.src}
                src={activeVideo.src}
                poster={activeVideo.poster}
                controls
                autoPlay
                playsInline
                preload="metadata"
                className="max-h-[72vh] max-w-full rounded-2xl shadow-2xl bg-black border border-white/10 outline-none"
              />
            </div>

            <button
              type="button"
              onClick={handleNextVideo}
              className="absolute right-1 sm:right-4 z-20 p-3 rounded-full bg-stone-900/75 text-white hover:bg-amber-500 hover:text-stone-950 transition-all focus:outline-none border border-white/10 backdrop-blur-md shadow-xl touch-manipulation active:scale-95"
              aria-label="Next video"
            >
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>
          </div>

          {/* Bottom Bar: Video Thumbnails */}
          <div
            className="w-full max-w-2xl mx-auto z-10 pb-2 overflow-x-auto py-2 flex items-center justify-center gap-2.5 sm:gap-3"
            onClick={(e) => e.stopPropagation()}
          >
            {GALLERY_VIDEOS.map((video, vIdx) => {
              const isCurrent = vIdx === activeVideoIndex
              return (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => setActiveVideoIndex(vIdx)}
                  className={`relative w-14 h-14 sm:w-16 sm:h-16 rounded-xl overflow-hidden transition-all focus:outline-none flex-shrink-0 touch-manipulation ${
                    isCurrent
                      ? 'ring-2 ring-amber-500 scale-105 opacity-100 shadow-md'
                      : 'opacity-55 hover:opacity-90 border border-white/15'
                  }`}
                  aria-label={t(video.titleKey)}
                >
                  <Image
                    src={video.poster}
                    alt={t(video.titleKey)}
                    fill
                    className="object-cover"
                    sizes="64px"
                    unoptimized
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-stone-950/30">
                    <svg className="w-4 h-4 text-white fill-current drop-shadow" viewBox="0 0 24 24">
                      <path d="M8 5.14v14l11-7-11-7z" />
                    </svg>
                  </span>
                </button>
              )
            })}
          </div>
        </div>
      )}
    </section>
  )
}
