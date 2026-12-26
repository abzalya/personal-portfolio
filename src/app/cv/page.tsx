import type { Metadata } from "next";
import cv from "../../../content/cv.json";
import site from "../../../content/site.json";
import PageLink from "@/components/PageLink/PageLink";
import Text from "@/components/Text/Text";

export const metadata: Metadata = {
  title: "CV",
  description: "Education, career, projects and skills of Abzal Amirbay.",
};

const SECTIONS = [
  { id: "education", title: "Education" },
  { id: "career", title: "Career" },
  { id: "projects", title: "Projects" },
  { id: "skills", title: "Skills" },
  { id: "outside", title: "Outside work" },
];

function Heading({ id }: { id: string }) {
  return <h2 id={id}>{SECTIONS.find((section) => section.id === id)?.title}</h2>;
}

function Infobox() {
  const contact = [
    { name: "Email", to: "email", address: site.email },
    { name: "LinkedIn", to: "linkedin", address: site.linkedin },
  ].filter((entry) => entry.address);

  return (
    <aside className="infobox right">
      <div className="infobox-title">Abzal Amirbay</div>
      <div className="infobox-picture fill">
        {cv.portrait ? (
          <img src={cv.portrait} alt="Abzal Amirbay" />
        ) : (
          <div className="empty">No portrait yet</div>
        )}
      </div>
      <table>
        <tbody>
          {cv.facts.map((fact) => (
            <tr key={fact.name}>
              <th scope="row">{fact.name}</th>
              <td>
                <Text>{fact.value}</Text>
              </td>
            </tr>
          ))}
          <tr>
            <th scope="row">Contact</th>
            <td>
              {contact.map((entry, i) => (
                <span key={entry.name}>
                  {i > 0 && ", "}
                  <PageLink to={entry.to}>{entry.name}</PageLink>
                  <span className="print-only"> {entry.address}</span>
                </span>
              ))}
            </td>
          </tr>
        </tbody>
      </table>
    </aside>
  );
}

export default function CvPage() {
  return (
    <div className="page">
      <nav className="tabs" aria-label="Site">
        <PageLink to="home">Home</PageLink>
        <a href="/cv" aria-current="page">
          CV
        </a>
        <PageLink to="projects">Projects</PageLink>
        <PageLink to="photographs">Photographs</PageLink>
      </nav>
      <main className="panel article">
        <h1>Abzal Amirbay</h1>
        <p className="hatnote">
          Written by its own subject, so read it with that in mind.
        </p>
        <Infobox />
        <p>
          <Text>{cv.intro}</Text>
        </p>
        <nav className="contents" aria-label="Contents">
          <b>Contents</b>
          <ol>
            {SECTIONS.map((section) => (
              <li key={section.id}>
                <a href={`#${section.id}`}>{section.title}</a>
              </li>
            ))}
          </ol>
        </nav>

        <Heading id="education" />
        {cv.education.map((line) => (
          <p key={line}>
            <Text>{line}</Text>
          </p>
        ))}

        <Heading id="career" />
        {cv.career.map((job) => (
          <div key={job.company}>
            <p>
              <b>{job.company}</b>
              {job.group && ` (${job.group})`}, {job.role}, {job.from} to{" "}
              {job.to}.
            </p>
            <ul>
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}

        <Heading id="projects" />
        <ul>
          {cv.projects.map((line) => (
            <li key={line}>
              <Text>{line}</Text>
            </li>
          ))}
        </ul>

        <Heading id="skills" />
        <p>
          <Text>{cv.skills}</Text>
        </p>

        <Heading id="outside" />
        <p>
          <Text>{cv.outside}</Text>
        </p>
      </main>
    </div>
  );
}
