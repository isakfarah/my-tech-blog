"use client";

import { useState } from "react";
import { Arrow, Box, Drawing, Label } from "./mdx/diagram";

const WORKING =
  "A consumer reads orders from Kafka and handles them. If it fails, the event is retried, and after too many tries it goes to a dead letter topic.";
const BROKEN =
  "The consumer is broken. Each order is retried, fails again, and ends up in the dead letter topic.";

/** An order travelling along `path`. Drawn first, so it passes behind boxes. */
function Order({
  path,
  seconds,
  offset,
  fail,
}: {
  path: string;
  seconds: number;
  offset: number;
  fail?: boolean;
}) {
  return (
    <circle r={5} className={fail ? "order order-fail" : "order"}>
      <animateMotion
        path={path}
        dur={`${seconds}s`}
        begin={`${-offset * seconds}s`}
        repeatCount="indefinite"
      />
    </circle>
  );
}

/** Playful drawing for the home page; the Kafka post has the full version. */
export function FailurePath() {
  const [broken, setBroken] = useState(false);

  return (
    <figure className="desk-drawing">
      <Drawing id="home-path" width={400} height={184} label={broken ? BROKEN : WORKING}>
        <Arrow d="M91 18H144" />
        <Arrow d="M255 27H299" />
        <Arrow d="M175 53V156H152" fail />
        <Arrow d="M112 130V40H144" />
        <Arrow d="M215 53V156H239" fail />

        {broken
          ? [0, 0.33, 0.66].map((offset) => (
              <Order
                key={`broken-${offset}`}
                path="M46 18H175V156H112V40H215V156H320"
                seconds={6}
                offset={offset}
                fail
              />
            ))
          : [0, 0.33, 0.66].map((offset) => (
              <Order
                key={`working-${offset}`}
                path="M46 18H200V27H350"
                seconds={3}
                offset={offset}
              />
            ))}

        <Box x={1} y={1} w={90} kind="kafka" title="orders" note="topic" />
        <Box
          x={145}
          y={1}
          w={110}
          kind={broken ? "fail" : "key"}
          title="Consumer"
          note={broken ? "having a day" : "does the work"}
        />
        <Box x={300} y={1} w={99} title="Done" note={broken ? "so quiet…" : "all good"} />
        <Label x={168} y={98} anchor="end">
          fails
        </Label>
        <Box x={1} y={130} w={150} kind="kafka" title="Retry" note="wait, then try again" />
        <Label x={223} y={98}>
          keeps failing
        </Label>
        <Box
          x={240}
          y={130}
          w={159}
          kind="fail"
          title="Dead letter topic"
          note={broken ? "wake up a human" : "empty, hopefully"}
        />
      </Drawing>
      <figcaption>
        <button
          type="button"
          onClick={() => setBroken(!broken)}
          data-umami-event={broken ? "Fix consumer" : "Break consumer"}
        >
          {broken ? "Fix it" : "Break the consumer"}
        </button>
        <span aria-live="polite">
          {broken ? "Nothing is lost, just waiting for you." : "Go on, it’s safe."}
        </span>
      </figcaption>
    </figure>
  );
}
