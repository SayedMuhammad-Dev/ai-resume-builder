// Template 4 — exact replica of Sayed Muhammad's CV layout.
// Uses Figtree font, green (#00C853) accents, left-aligned header with a 2-column
// contact grid, green section underlines, and a logo placeholder in Education.
export default function Template_Sayed({ data }) {
  const { personal, summary, experience, education, skills } = data

  const SectionHeading = ({ children }) => (
    <h2
      className="mb-2 mt-6 border-b-2 border-[#00C853] pb-1 text-[13px] font-bold uppercase text-black"
      style={{ letterSpacing: '2px' }}
    >
      {children}
    </h2>
  )

  const initial = (education?.[0]?.institution || 'U').trim().charAt(0).toUpperCase()

  return (
    <div
      className="mx-auto max-w-[800px] bg-white p-10 text-[14px] leading-relaxed text-gray-800"
      style={{ fontFamily: "'Figtree', sans-serif" }}
    >
      {/* HEADER */}
      <header className="border-b border-gray-300 pb-4">
        <h1 className="text-[36px] font-bold leading-none text-black">{personal.fullName}</h1>
        {personal.role && (
          <p className="mt-1 text-[16px] font-bold text-[#00C853]">{personal.role}</p>
        )}

        <div className="mt-3 grid grid-cols-1 gap-x-8 gap-y-1 text-[13px] text-gray-700 sm:grid-cols-2">
          <div className="space-y-1">
            {personal.phone && <p>📞 {personal.phone}</p>}
            {personal.location && <p>📍 {personal.location}</p>}
          </div>
          <div className="space-y-1">
            {personal.email && <p className="break-words">✉️ {personal.email}</p>}
            {personal.linkedin && <p className="break-words">🔗 {personal.linkedin}</p>}
          </div>
          {personal.github && (
            <p className="break-words sm:col-span-2">💻 {personal.github}</p>
          )}
        </div>
      </header>

      {/* PROFESSIONAL SUMMARY */}
      {summary && (
        <section>
          <SectionHeading>Professional Summary</SectionHeading>
          <p className="text-[14px] leading-[1.6] text-[#374151]">{summary}</p>
        </section>
      )}

      {/* PROFESSIONAL EXPERIENCE */}
      {experience?.length > 0 && (
        <section>
          <SectionHeading>Professional Experience</SectionHeading>
          <div className="space-y-4">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex items-baseline justify-between">
                  <h3 className="text-[15px] font-bold text-black">{exp.title}</h3>
                  <span className="whitespace-nowrap text-[13px] text-gray-500">
                    {exp.startDate} – {exp.endLabel}
                  </span>
                </div>
                <p className="text-[14px] font-bold text-[#00C853]">{exp.company}</p>
                {exp.location && <p className="text-[13px] text-gray-500">{exp.location}</p>}
                {exp.bullets?.length > 0 && (
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-[14px] text-gray-600">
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

      {/* TECHNICAL SKILLS */}
      <section>
        <SectionHeading>Technical Skills</SectionHeading>
        <div className="space-y-1.5 text-[14px]">
          {skills.frontend?.length > 0 && (
            <p>
              <span className="font-bold text-[#00C853]">Frontend & Programming: </span>
              <span className="text-gray-700">{skills.frontend.join('  ')}</span>
            </p>
          )}
          {skills.tools?.length > 0 && (
            <p>
              <span className="font-bold text-[#00C853]">Databases & Tools: </span>
              <span className="text-gray-700">{skills.tools.join('  ')}</span>
            </p>
          )}
          {skills.soft?.length > 0 && (
            <p>
              <span className="font-bold text-[#00C853]">Soft Skills: </span>
              <span className="text-gray-700">{skills.soft.join('  ')}</span>
            </p>
          )}
        </div>
      </section>

      {/* EDUCATION */}
      {education?.length > 0 && (
        <section>
          <SectionHeading>Education</SectionHeading>
          <div className="space-y-4">
            {education.map((ed) => (
              <div key={ed.id} className="flex gap-3">
                <div className="mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#00C853]/10 text-[16px] font-bold text-[#00C853]">
                  {(ed.institution || 'U').trim().charAt(0).toUpperCase()}
                </div>
                <div className="flex-1">
                  <div className="flex items-baseline justify-between">
                    <h3 className="text-[15px] font-bold text-black">{ed.degree}</h3>
                    <span className="whitespace-nowrap text-[13px] text-gray-500">
                      {ed.startYear} – {ed.endYear}
                    </span>
                  </div>
                  <p className="text-[14px] font-bold text-[#00C853]">{ed.institution}</p>
                  {ed.grade && <p className="text-[13px] text-gray-600">Grade: {ed.grade}</p>}
                  {ed.project && (
                    <p className="text-[13px] italic text-gray-500">Final Year Project: {ed.project}</p>
                  )}
                  {ed.projectRole && <p className="text-[13px] text-gray-500">Role: {ed.projectRole}</p>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
