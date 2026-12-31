import Link from "next/link";
import { getAllPostsMetadata } from "../../lib/mdx";
import { FailurePath } from "./components/failure-path";
import { PostList } from "./components/post-list";
import { RaceBib } from "./components/race-bib";
import { TrainingLog } from "./components/training-log";

const RECENT_POSTS = 5;
const RECENT_RUNNING_POSTS = 1;

export default function Home() {
  const posts = getAllPostsMetadata();
  const running = posts.filter((post) => post.category === "running");
  const engineering = posts.filter((post) => post.category !== "running");

  return (
    <>
      <section className="hero">
        <h1>
          Built for the <span className="marker">long run</span>
        </h1>
        <p className="lead">
          Hi <span aria-hidden="true">👋</span> I’m Isak, a senior software
          engineer and consultant. I write about Kafka and distributed systems:
          what breaks, and how to build so it survives.
        </p>
        <div className="hero-links">
          <Link href="/about" className="link">
            More about me
          </Link>
        </div>
      </section>

      <section className="desk">
        <div className="desk-intro">
          <div>
            <h2>At the desk</h2>
            <p>
              5+ years of building backend systems with Java, Spring and Kafka.
              I’m most interested in what happens over time, when abstractions
              leak and assumptions break.
            </p>
            <Link href="/tags/tech" className="link">
              All engineering posts
            </Link>
          </div>
          <FailurePath />
        </div>
        <PostList posts={engineering.slice(0, RECENT_POSTS)} />
      </section>

      <section id="on-the-road" className="road">
        <div className="road-head">
          <h2>On the road</h2>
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
        <div className="road-body">
          <RaceBib />
          <TrainingLog />
        </div>
        {running.slice(0, RECENT_RUNNING_POSTS).map((post) => (
          <p key={post.slug} className="road-post">
            From the blog:{" "}
            <Link href={`/blog/${post.slug}`} className="link">
              {post.title}
            </Link>
          </p>
        ))}
      </section>
    </>
  );
}
