/** Heading on the left, content on the right. */
export function Chapter({ title, children }) {
  return (
    <section className="wrap grid-12 gap-y-6 py-12 lg:py-20">
      <h2 className="type-heading col-span-12 md:col-span-4">{title}</h2>
      <div className="col-span-12 md:col-span-7 md:col-start-6">{children}</div>
    </section>
  )
}

export function Points({ items }) {
  return (
    <ul className="space-y-8">
      {items.map(({ title, body }) => (
        <li key={title}>
          <h3 className="text-xl font-semibold">{title}</h3>
          <p className="type-body mt-1 text-muted">{body}</p>
        </li>
      ))}
    </ul>
  )
}
