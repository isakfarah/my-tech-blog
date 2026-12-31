import { Area, Arrow, Box, Drawing, Label } from "./diagram";

const FLOW_LABEL =
  "The order service saves the order and its event in one transaction. An outbox job sends the event to the orders topic in Kafka. The consumer checks the event ID, skips duplicates, and creates the invoice.";

function OrderService({ w }: { w: number }) {
  const inner = w - 28;
  const mid = w / 2;
  return (
    <>
      <Area x={0} y={0} w={w} h={256} label="Order service" />
      <Box x={14} y={38} w={inner} title="1. Order comes in" note="customer request" />
      <Arrow d={`M${mid} 90V113`} />
      <Box x={14} y={114} w={inner} kind="key" title="2. Save order + event" note="one database transaction" />
      <Arrow d={`M${mid} 166V189`} />
      <Box x={14} y={190} w={inner} title="3. Outbox job sends it" note="runs in the background" />
    </>
  );
}

function ConsumerService({ x, y, w }: { x: number; y: number; w: number }) {
  const inner = w - 28;
  const mid = x + w / 2;
  return (
    <>
      <Area x={x} y={y} w={w} h={256} label="Invoice service" />
      <Box x={x + 14} y={y + 38} w={inner} title="4. Event arrives" note="possibly more than once" />
      <Arrow d={`M${mid} ${y + 90}V${y + 113}`} />
      <Box x={x + 14} y={y + 114} w={inner} kind="key" title="5. Check the event ID" note="seen before? stop here" />
      <Arrow d={`M${mid} ${y + 166}V${y + 189}`} />
      <Box x={x + 14} y={y + 190} w={inner} title="6. Create the invoice" note="same transaction as 5" />
    </>
  );
}

export function EventFlow() {
  return (
    <figure className="diagram">
      <Drawing id="flow-w" width={688} height={256} label={FLOW_LABEL} className="d-wide">
        <OrderService w={236} />
        <Area x={280} y={0} w={128} h={256} label="Kafka" kind="kafka" />
        <Box x={292} y={102} w={104} kind="kafka" title="orders" note="topic" />
        <Arrow d="M222 216H344V155" />
        <Arrow d="M344 102V64H465" />
        <ConsumerService x={452} y={0} w={236} />
      </Drawing>
      <Drawing id="flow-n" width={350} height={668} label={FLOW_LABEL} className="d-narrow">
        <OrderService w={350} />
        <Area x={0} y={284} w={350} h={96} label="Kafka" kind="kafka" />
        <Box x={95} y={314} w={160} kind="kafka" title="orders" note="topic" />
        <Arrow d="M175 242V313" />
        <ConsumerService x={0} y={412} w={350} />
        <Arrow d="M175 366V449" />
      </Drawing>
      <figcaption>
        The path of one event. The highlighted steps protect it from being lost
        or processed twice.
      </figcaption>
    </figure>
  );
}

const RETRY_LABEL =
  "A listener reads from the orders topic. If it works, it is done. A temporary error sends the event to a retry topic and back to the listener. A permanent error, or running out of tries, sends it to the dead letter topic, where someone is alerted and replays it after a fix.";

