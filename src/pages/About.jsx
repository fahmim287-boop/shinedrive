import { business } from '../data/business.js'

const objectives = [
  'Make booking a car wash simple, from any phone or computer.',
  'Show clear prices and open time slots before customers book.',
  'Reduce waiting by giving each arrival slot to one customer.',
]

const values = [
  { name: 'Amanah', meaning: 'Trust', text: 'We take care of your vehicle and protect your personal details.' },
  { name: 'Sidq', meaning: 'Honesty', text: 'We describe each service as it is and make no false claims.' },
  { name: 'Adl', meaning: 'Fairness', text: 'Every customer sees the same prices and the same open slots.' },
  { name: 'Transparency', meaning: 'Openness', text: 'We show prices, inclusions and policies before you book.' },
]

export default function About() {
  return (
    <div className="page space-y-10">
      <title>About | ShineDrive</title>
      <section className="space-y-4">
        <h1>About ShineDrive</h1>
        <p className="max-w-2xl text-slate">
          ShineDrive is a car wash and detailing business in Gombak, Selangor. We serve {business.areas}, with
          packages from a basic exterior wash to full vehicle detailing.
        </p>
      </section>
      <section className="space-y-4">
        <h2>Our objectives</h2>
        <ul className="list-disc space-y-2 pl-5 marker:text-aqua">
          {objectives.map((objective) => (
            <li key={objective}>{objective}</li>
          ))}
        </ul>
      </section>
      <section className="space-y-4">
        <h2>Our values</h2>
        <div className="grid gap-6 sm:grid-cols-2">
          {values.map((value) => (
            <article key={value.name} className="card space-y-2">
              <h3>{value.name}</h3>
              <p className="font-medium">{value.meaning}</p>
              <p className="text-slate">{value.text}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
