import { skills } from '@/data/skills'

export function Skills() {
  return (
    <div className="mt-16 lg:mt-24">
      <h3 className="type-heading">Languages and frameworks I use</h3>
      <ul className="mt-8 grid grid-cols-4 gap-x-3 gap-y-8 lg:grid-cols-8 lg:gap-x-6">
        {skills.map(({ name, kind, logo }) => (
          <li key={name} className="group min-w-0">
            <img
              src={logo}
              alt=""
              width="56"
              height="56"
              loading="lazy"
              className="size-11 transition-transform duration-250 ease-out group-hover:-translate-y-1.5 group-hover:-rotate-6 lg:size-14"
            />
            <p className="mt-3 text-[0.9375rem] leading-tight font-semibold sm:text-base">{name}</p>
            <p className="type-data text-muted">{kind}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