export function RetryFlow() {
  return (
    <figure className="diagram">
      <Drawing id="retry-w" width={688} height={224} label={RETRY_LABEL} className="d-wide">
        <Box x={1} y={1} w={150} kind="kafka" title="orders" note="topic" />
        <Arrow d="M151 18H268" />
        <Box x={269} y={1} w={150} title="Listener" note="processes the event" />
        <Arrow d="M419 27H536" />
        <Label x={478} y={18} anchor="middle">
          works
        </Label>
        <Box x={537} y={1} w={150} title="Done" note="offset committed" />

        <Arrow d="M300 53V98H235V169" fail />
        <Label x={307} y={84}>
          temporary
        </Label>
        <Arrow d="M175 170V40H268" />
        <Label x={167} y={116} anchor="end">
          try again
        </Label>
        <Box x={60} y={170} w={200} kind="kafka" title="Retry topics" note="wait 2 s, 6 s, 18 s" />

        <Arrow d="M400 53V169" fail />
        <Label x={408} y={116}>
          permanent
        </Label>
        <Arrow d="M260 196H367" fail />
        <Label x={313} y={187} anchor="middle">
          out of tries
        </Label>
        <Box x={368} y={170} w={150} kind="fail" title="Dead letter topic" note="set aside" />
        <Arrow d="M518 196H546" />
        <Box x={547} y={170} w={140} title="Alert a human" note="fix, then replay" />
      </Drawing>
      <Drawing id="retry-n" width={350} height={376} label={RETRY_LABEL} className="d-narrow">
        <Box x={1} y={1} w={155} kind="kafka" title="orders" note="topic" />
        <Arrow d="M78 53V85" />
        <Box x={1} y={86} w={155} title="Listener" note="processes the event" />
        <Arrow d="M156 112H193" />
        <Label x={174} y={104} anchor="middle">
          ok
        </Label>
        <Box x={194} y={86} w={155} title="Done" note="offset committed" />

        <Arrow d="M20 220V139" />
        <Label x={27} y={200}>
          again
        </Label>
        <Arrow d="M78 138V219" fail />
        <Label x={85} y={200}>
          temporary
        </Label>
        <Arrow d="M136 138V166H271V219" fail />
        <Label x={196} y={158}>
          permanent
        </Label>
        <Box x={1} y={220} w={155} kind="kafka" title="Retry topics" note="wait 2 s, 6 s, 18 s" />
        <Arrow d="M156 246H193" fail />
        <Label x={156} y={291} anchor="end">
          out of tries
        </Label>
        <Box x={194} y={220} w={155} kind="fail" title="Dead letter topic" note="set aside" />
        <Arrow d="M271 272V311" />
        <Box x={194} y={312} w={155} title="Alert a human" note="fix, then replay" />
      </Drawing>
      <figcaption>
        Temporary errors go around again. Everything else is set aside so it
        can’t block other events.
      </figcaption>
    </figure>
  );
}

export function OutboxCompare() {
  return (
    <figure className="diagram">
      <div className="d-compare">
        <div>
          <p>Two separate writes</p>
          <Drawing
            id="dual"
            width={330}
            height={186}
            label="The order service writes to Postgres, which succeeds, and to Kafka, which fails. The order exists but the event is lost."
          >
            <Box x={65} y={1} w={200} title="Order service" note="writes twice" />
            <Arrow d="M125 53V93H76V131" />
            <Label x={68} y={114} anchor="end">
              saved
            </Label>
            <Box x={1} y={132} w={150} title="Postgres" note="order exists" />
            <Arrow d="M205 53V93H254V131" fail />
            <Label x={262} y={114}>
              fails
            </Label>
            <Box x={179} y={132} w={150} kind="fail" title="Kafka" note="event is lost" />
          </Drawing>
        </div>
        <div>
          <p>With an outbox</p>
          <Drawing
            id="outbox"
            width={330}
            height={346}
            label="The order service writes the order and the event to two Postgres tables in one transaction. An outbox job reads the outbox table and sends to Kafka, trying again until it succeeds."
          >
            <Box x={65} y={1} w={200} title="Order service" note="writes once" />
            <Arrow d="M165 53V81" />
            <Area x={0} y={82} w={330} h={106} label="Postgres, one transaction" kind="key" />
            <Box x={14} y={120} w={144} title="orders" note="table" />
            <Box x={172} y={120} w={144} title="outbox_events" note="table" />
            <Arrow d="M244 172V215" />
            <Box x={172} y={216} w={144} title="Outbox job" note="retries until sent" />
            <Arrow d="M244 268V292" />
            <Box x={172} y={293} w={144} kind="kafka" title="Kafka" note="event arrives" />
          </Drawing>
        </div>
      </div>
      <figcaption>
        With one transaction, the order and its event are saved together or not
        at all.
      </figcaption>
    </figure>
  );
}
