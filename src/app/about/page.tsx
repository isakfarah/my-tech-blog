import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { FaLinkedin } from "react-icons/fa6";
import { SiGithub, SiInstagram, SiStrava } from "react-icons/si";

export const metadata: Metadata = {
  title: "About",
  description: 
    "Senior software engineer, consultant and long-distance runner writing about distributed systems.",
  alternates: { canonical: "/about" },
};

const social = [
  { href: "https://github.com/isakfarah", Icon: SiGithub, label: "GitHub" },
  { href: "https://www.linkedin.com/in/isak-farah-5b86a5166/", Icon: FaLinkedin, label: "LinkedIn" },
  { href: "https://www.instagram.com/runwithisak/", Icon: SiInstagram, label: "Instagram" },
  { href: "https://www.strava.com/athletes/142589576", Icon: SiStrava, label: "Strava" },
];

export default function AboutPage() {
  return (
    <>
      <header className="profile">
        <Image
          src="/about-image.jpg"
          alt="Portrait of Isak Farah"
          width={192}
          height={271}
          priority
        />
        <div>
          <h1>About Me</h1>
          <p>Senior Software Engineer, Consultant &amp; Long Distance Runner</p>
          <div className="social">
            {social.map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                data-umami-event={`${label} link`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Icon aria-hidden /> {label}
              </a>
            ))}
          </div>
        </div>
      </header>

      <div className="prose about-body">
        <h2>About — Unoptimized</h2>
        <p>
          Unoptimized is a personal space for thinking out loud about systems —
          technical, physical, and societal. It’s written from the belief that
          most things worth building or understanding cannot be fully optimized
          without losing something important: context, resilience, or humanity.
          This applies as much to software and infrastructure as it does to
          bodies, communities, and nations.
        </p>
        <h2>Technology</h2>
        <p>
          I’m a senior software engineer and consultant with 5+ years of
          experience, rooted in the JVM ecosystem and modern backend systems.
          What I enjoy most is distributed systems, and Kafka in particular. I
          primarily work with Java and Spring, building
          services that need to survive real-world conditions: latency, scale,
          failure, and human error. I&apos;m interested in how systems behave under
          load — not just benchmarks, but what happens over time when
          abstractions leak and assumptions break. On the platform side, I spend
          a lot of time around Kubernetes, containers, and DevOps practices.
          Less in pursuit of &ldquo;perfect architecture&rdquo; and more in understanding:
        </p>
        <ul>
          <li>operational simplicity vs. theoretical elegance</li>
          <li>observability over premature optimization</li>
          <li>failure as a first-class design constraint</li>
        </ul>
        <p>
          This blog is where I explore JVM internals, distributed systems, and
          infrastructure choices — often focusing on trade-offs, not
          prescriptions.
        </p>
        <ul className="note">
          <li>Java / Kotlin / Spring / Spring Boot</li>
          <li>gRPC / REST</li>
          <li>K8s / Docker / DevOps</li>
          <li>Kafka / SQL / NoSQL</li>
        </ul>
        <h2>Running</h2>
        <p>
          Outside of code, I’m a long-distance runner. Running has shaped how I
          think about systems more than any book or framework. Long-distance
          training teaches lessons that transfer directly to engineering and
          life:
        </p>
        <ul>
          <li>consistency beats intensity</li>
          <li>recovery is part of progress</li>
          <li>pushing everything to the limit is unsustainable</li>
        </ul>
        <p>
          I train primarily for endurance — respecting pace, terrain, and time.
          The long run is where discipline, patience, and clarity are built.
          That mindset strongly influences how I approach both technical
          problems and personal growth.
        </p>
        <p>
          Some posts here use running as metaphor; others are simply reflections
          from time spent moving slowly and thinking deeply.
        </p>
        <p className="note">
          My A-goal is a 1:13 half marathon. A sub-35 min 10k is still on too:
          I ran 35:31 without training specifically for it. Running provides
          the discipline and mental clarity needed to solve complex
          architectural problems. <Link href="/running">See my training</Link>.
        </p>
        <h2>The Mission</h2>
        <p>
          The mission of <em>Unoptimized</em> is simple:
        </p>
        <ul>
          <li>to think in public</li>
          <li>to resist shallow certainty</li>
          <li>to document ideas before they&apos;re polished</li>
        </ul>
        <p>
          This is not a productivity blog, a manifesto, or a feed for hot takes.
          It’s a long-term notebook — shaped by code, running, and the world as
          it is, not as it’s promised to be.
        </p>
      </div>
    </>
  );
}
