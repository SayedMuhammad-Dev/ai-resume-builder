// Classic template — traditional, corporate, black text on white, centered header.
export default function Template_Classic({ data }) {
  const { personal, summary, experience, education, skills } = data
  const contact = [personal.phone, personal.email, personal.location, personal.linkedin, personal.github].filter(
    Boolean
  )
  const allSkills = [...skills.frontend, ...skills.tools, ...skills.soft]

  const Heading = ({ children }) => (
    <h2 className="mb-2 mt-5 border-l-4 border-primary pl-2 text-sm font-bold uppercase tracking-widest text-dark">
      {children}
    </h2>
  )

  return (
    <div className="mx-auto max-w-[800px] bg-white p-10 font-sans text-[13px] leading-relaxed text-gray-800">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-[28px] font-bold text-dark">{personal.fullName}</h1>
        {personal.role && <p className="mt-1 text-[14px] text-gray-500">{personal.role}</p>}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-[12px] text-gray-600">
          {contact.map((c, i) => (
            <span key={i} className="flex items-center gap-2">
              {i > 0 && <span className="text-primary">•</span>}
              {c}
            </span>
          ))}
        </div>
      </div>

      <div className="my-4 h-0.5 w-full bg-primary" />

      {summary && (
        <section>
          <Heading>Professional Summary</Heading>
          <p className="text-gray-700">{summary}</p>
        </section>
      )}

      {experience?.length > 0 && (
        <section>
          <Heading>Professional Experience</Heading>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex items-baseline justify-between">
                  <span className="font-bold text-dark">{exp.company}</span>
                  <span className="text-[12px] text-gray-500">
                    {exp.startDate} – {exp.endLabel}
                  </span>
                </div>
                <p className="italic text-gray-600">
                  {exp.title}
                  {exp.location ? `, ${exp.location}` : ''}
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
          <Heading>Education</Heading>
          <div className="space-y-3">
            {education.map((ed) => (
              <div key={ed.id}>
                <div className="flex items-baseline justify-between">
                  <span className="font-bold text-dark">{ed.degree}</span>
                  <span className="text-[12px] text-gray-500">
                    {ed.startYear} – {ed.endYear}
                  </span>
                </div>
                <p className="text-gray-600">{ed.institution}</p>
                {ed.grade && <p className="text-gray-600">Grade: {ed.grade}</p>}
                {ed.project && <p className="italic text-gray-600">Project: {ed.project}</p>}
                {ed.projectRole && <p className="text-gray-600">Role: {ed.projectRole}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {allSkills.length > 0 && (
        <section>
          <Heading>Skills</Heading>
          <div className="grid grid-cols-2 gap-x-6 gap-y-1">
            {allSkills.map((s, i) => (
              <span key={i} className="text-gray-700">
                • {s}
              </span>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
