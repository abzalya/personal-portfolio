import home from "../../content/home.json";
import site from "../../content/site.json";
import ChessBoard from "@/components/ChessBoard/ChessBoard";
import PageLink from "@/components/PageLink/PageLink";
import SideBox from "@/components/SideBox/SideBox";
import TabbedPanel from "@/components/TabbedPanel/TabbedPanel";
import Text from "@/components/Text/Text";

function Hello() {
  return (
    <>
      <h1>Hello</h1>
      <div className="columns">
        <div className="main">
          {home.hello.map((line) => (
            <p key={line}>
              <Text>{line}</Text>
            </p>
          ))}
        </div>
        <div className="side">
          <figure className="figure">
            <ChessBoard {...home.board} />
            <figcaption>
              <Text>{home.board.caption}</Text>
            </figcaption>
          </figure>
        </div>
      </div>
      <h2 id="projects">Projects</h2>
      <div className="table-scroll">
        <table className="wikitable">
          <thead>
            <tr>
              <th scope="col">Name</th>
              <th scope="col">What it does</th>
              <th scope="col">State</th>
            </tr>
          </thead>
          <tbody>
            {home.projects.map((project) => (
              <tr key={project.name}>
                <th scope="row">
                  <PageLink to={project.link}>{project.name}</PageLink>
                </th>
                <td>{project.what}</td>
                <td>{project.state}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

function Now() {
  const updated = new Date(home.now.updated).toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
  return (
    <>
      <h1>Now</h1>
      <ul>
        {home.now.list.map((line) => (
          <li key={line}>
            <Text>{line}</Text>
          </li>
        ))}
      </ul>
      <p className="note">
        Updated on <time dateTime={home.now.updated}>{updated}</time>.
      </p>
    </>
  );
}

function History() {
  return (
    <>
      <h1>History</h1>
      <ul>
        {home.history.map((entry) => (
          <li key={entry.year}>
            <b>{entry.year}</b> <Text>{entry.what}</Text>
          </li>
        ))}
      </ul>
    </>
  );
}

export default function HomePage() {
  const elsewhere = [
    { name: "GitHub", to: "github", known: site.github },
    { name: "LinkedIn", to: "linkedin", known: site.linkedin },
    { name: "Instagram", to: "instagram", known: site.instagram },
    { name: "Email", to: "email", known: site.email },
  ].filter((link) => link.known);

  return (
    <div className="page">
      <header className="site-header home">
        <div>
          <a className="site-name" href="/">
            Abzal Amirbay
          </a>
          <div className="tagline">{home.tagline}</div>
        </div>
      </header>
      <div className="with-side">
        <div className="side">
          <SideBox
            title="navigation"
            links={[
              <a href="/">Home</a>,
              <a href="#projects">Projects</a>,
              <PageLink to="photographs">Photographs</PageLink>,
              <PageLink to="cv">CV</PageLink>,
            ]}
          />
          <SideBox
            title="programs"
            links={[
              <PageLink to="nomad">Play Nomad</PageLink>,
              <PageLink to="echo">Play Echo</PageLink>,
              <PageLink to="fpl">FPL Gaffer</PageLink>,
            ]}
          />
          <SideBox
            title="elsewhere"
            links={elsewhere.map((link) => (
              <PageLink to={link.to}>{link.name}</PageLink>
            ))}
          />
        </div>
        <div className="main">
          <TabbedPanel
            tabs={[
              { label: "Home", body: <Hello /> },
              { label: "Now", body: <Now /> },
              { label: "History", body: <History /> },
            ]}
          />
        </div>
      </div>
      <footer className="note foot">
        No tracking, no cookies. <PageLink to="source">View source</PageLink>
      </footer>
    </div>
  );
}
