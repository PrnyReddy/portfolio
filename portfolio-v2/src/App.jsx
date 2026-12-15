import { useEffect, useState } from 'react'
import { Activity, ArrowUpRight, ChevronRight, FolderGit2, Github, Layers, Linkedin, Send } from 'lucide-react'
import GitHubCalendar from 'react-github-calendar'
import { LeetCodeHeatmap } from './components/LeetCodeHeatmap'
import ContactForm from './components/ContactForm'

// indigo ramps for the activity calendars, empty cell first
const heat = {
  dark: ['#1c1d23', '#2e3166', '#454aa6', '#5b5fe6', '#9da0ff'],
  light: ['#f0f0f3', '#c9cbf7', '#9da0ff', '#7b7ff6', '#4a4ed8'],
}

const projects = [
  {
    title: 'Agent Eval Gate',
    summary: 'In a 15-task test store, it caught an agent claiming a refund it never made. A naive gate fails 70% of unchanged runs; this one fails none.',
    latest: true,
    type: 'Agent evaluation',
    desc: 'A CI gate for AI agents that grades the database the agent leaves behind, not what it says. It catches replies that claim actions that never happened, and fails a pull request only when the pass rate drops further than run-to-run noise explains.',
    tech: ['Python', 'OpenTelemetry', 'LLM judge', 'GitHub Actions'],
    href: 'https://prnyreddy.github.io/agent-eval-gate/',
    cta: 'See results',
    source: 'https://github.com/PrnyReddy/agent-eval-gate',
  },
  {
    title: 'Kiln',
    summary: 'Live resume roaster. The match score shows its arithmetic, and invented rewrites are dropped.',
    latest: true,
    type: 'GenAI web app',
    desc: 'Upload a PDF or paste a resume for a straight roast and sharper bullets. Add a job description and it also returns a 0-100 match score built from skill coverage and embedding similarity, plus the skills the job asks for that you never mention. Nothing is stored.',
    tech: ['React', 'FastAPI', 'Embeddings', 'OpenRouter'],
    href: 'https://kiln.prny.tech',
    cta: 'Open app',
    source: 'https://github.com/PrnyReddy/kiln',
  },
  {
    title: 'MCP Gate',
    summary: 'Flags 67% of poisoned tools on the public MCPTox benchmark at 0.8% false positives, fully offline.',
    latest: true,
    type: 'AI security',
    desc: 'A local security gateway that sits between an MCP client and a server. It removes poisoned tools, pins each tool description to catch silent changes, enforces a per-tool policy, checks bearer tokens, and writes an audit line for every decision. The results page lists what it misses.',
    tech: ['Python', 'MCP', 'GitHub Actions'],
    href: 'https://prnyreddy.github.io/mcp-gate/',
    cta: 'See results',
    source: 'https://github.com/PrnyReddy/mcp-gate',
  },
  {
    title: 'Retrieval Gate',
    summary: 'On a public labelled benchmark, hybrid search scored best. The reranker made results worse and was about 300x slower.',
    latest: true,
    type: 'RAG evaluation',
    desc: 'Scores keyword, vector, hybrid and reranked search on 300 human-labelled queries over 5,183 documents, with 95% intervals to separate real gains from noise. A CI gate fails the build when retrieval quality drops.',
    tech: ['Python', 'FastEmbed', 'NumPy', 'GitHub Actions'],
    href: 'https://rag.prny.tech',
    cta: 'See results',
    source: 'https://github.com/PrnyReddy/retrieval-gate',
  },
  {
    title: 'Collaborative Whiteboard',
    summary: 'Draw together in real time; every stroke syncs to every open browser.',
    type: 'Real-time web app',
    desc: 'Share a room link and draw together with pens, shapes, an eraser, and undo and redo. A Node.js server relays every stroke over Socket.io and shows who is connected.',
    tech: ['React', 'Node.js', 'Socket.io', 'Express'],
    href: 'https://board.prny.tech',
    cta: 'Open app',
    source: 'https://github.com/PrnyReddy/whiteboard',
  },
  {
    title: 'Multi-Agent Course Summarizer',
    summary: 'Agents turn a YouTube lecture or text into a summary, quiz and glossary.',
    type: 'Multi-agent LLM',
    desc: 'Multi-agent LLM pipeline that turns YouTube videos or text into summaries, quizzes and glossaries, with model routing, retries and Redis caching.',
    tech: ['FastAPI', 'LangChain', 'Whisper', 'Redis', 'Streamlit'],
    href: 'https://github.com/PrnyReddy/ai-summarizer',
    cta: 'Source',
  },
]

const skills = [
  ['Languages', 'JavaScript, TypeScript, Python, C++, SQL'],
  ['Frontend', 'React, Redux'],
  ['Backend', 'Node.js, Express, FastAPI, Kafka, REST, JWT'],
  ['AI & GenAI', 'LLMs, RAG, LangChain, AutoGen, Azure OpenAI, AWS Bedrock'],
  ['Data', 'PostgreSQL, Elasticsearch, Redis, Databricks'],
  ['DevOps', 'Docker, Kubernetes, Jenkins, AWS, GitHub Actions'],
]

const icon = { size: 16, strokeWidth: 1.7 }

const views = [
  { id: 'work', label: 'Work', Icon: FolderGit2, count: projects.length },
  { id: 'stack', label: 'Stack', Icon: Layers },
  { id: 'activity', label: 'Activity', Icon: Activity },
  { id: 'contact', label: 'Contact', Icon: Send },
]

