import { Icon } from '../components/Icons'
import { Viewfinder } from '../components/Viewfinder'
import { asset } from '../theme/tokens'

const team = [
  { name: 'Sithum Raigamage', role: 'Lead developer', focus: 'Frontend and machine learning', photo: 'Sithum.jpg', mail: 'sithum.20222473@iit.ac.lk', gh: 'SithumRaigamage', li: 'sithum-raigamage-a4584a255' },
  { name: 'Praveen Dileesha', role: 'Full stack developer', focus: 'Machine learning and API', photo: 'praveen.jpeg', mail: 'praveen.20220252@iit.ac.lk', gh: 'PraveenDileesha', li: 'praveen-dileesha' },
  { name: 'Thamindu Dasanayake', role: 'Full stack developer', focus: 'Machine learning and frontend', photo: 'Thamindu.jpeg', mail: 'thamindu.20220176@iit.ac.lk', gh: 'thamindu2003', li: 'thamindu-dasanayake-11268b275' },
  { name: 'Chaamith Nethsara', role: 'Full stack developer', focus: 'Frontend and backend', photo: 'chamith.jpeg', mail: 'chamith.20220427@iit.ac.lk', gh: 'Chaamith-Nethsara', li: 'chamith-nethsara-391581269' },
  { name: 'Tharusha Maddumage', role: 'Full stack developer', focus: 'Backend and data collection', photo: 'tharusha.jpeg', mail: 'tharusha.20221053@iit.ac.lk', gh: 'MaddumageTharusha', li: 'tharushamd' },
]

export const teamEmails = team.map((t) => t.mail)

export function Team() {
  return (
    <section id="team" className="bg-porcelain py-24 text-kiln lg:py-32" aria-labelledby="team-title">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <h2 id="team-title" className="display-mid text-3xl sm:text-5xl">
          The team
        </h2>
        <p className="measure mt-5 text-lg text-slate">Software engineering undergraduates at the Informatics Institute of Technology (IIT), Sri Lanka.</p>
        <ul className="mt-14 grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 lg:grid-cols-5">
          {team.map((m) => (
            <li key={m.name} className="group">
              <Viewfinder className="[&::before]:opacity-0 [&::after]:opacity-0 [&>.vf-b::before]:opacity-0 [&>.vf-b::after]:opacity-0 group-hover:[&::before]:opacity-100 group-hover:[&::after]:opacity-100 group-hover:[&>.vf-b::before]:opacity-100 group-hover:[&>.vf-b::after]:opacity-100 group-focus-within:[&::before]:opacity-100 group-focus-within:[&::after]:opacity-100 group-focus-within:[&>.vf-b::before]:opacity-100 group-focus-within:[&>.vf-b::after]:opacity-100">
                <img src={asset(`assets/${m.photo}`)} alt={`Portrait of ${m.name}`} className="aspect-[4/5] w-full rounded-xl object-cover" loading="lazy" />
              </Viewfinder>
              <h3 className="mt-5 font-semibold">{m.name}</h3>
              <p className="text-sm text-steel">{m.role}</p>
              <p className="text-sm text-slate">{m.focus}</p>
              <div className="mt-3 flex gap-1 text-slate">
                <a href={`mailto:${m.mail}`} className="rounded-md p-1.5 hover:text-kiln" aria-label={`Email ${m.name}`}>
                  <Icon name="mail" className="h-5 w-5" />
                </a>
                <a href={`https://github.com/${m.gh}`} target="_blank" rel="noreferrer" className="rounded-md p-1.5 hover:text-kiln" aria-label={`${m.name} on GitHub`}>
                  <Icon name="github" className="h-5 w-5" />
                </a>
                <a href={`https://www.linkedin.com/in/${m.li}/`} target="_blank" rel="noreferrer" className="rounded-md p-1.5 hover:text-kiln" aria-label={`${m.name} on LinkedIn`}>
                  <Icon name="linkedin" className="h-5 w-5" />
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
