// Minimal template — maximum whitespace, large left-aligned name, thin gray dividers.
export default function Template_Minimal({ data }) {
  const { personal, summary, experience, education, skills } = data
  const contact = [personal.phone, personal.email, personal.location, personal.linkedin, personal.github].filter(
    Boolean
  )
  const allSkills = [...skills.frontend, ...skills.tools, ...skills.soft]

  const Heading = ({ children }) => (
    <h2 className="mb-3 mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-gray-400">
      {children}
    </h2>
  )

  return (
    <div className="mx-auto max-w-[800px] bg-white p-12 font-sans text-[13px] leading-relaxed text-gray-800">
      <h1 className="text-[36px] font-light tracking-tight text-dark">{personal.fullName}</h1>
      {personal.role && <p className="mt-1 text-[15px] text-gray-500">{personal.role}</p>}
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-gray-500">
        {contact.map((c, i) => (
          <span key={i}>{c}</span>
        ))}
      </div>

      {summary && (
        <>
          <div className="mt-6 h-px w-full bg-gray-200" />
          <section>
            <Heading>Summary</Heading>
            <p className="text-gray-700">{summary}</p>
          </section>
        </>
      )}

      {experience?.length > 0 && (
        <>
          <div className="mt-6 h-px w-full bg-gray-200" />
          <section>
            <Heading>Experience</Heading>
            <div className="space-y-5">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex items-baseline justify-between">
                    <span className="font-medium text-dark">
                      {exp.title} · <span className="text-gray-500">{exp.company}</span>
                    </span>
                    <span className="text-[12px] text-gray-400">
                      {exp.startDate} – {exp.endLabel}
                    </span>
                  </div>
                  {exp.bullets?.length > 0 && (
                    <ul className="mt-1.5 space-y-1 text-gray-600">
                      {exp.bullets.map((b, i) => (
                        <li key={i} className="pl-4 -indent-4">
                          — {b}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {education?.length > 0 && (
        <>
          <div className="mt-6 h-px w-full bg-gray-200" />
          <section>
            <Heading>Education</Heading>
            <div className="space-y-3">
              {education.map((ed) => (
                <div key={ed.id} className="flex items-baseline justify-between">
                  <div>
                    <span className="font-medium text-dark">{ed.degree}</span>
                    <span className="text-gray-500"> · {ed.institution}</span>
                    {ed.project && <p className="text-[12px] text-gray-500">Project: {ed.project}</p>}
                  </div>
                  <span className="whitespace-nowrap text-[12px] text-gray-400">
                    {ed.startYear} – {ed.endYear}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {allSkills.length > 0 && (
        <>
          <div className="mt-6 h-px w-full bg-gray-200" />
          <section>
            <Heading>Skills</Heading>
            <p className="text-gray-600">{allSkills.join(', ')}</p>
          </section>
        </>
      )}
    </div>
  )
}
