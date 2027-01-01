import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getAllPostsMetadata } from "../../lib/mdx";
import { getTraining } from "../../lib/training";
import { FailurePath } from "./components/failure-path";
import { PostList } from "./components/post-list";
import { RaceBib } from "./components/race-bib";

const RECENT_POSTS = 5;

export default function Home() {
  const { race } = getTraining();
  const engineering = getAllPostsMetadata().filter(
    (post) => post.category !== "running",
  );

  return (
    <>
      <section className="hero">
        <h1>
          Built for the <span className="marker">long run</span>
        </h1>
        <p className="lead">
          Hi <span aria-hidden="true" className="wave">👋</span> I’m Isak. I
          build and explore backend systems, with a particular interest in
          distributed systems, event-driven architecture and the engineering
          trade-offs behind reliable software.
        </p>
        <p className="detail">
          Writing about Java, Spring Boot, Kafka and the things I learn along
          the way.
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
            <p className="eyebrow">Where systems break</p>
            <h2>At the desk</h2>
            <p>
              I’m a senior software engineer and consultant with 5+ years of
              experience. What interests me most is what happens after the
              deploy: when systems fail, retry and have to recover.
            </p>
            <Link href="/tags/tech" className="link">
              All engineering posts
            </Link>
          </div>
          <FailurePath />
        </div>
        <PostList posts={engineering.slice(0, RECENT_POSTS)} />
      </section>

      <div className="beyond">
        <section>
          <p className="eyebrow">Where I break it down</p>
          <h2>What I’m building</h2>
          <a
            href="https://github.com/isakfarah/spring-crash-course"
            data-umami-event="Spring crash course link"
            target="_blank"
            rel="noopener noreferrer"
            className="project"
          >
            <span className="cover" aria-hidden>
              <span>Spring Boot crash course</span>
              <i>2 h</i>
            </span>
            <span className="project-text">
              <b>Spring Boot crash course</b>
              <span>
                A two-hour, hands-on introduction for Java developers, one git
                branch per step.
              </span>
            </span>
            <ArrowUpRight aria-hidden size={20} />
          </a>
        </section>

        <section className="away">
          <div>
            <p className="eyebrow">Where legs break</p>
            <h2>After hours</h2>
            <p>
              I run long distances.
              {race && (
                <>
                  {" "}
                  I’m training for the {race.name}, where the goal is 1:13.
                </>
              )}
            </p>
            <Link href="/running" className="link">
              See my training
            </Link>
          </div>
          <RaceBib />
        </section>
      </div>
    </>
  );
}
