import type { Metadata } from "next";
import { getAllPostsMetadata } from "../../../lib/mdx";
import { PostList } from "../components/post-list";
import { RaceBib } from "../components/race-bib";
import { TrainingLog } from "../components/training-log";

export const metadata: Metadata = {
  title: "Running",
  description:
    "Isak Farah’s road to a 1:13 half marathon in Berlin: the goal, the weekly kilometres, and posts about running.",
  alternates: { canonical: "/running" },
};

export default function RunningPage() {
  const posts = getAllPostsMetadata().filter(
    (post) => post.category === "running",
  );

  return (
    <>
      <header className="page-header running-header">
        <div>
          <p className="eyebrow">Where legs break</p>
          <h1>Running</h1>
          <p>
            The other half of the long run. The A-goal is a 1:13 half marathon.
            A sub-35 10k is still on too, after a 35:31 without training
            specifically for it. Consistency beats intensity.
          </p>
          <a
            href="https://www.strava.com/athletes/142589576"
            data-umami-event="Strava link"
            target="_blank"
            rel="noopener noreferrer"
            className="link"
          >
            Follow my training on Strava
          </a>
        </div>
        <RaceBib />
      </header>

      <TrainingLog />

      <section className="running-posts">
        <h2>Posts about running</h2>
        <PostList posts={posts} />
      </section>
    </>
  );
}
