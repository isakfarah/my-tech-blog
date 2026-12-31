const lanes = [
  {
    name: "Order service",
    steps: [
      { title: "Order placed", note: "customer request" },
      {
        title: "Save order and event",
        note: "one transaction",
        key: "Never lost",
      },
      { title: "Outbox relay", note: "sends pending events" },
    ],
  },
  {
    name: "Kafka",
    steps: [{ title: "orders topic", note: "keyed by order ID" }],
  },
  {
    name: "Consumer service",
    steps: [
      { title: "Listener", note: "receives the event" },
      {
        title: "Check event ID",
        note: "processed_events",
        key: "Duplicates harmless",
      },
      { title: "Business logic", note: "same transaction" },
    ],
  },
  {
    name: "If processing fails",
    steps: [
      { title: "Retry topics", note: "with a delay" },
      { title: "Dead letter topic", note: "retries exhausted" },
      { title: "Alert and replay", note: "after a fix" },
    ],
  },
];

/** Diagram for the Kafka post: one event's path between two services. */
export function EventFlow() {
  return (
    <figure className="flow">
      {lanes.map(({ name, steps }) => (
        <div key={name} className="flow-lane">
          <p className="flow-name">{name}</p>
          <ol>
            {steps.map((step) => (
              <li key={step.title} data-key={"key" in step || undefined}>
                {"key" in step && <span className="flow-key">{step.key}</span>}
                <b>{step.title}</b>
                <span className="flow-note">{step.note}</span>
              </li>
            ))}
          </ol>
        </div>
      ))}
      <figcaption>The path of one event, including the failure path</figcaption>
    </figure>
  );
}
