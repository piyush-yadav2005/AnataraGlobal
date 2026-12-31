import { useState, useEffect, useCallback, useRef } from 'react'
import { Link, useParams } from 'wouter'
import { motion, AnimatePresence, useReducedMotion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Maximize2,
  UserRound,
  X,
} from 'lucide-react'

type FocusCategory = 'All' | 'UI & Layouts' | 'Front-End' | 'Quality & Speed'

type Member = {
  slug: string
  index: string
  name: string
  role: string
  department: string
  category: Exclude<FocusCategory, 'All'>
  bio: string
  photo: string
  focusAreas: string[]
  spotlightNote: string
}

const members: Member[] = [
  {
    slug: 'piyush-yadav',
    index: '01',
    name: 'Piyush Yadav',
    role: 'Web Development Intern',
    department: 'Web Development Department',
    category: 'Front-End',
    photo: '/assets/aistudio/image_0b5f3f92.png',
    bio: 'Web Development intern supporting the build and upkeep of clear, responsive web pages for Capvanta.',
    spotlightNote: 'Focused on keeping core web pages clean, maintainable, and dependable across desktop and mobile viewports.',
    focusAreas: ['Responsive Pages', 'Site Upkeep', 'Front-End Build'],
  },
  {
    slug: 'sanjana',
    index: '02',
    name: 'Sanjana',
    role: 'Web Development Intern',
    department: 'Web Development Department',
    category: 'UI & Layouts',
    photo: '/assets/aistudio/sanjana_clean.png',
    bio: 'Web Development intern helping create consistent, user-friendly interfaces across screen sizes.',
    spotlightNote: 'Helps shape approachable page flows and cohesive visual spacing from mobile handsets to wide monitors.',
    focusAreas: ['User Interfaces', 'Cross-Screen Design', 'Visual Consistency'],
  },
  {
    slug: 'sai-sameeksha',
    index: '03',
    name: 'Sai Sameeksha',
    role: 'Web Development Intern',
    department: 'Web Development Department',
    category: 'Front-End',
    photo: '/assets/aistudio/image_0616c5bb.png',
    bio: 'Web Development intern contributing to front-end features, layout quality and a smooth browsing experience.',
    spotlightNote: 'Brings attention to front-end polish, interaction flow, and clean structural layouts that feel effortless to navigate.',
    focusAreas: ['Front-End Features', 'Layout Quality', 'Browsing Experience'],
  },
  {
    slug: 'sameeksha-reddy',
    index: '04',
    name: 'Sameeksha Reddy',
    role: 'Web Development Intern',
    department: 'Web Development Department',
    category: 'Quality & Speed',
    photo: '/assets/aistudio/sameeksha_reddy_clean.png',
    bio: 'Web Development intern assisting with website improvements, testing and reliable page performance.',
    spotlightNote: 'Supports iterative improvements, careful cross-page testing, and fast, reliable page delivery.',
    focusAreas: ['Website Improvements', 'Testing', 'Page Performance'],
  },
]

const categories: FocusCategory[] = ['All', 'Front-End', 'UI & Layouts', 'Quality & Speed']

const NAVY = '#31274F'
const ORANGE = '#FD7C06'
const CREAM = '#FFF8F2'
const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1]

