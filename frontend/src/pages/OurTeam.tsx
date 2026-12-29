import { Link, useParams } from 'wouter'
import { UserRound } from 'lucide-react'

type Member = { slug: string; name: string; bio: string; photo?: string }

// To add a photo: put the file in frontend/public/team/ and set photo: '/team/<file name>'
const members: Member[] = [
  { slug: 'piyush-yadav', name: 'Piyush Yadav', bio: 'Web Development intern supporting the build and upkeep of clear, responsive web pages for Capvanta.' },
  { slug: 'sanjana', name: 'Sanjana', bio: 'Web Development intern helping create consistent, user-friendly interfaces across screen sizes.' },
  { slug: 'sai-sameeksha', name: 'Sai Sameeksha', bio: 'Web Development intern contributing to front-end features, layout quality and a smooth browsing experience.' },
  { slug: 'sameeksha-reddy', name: 'Sameeksha Reddy', bio: 'Web Development intern assisting with website improvements, testing and reliable page performance.' },
]

const navy = '#31274F'
const orange = '#FD7C06'

function Card({ member, full }: { member: Member; full?: boolean }) {
  return (
    <article className="flex h-full flex-col items-start rounded-3xl border bg-white p-8 shadow-sm" style={{ borderColor: 'rgba(49,39,79,0.12)' }}>
      {member.photo ? (
        <img src={member.photo} alt={member.name} className="h-24 w-24 rounded-2xl object-cover" />
      ) : (
        <div className="flex h-24 w-24 items-center justify-center rounded-2xl" style={{ backgroundColor: navy }} role="img" aria-label="Photo not yet added">
          <UserRound className="h-10 w-10 text-white" />
        </div>
      )}
      <p className="mt-6 w-full rounded-full px-4 py-2 text-xs font-bold uppercase tracking-widest" style={{ backgroundColor: 'rgba(253,124,6,0.1)', color: navy }}>
        <span style={{ color: orange }}>● </span>Web Development Department
      </p>
      <h2 className="mt-5 text-2xl font-extrabold" style={{ color: navy }}>{member.name}</h2>
      <p className="mt-3 text-base leading-relaxed text-black/65">{member.bio}</p>
      {!full && (
        <Link href={`/team/${member.slug}`} className="mt-auto pt-6 text-sm font-bold hover:underline" style={{ color: navy }}>
          View Profile <span style={{ color: orange }}>→</span>
        </Link>
      )}
    </article>
  )
}

export default function OurTeam() {
  const { slug } = useParams<{ slug?: string }>()
  const selected = members.find((m) => m.slug === slug)

  return (
    <section className="min-h-[70vh] px-4 pb-20 pt-32" style={{ backgroundColor: '#FFF8F2' }}>
      <div className={`mx-auto ${selected ? 'max-w-xl' : 'max-w-5xl'}`}>
        <h1 className="text-3xl font-black sm:text-4xl" style={{ color: navy }}>{selected ? 'Intern profile' : 'Our Interns'}</h1>
        {selected ? (
          <div className="mt-8">
            <Card member={selected} full />
            <Link href="/team" className="mt-6 inline-block text-sm font-bold hover:underline" style={{ color: navy }}>← Back to team</Link>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {members.map((m) => <Card key={m.slug} member={m} />)}
          </div>
        )}
      </div>
    </section>
  )
}
