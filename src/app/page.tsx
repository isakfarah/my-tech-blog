import Link from "next/link";
import { getAllPostsMetadata } from "../../lib/mdx";
import { PostList } from "./components/post-list";
import { RaceBib } from "./components/race-bib";
import { TrainingLog } from "./components/training-log";

const RECENT_POSTS = 6;

export default function Home() {
  const posts = getAllPostsMetadata();

  return (
    <>
      <section className="hero">
        <div>
          <h1>
            Built for the <span className="marker">long run</span>
          </h1>
          <p className="lead">
            Hi <span aria-hidden="true">👋</span> I’m Isak, a senior software
            engineer, consultant and long-distance runner.
          </p>
          <p className="detail">
            I write about distributed systems, Kafka, and endurance, with a
            bias towards resilience, context, and long-term thinking.
          </p>
          <div className="hero-links">
            <Link href="/about" className="link">
              More about me
            </Link>
            <a
              href="https://www.strava.com/athletes/142589576"
              data-umami-event="Strava link"
              target="_blank"
              rel="noopener noreferrer"
              className="link"
            >
              Follow my training
            </a>
          </div>
        </div>
        <RaceBib />
      </section>

      <section>
        <div className="section-head">
          <h2>Latest posts</h2>
          <Link href="/archive" className="link">
            All posts
          </Link>
        </div>
        <PostList posts={posts.slice(0, RECENT_POSTS)} />
      </section>

      <TrainingLog />

      <div className="pair">
        <section>
          <h2>At the desk</h2>
          <p>
            5+ years of building backend systems, and a soft spot for Kafka and
            distributed systems. I’m interested in what happens over time, when
            abstractions leak and assumptions break.
          </p>
          <Link href="/tags/tech" className="link">
            Read about tech
          </Link>
        </section>
        <section>
          <h2>On the road</h2>
          <p>
            The A-goal is a 1:13 half marathon. A sub-35 10k is still on too,
            after a 35:31 without training specifically for it. Consistency
            beats intensity.
          </p>
          <Link href="/tags/running" className="link">
            Read about running
          </Link>
        </section>
      </div>
    </>
  );
}