// project initials on a hue-hashed tile; the hash skips 40-80deg so no tile turns yellow
const tile = (title) => {
  let h = 0
  for (const c of title) h = (h * 31 + c.charCodeAt(0)) % 320
  if (h >= 40) h += 40
  return { background: `hsl(${h} 42% 34%)` }
}
const initials = (title) => title.split(' ').slice(0, 2).map((w) => w[0]).join('')

function ProjectRow({ p }) {
  return (
    <details className="row">
      <summary>
        <span className="tile" style={tile(p.title)} aria-hidden="true">{initials(p.title)}</span>
        <span className="row-main">
          <span className="row-title">{p.title}</span>
          <span className="row-summary">{p.summary}</span>
        </span>
        <span className="row-type">{p.type}</span>
        <span className="row-tags">{p.tech.slice(0, 3).map((t) => <span className="tag" key={t}>{t}</span>)}</span>
        <ChevronRight {...icon} className="chev" aria-hidden="true" />
      </summary>
      <div className="row-body">
        <p>{p.desc}</p>
        <p className="row-tech">{p.tech.join(' · ')}</p>
        <div className="row-actions">
          <a className="btn btn-primary" href={p.href} target="_blank" rel="noopener noreferrer">{p.cta}<ArrowUpRight {...icon} aria-hidden="true" /></a>
          {p.source && <a className="btn" href={p.source} target="_blank" rel="noopener noreferrer">Source<ArrowUpRight {...icon} aria-hidden="true" /></a>}
        </div>
      </div>
    </details>
  )
}

export default function App() {
  const [current, setCurrent] = useState('work')

  useEffect(() => {
    // highlight the sidebar item for the section in view
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setCurrent(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    views.forEach((v) => io.observe(document.getElementById(v.id)))
    return () => io.disconnect()
  }, [])

  const groups = [['Latest', projects.filter((p) => p.latest)], ['Earlier', projects.filter((p) => !p.latest)]]

  return (
    <div className="shell">
      <aside className="sidebar">
        <a className="brand" href="#top">
          <span className="logo" aria-hidden="true">PR</span>Pranay Reddy
        </a>
        <nav aria-label="Sections">
          {views.map(({ id, label, Icon, count }) => (
            <a key={id} href={`#${id}`} className={current === id ? 'nav-item current' : 'nav-item'} aria-current={current === id ? 'true' : undefined}>
              <Icon {...icon} aria-hidden="true" />
              {label}
              {count && <span className="count">{count}</span>}
            </a>
          ))}
        </nav>
        <div className="sidebar-foot">
          <p className="status"><span className="status-dot" aria-hidden="true" />Open to work</p>
        </div>
      </aside>

      <main id="top">
        <header className="intro">
          <h1>Pranay Reddy</h1>
          <p className="role">Full-stack, data and GenAI engineer</p>
          <p className="lede">I build web apps and the AI features inside them. Two years of professional experience, open to roles in India and remote.</p>
          <div className="intro-actions">
            <a className="btn btn-primary" href="#contact"><Send {...icon} aria-hidden="true" />Get in touch</a>
            <a className="btn" href="https://github.com/PrnyReddy" target="_blank" rel="noopener noreferrer"><Github {...icon} aria-hidden="true" />GitHub</a>
            <a className="btn" href="https://linkedin.com/in/prnyreddy" target="_blank" rel="noopener noreferrer"><Linkedin {...icon} aria-hidden="true" />LinkedIn</a>
          </div>
        </header>

        <section id="work" aria-labelledby="work-h">
          <div className="view-head"><h2 id="work-h">Work</h2><span className="count">{projects.length}</span></div>
          {groups.map(([name, list]) => (
            <div key={name}>
              <h3 className={name === 'Latest' ? 'group new' : 'group'}>{name}<span className="count">{list.length}</span></h3>
              {list.map((p) => <ProjectRow key={p.title} p={p} />)}
            </div>
          ))}
        </section>

        <section id="stack" aria-labelledby="stack-h">
          <div className="view-head"><h2 id="stack-h">Stack</h2></div>
          {skills.map(([k, v]) => (
            <div className="stack-row" key={k}>
              <span className="stack-label">{k}</span>
              <span className="row-tags">{v.split(', ').map((t) => <span className="tag" key={t}>{t}</span>)}</span>
            </div>
          ))}
        </section>

        <section id="activity" aria-labelledby="activity-h">
          <div className="view-head"><h2 id="activity-h">Activity</h2></div>
          <div className="heat">
            <h3 className="group">GitHub</h3>
            <GitHubCalendar username="prnyreddy" blockSize={12} blockMargin={4} fontSize={12} theme={heat} />
          </div>
          <div className="heat leetcode-wrapper">
            <h3 className="group">LeetCode</h3>
            <LeetCodeHeatmap username="prnyreddy" blockSize={12} blockMargin={4} fontSize={12} theme={heat} />
          </div>
        </section>

        <section id="contact" aria-labelledby="contact-h">
          <div className="view-head"><h2 id="contact-h">Contact</h2></div>
          <div className="contact-body">
            <p className="lede">Have a role in mind? Leave a message and I'll get back to you by email.</p>
            <ContactForm />
          </div>
        </section>
      </main>
    </div>
  )
}
