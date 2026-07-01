// Modern template — dark left sidebar (30%) + white content (70%).
export default function Template_Modern({ data }) {
  const { personal, summary, experience, education, skills } = data

  const SidebarHeading = ({ children }) => (
    <h3 className="mb-2 mt-6 text-xs font-bold uppercase tracking-widest text-primary first:mt-0">
      {children}
    </h3>
  )
  const MainHeading = ({ children }) => (
    <h2 className="mb-3 mt-6 text-sm font-bold uppercase tracking-widest text-dark first:mt-0">
      <span className="border-b-2 border-primary pb-1">{children}</span>
    </h2>
  )

  return (
    <div className="mx-auto flex max-w-[800px] bg-white font-sans text-[13px] leading-relaxed">
      {/* Sidebar */}
      <aside className="w-[32%] bg-[#1F2937] p-6 text-white">
        <h1 className="text-2xl font-bold leading-tight">{personal.fullName}</h1>
        {personal.role && <p className="mt-1 text-[12px] text-gray-300">{personal.role}</p>}

        <SidebarHeading>Contact</SidebarHeading>
        <ul className="space-y-1.5 text-[12px] text-gray-200">
          {personal.phone && <li>📞 {personal.phone}</li>}
          {personal.email && <li className="break-words">✉️ {personal.email}</li>}
          {personal.location && <li>📍 {personal.location}</li>}
          {personal.linkedin && <li className="break-words">🔗 {personal.linkedin}</li>}
          {personal.github && <li className="break-words">💻 {personal.github}</li>}
        </ul>

        <SidebarHeading>Frontend & Programming</SidebarHeading>
        <div className="flex flex-wrap gap-1.5">
          {skills.frontend.map((s, i) => (
            <span key={i} className="rounded bg-white/10 px-2 py-0.5 text-[11px]">
              {s}
            </span>
          ))}
        </div>

        <SidebarHeading>Tools & Databases</SidebarHeading>
        <div className="flex flex-wrap gap-1.5">
          {skills.tools.map((s, i) => (
            <span key={i} className="rounded bg-white/10 px-2 py-0.5 text-[11px]">
              {s}
            </span>
          ))}
        </div>

        <SidebarHeading>Soft Skills</SidebarHeading>
        <div className="flex flex-wrap gap-1.5">
          {skills.soft.map((s, i) => (
            <span key={i} className="rounded bg-white/10 px-2 py-0.5 text-[11px]">
              {s}
            </span>
          ))}
        </div>
      </aside>

      {/* Main content */}
      <main className="w-[68%] p-7 text-gray-800">
        {summary && (
          <section>
            <MainHeading>Summary</MainHeading>
            <p className="text-gray-700">{summary}</p>
          </section>
        )}

        {experience?.length > 0 && (
          <section>
            <MainHeading>Experience</MainHeading>
            <div className="space-y-4">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex items-baseline justify-between">
                    <span className="font-bold text-dark">{exp.title}</span>
                    <span className="text-[11px] text-gray-500">
                      {exp.startDate} – {exp.endLabel}
                    </span>
                  </div>
                  <p className="text-primary-dark">
                    {exp.company}
                    {exp.location ? ` · ${exp.location}` : ''}
                  </p>
                  {exp.bullets?.length > 0 && (
                    <ul className="mt-1 list-disc space-y-0.5 pl-5 text-gray-700">
                      {exp.bullets.map((b, i) => (
                        <li key={i}>{b}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {education?.length > 0 && (
          <section>
            <MainHeading>Education</MainHeading>
            <div className="space-y-3">
              {education.map((ed) => (
                <div key={ed.id}>
                  <div className="flex items-baseline justify-between">
                    <span className="font-bold text-dark">{ed.degree}</span>
                    <span className="text-[11px] text-gray-500">
                      {ed.startYear} – {ed.endYear}
                    </span>
                  </div>
                  <p className="text-primary-dark">{ed.institution}</p>
                  {ed.grade && <p className="text-gray-600">Grade: {ed.grade}</p>}
                  {ed.project && <p className="italic text-gray-600">Project: {ed.project}</p>}
                  {ed.projectRole && <p className="text-gray-600">Role: {ed.projectRole}</p>}
                </div>
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  )
}