function MemberPortrait({
  src,
  alt,
  className = '',
  imgClassName = '',
}: {
  src: string
  alt: string
  className?: string
  imgClassName?: string
}) {
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    setFailed(false)
  }, [src])

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center bg-[#31274F] text-white ${className}`}
        role="img"
        aria-label={alt}
      >
        <UserRound className="h-12 w-12 opacity-80" />
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover object-top ${imgClassName} ${className}`}
    />
  )
}

function InteractivePortraitCard({
  member,
  isSelected,
  onSelect,
  onOpenLightbox,
  reduceMotion,
}: {
  member: Member
  isSelected: boolean
  onSelect: () => void
  onOpenLightbox: () => void
  reduceMotion: boolean | null
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), { stiffness: 260, damping: 24 })
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), { stiffness: 260, damping: 24 })

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== 'mouse' || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    mouseX.set(nx)
    mouseY.set(ny)
  }

  const handlePointerLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <motion.div
      ref={cardRef}
      layout
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.35, ease: EASE_OUT }}
      style={reduceMotion ? undefined : { perspective: 900, rotateX, rotateY }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="group relative"
    >
      <div
        role="button"
        tabIndex={0}
        aria-pressed={isSelected}
        aria-label={`Spotlight ${member.name}, ${member.role}`}
        onClick={onSelect}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onSelect()
          }
        }}
        className="relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-2xl bg-white text-left transition-shadow duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD7C06] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF8F2]"
        style={{
          boxShadow: isSelected
            ? '0 0 0 2px #FD7C06, 0 20px 44px -16px rgba(49, 39, 79, 0.28)'
            : '0 0 0 1px rgba(49, 39, 79, 0.1), 0 10px 28px -18px rgba(49, 39, 79, 0.22)',
        }}
      >
        <div className="relative aspect-square w-full overflow-hidden bg-[#161124]">
          <MemberPortrait
            src={member.photo}
            alt={member.name}
            className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-105"
          />
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(to top, rgba(22, 16, 38, 0.92) 0%, rgba(22, 16, 38, 0.35) 42%, rgba(22, 16, 38, 0) 70%)',
            }}
          />

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onOpenLightbox()
            }}
            aria-label={`Expand portrait of ${member.name}`}
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/45 text-white opacity-0 backdrop-blur-sm transition-all duration-200 hover:bg-[#FD7C06] focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white group-hover:opacity-100"
          >
            <Maximize2 className="h-4 w-4" />
          </button>

          <div className="absolute inset-x-0 bottom-0 p-4 text-white">
            <p className="text-[11px] font-medium tracking-wide text-white/75 tabular-nums">
              {member.index} <span aria-hidden="true">·</span> {member.category}
            </p>
            <h3
              className="mt-0.5 text-lg font-bold tracking-tight text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {member.name}
            </h3>
            <p className="text-xs text-white/80">{member.role}</p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 px-5 py-3.5 text-xs font-semibold">
          <span style={{ color: isSelected ? ORANGE : 'rgba(49,39,79,0.62)' }}>
            {isSelected ? 'Viewing spotlight' : 'Preview profile'}
          </span>
          <Link
            href={`/team/${member.slug}`}
            onClick={(e) => e.stopPropagation()}
            className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#FD7C06]"
            style={{ color: NAVY }}
          >
            Full profile
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </motion.div>
  )
}

function LightboxModal({
  member,
  onClose,
  onPrev,
  onNext,
  reduceMotion,
}: {
  member: Member | null
  onClose: () => void
  onPrev: () => void
  onNext: () => void
  reduceMotion: boolean | null
}) {
  useEffect(() => {
    if (!member) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [member, onClose, onPrev, onNext])

  return (
    <AnimatePresence>
      {member && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${member.name} portrait viewer`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={onClose}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#140f24]/88 p-4 backdrop-blur-md sm:p-6"
        >
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.24, ease: EASE_OUT }}
            onClick={(e) => e.stopPropagation()}
            className="relative grid w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-2xl md:grid-cols-12"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close portrait viewer"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-[#FD7C06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white md:bg-[#31274F]/8 md:text-[#31274F] md:hover:bg-[#31274F] md:hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative flex items-center justify-center bg-[#161124] p-0 md:col-span-5 md:max-h-[440px]">
              <MemberPortrait src={member.photo} alt={member.name} className="aspect-square h-full max-h-[360px] w-full md:aspect-auto md:max-h-[440px]" />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
              <div>
                <p className="text-xs font-medium tracking-wide tabular-nums" style={{ color: 'rgba(49,39,79,0.62)' }}>
                  {member.index} / {String(members.length).padStart(2, '0')} <span aria-hidden="true">·</span> {member.department}
                </p>
                <h2
                  className="mt-3 text-3xl font-bold tracking-tight"
                  style={{ color: NAVY, fontFamily: 'var(--font-display)' }}
                >
                  {member.name}
                </h2>
                <p className="mt-1 text-sm font-medium" style={{ color: ORANGE }}>
                  {member.role}
                </p>

                <p className="mt-6 text-base leading-relaxed text-[#3B4A64]">{member.bio}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#5D667A]">{member.spotlightNote}</p>

                <div className="mt-7 border-t border-[#31274F]/10 pt-5">
                  <p className="text-xs font-semibold text-[#31274F]/60">Focus areas</p>
                  <p className="mt-2 text-sm font-medium leading-relaxed" style={{ color: NAVY }}>
                    {member.focusAreas.join('  ·  ')}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#31274F]/10 pt-5">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label="Previous team member"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#31274F]/15 text-[#31274F] transition-colors hover:border-[#FD7C06] hover:text-[#FD7C06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD7C06]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onNext}
                    aria-label="Next team member"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-[#31274F]/15 text-[#31274F] transition-colors hover:border-[#FD7C06] hover:text-[#FD7C06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD7C06]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
                <Link
                  href={`/team/${member.slug}`}
                  onClick={onClose}
                  className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD7C06] focus-visible:ring-offset-2"
                  style={{ backgroundColor: NAVY }}
                >
                  Open full profile
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function StandaloneProfile({ member, reduceMotion }: { member: Member; reduceMotion: boolean | null }) {
  const [copied, setCopied] = useState(false)
  const currentIdx = members.findIndex((m) => m.slug === member.slug)
  const prevMember = members[(currentIdx - 1 + members.length) % members.length]
  const nextMember = members[(currentIdx + 1) % members.length]

  const copyProfileLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="min-h-[82vh] px-4 pb-24 pt-28 sm:px-6 lg:px-8" style={{ backgroundColor: CREAM }}>
      <div className="mx-auto max-w-5xl">
        <Link
          href="/team"
          className="inline-flex items-center gap-2 text-sm font-semibold transition-colors hover:text-[#FD7C06]"
          style={{ color: NAVY }}
        >
          <ArrowLeft className="h-4 w-4" />
          Back to team
        </Link>

        <motion.div
          key={member.slug}
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: EASE_OUT }}
          className="mt-8 grid items-stretch gap-0 overflow-hidden rounded-3xl bg-white lg:grid-cols-12"
          style={{ boxShadow: '0 0 0 1px rgba(49, 39, 79, 0.09), 0 24px 60px -24px rgba(49, 39, 79, 0.18)' }}
        >
          <div className="relative flex items-center justify-center bg-[#FAF6F1] p-8 lg:col-span-4 lg:p-10">
            <div className="aspect-square w-full max-w-[260px] overflow-hidden rounded-2xl bg-[#161124] shadow-md">
              <MemberPortrait src={member.photo} alt={member.name} className="h-full w-full" />
            </div>
          </div>

          <div className="flex flex-col justify-between p-8 sm:p-10 lg:col-span-8">
            <div>
              <p className="text-xs font-medium tracking-wide tabular-nums" style={{ color: 'rgba(49,39,79,0.62)' }}>
                {member.index} / {String(members.length).padStart(2, '0')} <span aria-hidden="true">·</span> {member.department}
              </p>
              <h1
                className="mt-3 text-4xl font-bold tracking-tight sm:text-5xl"
                style={{ color: NAVY, fontFamily: 'var(--font-display)', textWrap: 'balance' }}
              >
                {member.name}
              </h1>
              <p className="mt-2 text-base font-medium" style={{ color: ORANGE }}>
                {member.role}
              </p>

              <p className="mt-7 max-w-[58ch] text-lg leading-relaxed text-[#2F3B52]">{member.bio}</p>
              <p className="mt-4 max-w-[58ch] text-base leading-relaxed text-[#5D667A]">{member.spotlightNote}</p>

              <div className="mt-8 border-t border-[#31274F]/10 pt-6">
                <p className="text-xs font-semibold text-[#31274F]/60">Primary focus areas</p>
                <div className="mt-3 grid gap-3 sm:grid-cols-3">
                  {member.focusAreas.map((area, i) => (
                    <div key={area} className="border-t border-[#31274F]/12 pt-3">
                      <span className="text-xs tabular-nums text-[#FD7C06]">0{i + 1}.</span>
                      <p className="mt-1 text-sm font-semibold" style={{ color: NAVY }}>
                        {area}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#31274F]/10 pt-6">
              <button
                type="button"
                onClick={copyProfileLink}
                className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#31274F]/15 px-4 py-2 text-sm font-semibold transition-colors hover:border-[#FD7C06] hover:text-[#FD7C06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD7C06]"
                style={{ color: NAVY }}
              >
                {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                {copied ? 'Link copied' : 'Share profile'}
              </button>

              <div className="flex items-center gap-6 text-sm font-semibold" style={{ color: NAVY }}>
                <Link
                  href={`/team/${prevMember.slug}`}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-[#FD7C06]"
                >
                  <ChevronLeft className="h-4 w-4" />
                  {prevMember.name.split(' ')[0]}
                </Link>
                <Link
                  href={`/team/${nextMember.slug}`}
                  className="inline-flex items-center gap-1.5 whitespace-nowrap transition-colors hover:text-[#FD7C06]"
                >
                  {nextMember.name.split(' ')[0]}
                  <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default function OurTeam() {
  const { slug } = useParams<{ slug?: string }>()
  const reduceMotion = useReducedMotion()
  const [activeCategory, setActiveCategory] = useState<FocusCategory>('All')
  const [selectedSlug, setSelectedSlug] = useState<string>(members[0].slug)
  const [lightboxSlug, setLightboxSlug] = useState<string | null>(null)
  const [copiedSpotlight, setCopiedSpotlight] = useState(false)

  const selectedRouteMember = members.find((m) => m.slug === slug)
  const filteredMembers =
    activeCategory === 'All' ? members : members.filter((m) => m.category === activeCategory)

  const spotlightMember =
    members.find((m) => m.slug === selectedSlug) ?? filteredMembers[0] ?? members[0]
  const lightboxMember = members.find((m) => m.slug === lightboxSlug) ?? null

  const cycleSpotlight = useCallback((direction: -1 | 1) => {
    setSelectedSlug((prev) => {
      const idx = members.findIndex((m) => m.slug === prev)
      const nextIdx = (idx + direction + members.length) % members.length
      return members[nextIdx].slug
    })
  }, [])

  const cycleLightbox = useCallback((direction: -1 | 1) => {
    setLightboxSlug((prev) => {
      if (!prev) return null
      const idx = members.findIndex((m) => m.slug === prev)
      const nextIdx = (idx + direction + members.length) % members.length
      return members[nextIdx].slug
    })
  }, [])

  useEffect(() => {
    if (selectedRouteMember || lightboxSlug) return
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      if (e.key === 'ArrowRight') cycleSpotlight(1)
      if (e.key === 'ArrowLeft') cycleSpotlight(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selectedRouteMember, lightboxSlug, cycleSpotlight])

  const copySpotlightLink = async (memberSlug: string) => {
    try {
      const url = `${window.location.origin}/team/${memberSlug}`
      await navigator.clipboard.writeText(url)
      setCopiedSpotlight(true)
      window.setTimeout(() => setCopiedSpotlight(false), 1800)
    } catch {
      setCopiedSpotlight(false)
    }
  }

  if (selectedRouteMember) {
    return <StandaloneProfile member={selectedRouteMember} reduceMotion={reduceMotion} />
  }

  return (
    <section className="min-h-[85vh] px-4 pb-24 pt-28 sm:px-6 lg:px-8" style={{ backgroundColor: CREAM }}>
      <div className="mx-auto max-w-5xl">
        {/* Page Heading */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#31274F]/12 pb-7 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide" style={{ color: 'rgba(49,39,79,0.62)' }}>
              Capvanta <span aria-hidden="true">·</span> Web Development Department
            </p>
            <h1
              className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl"
              style={{ color: NAVY, fontFamily: 'var(--font-display)', textWrap: 'balance' }}
            >
              Meet the interns building the experience
            </h1>
          </div>

          <div
            className="flex flex-wrap items-center gap-1 self-start rounded-xl bg-[#31274F]/[0.05] p-1 lg:self-auto"
            role="tablist"
            aria-label="Filter team by focus area"
          >
            {categories.map((cat) => {
              const active = activeCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveCategory(cat)
                    const nextList = cat === 'All' ? members : members.filter((m) => m.category === cat)
                    if (!nextList.some((m) => m.slug === selectedSlug) && nextList[0]) {
                      setSelectedSlug(nextList[0].slug)
                    }
                  }}
                  className={`relative whitespace-nowrap rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD7C06] ${
                    active ? 'bg-white shadow-sm' : 'hover:text-[#31274F]'
                  }`}
                  style={{ color: active ? NAVY : 'rgba(49,39,79,0.65)' }}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </div>

        {/* Interactive Featured Spotlight */}
        <div
          className="mt-10 overflow-hidden rounded-3xl bg-white"
          style={{ boxShadow: '0 0 0 1px rgba(49, 39, 79, 0.08), 0 24px 60px -28px rgba(49, 39, 79, 0.18)' }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={spotlightMember.slug}
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: EASE_OUT }}
              className="grid items-stretch lg:grid-cols-12"
            >
              <div className="flex items-center justify-center bg-[#FAF6F1] p-6 sm:p-8 lg:col-span-4">
                <button
                  type="button"
                  onClick={() => setLightboxSlug(spotlightMember.slug)}
                  aria-label={`Open full portrait of ${spotlightMember.name}`}
                  className="group relative aspect-square w-full max-w-[260px] overflow-hidden rounded-2xl bg-[#161124] text-left shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD7C06] focus-visible:ring-offset-2"
                >
                  <MemberPortrait
                    src={spotlightMember.photo}
                    alt={spotlightMember.name}
                    className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                  <span className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur-sm transition-colors group-hover:bg-[#FD7C06]">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </button>
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-8 lg:p-10">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-xs font-medium tracking-wide tabular-nums" style={{ color: 'rgba(49,39,79,0.62)' }}>
                      {spotlightMember.index} / {String(members.length).padStart(2, '0')} <span aria-hidden="true">·</span> {spotlightMember.category}
                    </p>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => cycleSpotlight(-1)}
                        aria-label="Previous team member"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#31274F]/15 text-[#31274F] transition-colors hover:border-[#FD7C06] hover:text-[#FD7C06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD7C06]"
                      >
                        <ChevronLeft className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => cycleSpotlight(1)}
                        aria-label="Next team member"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-[#31274F]/15 text-[#31274F] transition-colors hover:border-[#FD7C06] hover:text-[#FD7C06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD7C06]"
                      >
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>

                  <h2
                    className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl"
                    style={{ color: NAVY, fontFamily: 'var(--font-display)' }}
                  >
                    {spotlightMember.name}
                  </h2>
                  <p className="mt-1.5 text-sm font-semibold" style={{ color: ORANGE }}>
                    {spotlightMember.role} <span className="text-[#31274F]/30" aria-hidden="true">·</span>{' '}
                    <span className="font-medium text-[#31274F]/65">{spotlightMember.department}</span>
                  </p>

                  <p className="mt-6 max-w-[56ch] text-base leading-relaxed text-[#2F3B52]">
                    {spotlightMember.bio}
                  </p>
                  <p className="mt-3 max-w-[56ch] text-sm leading-relaxed text-[#5D667A]">
                    {spotlightMember.spotlightNote}
                  </p>

                  <div className="mt-7 grid gap-4 border-t border-[#31274F]/10 pt-5 sm:grid-cols-3">
                    {spotlightMember.focusAreas.map((area, i) => (
                      <div key={area}>
                        <span className="text-xs font-medium tabular-nums" style={{ color: ORANGE }}>
                          0{i + 1}.
                        </span>
                        <p className="mt-1 text-sm font-semibold" style={{ color: NAVY }}>
                          {area}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4 border-t border-[#31274F]/10 pt-6">
                  <Link
                    href={`/team/${spotlightMember.slug}`}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg px-5 py-2.5 text-sm font-semibold text-white transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD7C06] focus-visible:ring-offset-2"
                    style={{ backgroundColor: NAVY }}
                  >
                    View full profile
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => copySpotlightLink(spotlightMember.slug)}
                    className="inline-flex items-center gap-2 whitespace-nowrap rounded-lg border border-[#31274F]/15 px-4 py-2.5 text-sm font-semibold transition-colors hover:border-[#FD7C06] hover:text-[#FD7C06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FD7C06]"
                    style={{ color: NAVY }}
                  >
                    {copiedSpotlight ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                    {copiedSpotlight ? 'Link copied' : 'Copy profile link'}
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Interactive Portrait Grid */}
        <div className="mt-12">
          <div className="mb-5 flex items-baseline justify-between gap-4">
            <h2
              className="text-xl font-bold tracking-tight"
              style={{ color: NAVY, fontFamily: 'var(--font-display)' }}
            >
              All interns
            </h2>
            <p className="text-xs font-medium tabular-nums" style={{ color: 'rgba(49,39,79,0.58)' }}>
              Showing {filteredMembers.length} of {members.length}
            </p>
          </div>

          <motion.div
            layout
            className={`grid gap-6 sm:grid-cols-2 ${
              filteredMembers.length >= 4
                ? 'lg:grid-cols-4'
                : filteredMembers.length === 3
                ? 'lg:grid-cols-3'
                : 'lg:grid-cols-2'
            }`}
          >
            <AnimatePresence mode="popLayout">
              {filteredMembers.map((member) => (
                <InteractivePortraitCard
                  key={member.slug}
                  member={member}
                  isSelected={spotlightMember.slug === member.slug}
                  onSelect={() => setSelectedSlug(member.slug)}
                  onOpenLightbox={() => setLightboxSlug(member.slug)}
                  reduceMotion={reduceMotion}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      <LightboxModal
        member={lightboxMember}
        onClose={() => setLightboxSlug(null)}
        onPrev={() => cycleLightbox(-1)}
        onNext={() => cycleLightbox(1)}
        reduceMotion={reduceMotion}
      />
    </section>
  )
}
