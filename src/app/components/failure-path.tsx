import { Arrow, Box, Drawing, Label } from "./mdx/diagram";

const LABEL =
  "A consumer reads orders from Kafka. When it works, the order is done. When it fails, the event is retried, and after too many tries it goes to a dead letter topic.";

/** Small drawing for the home page; the Kafka post has the full version. */
export function FailurePath() {
  return (
    <Drawing id="home-path" width={400} height={184} label={LABEL} className="desk-drawing">
      <Box x={1} y={1} w={90} kind="kafka" title="orders" note="topic" />
      <Arrow d="M91 18H144" />
      <Box x={145} y={1} w={110} kind="key" title="Consumer" note="does the work" />
      <Arrow d="M255 27H299" />
      <Box x={300} y={1} w={99} title="Done" note="all good" />

      <Arrow d="M175 53V156H152" fail />
      <Label x={168} y={98} anchor="end">
        fails
      </Label>
      <Arrow d="M112 130V40H144" />
      <Box x={1} y={130} w={150} kind="kafka" title="Retry" note="wait, then try again" />

      <Arrow d="M215 53V156H239" fail />
      <Label x={223} y={98}>
        keeps failing
      </Label>
      <Box x={240} y={130} w={159} kind="fail" title="Dead letter topic" note="alert a human" />
    </Drawing>
  );
}
