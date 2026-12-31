import { formatDate } from "../../../lib/mdx";
import { getTraining } from "../../../lib/training";

const month = (date: string) => formatDate(date, "short").split(" ")[0];

export function TrainingLog() {
  const { best, gap, race, weeks } = getTraining();
  const latest = weeks.at(-1);
  if (!latest) return null;

  const max = Math.max(...weeks.map((w) => w.km));

  return (
    <section id="road-to-113" className="training">
      <div className="training-text">
        <h2>Road to 1:13</h2>
        <p>
          My best half marathon is <b>{best}</b>, so there are <b>{gap}</b>{" "}
          minutes left to find.
          {race && (
            <>
              {" "}
              I’m racing the {race.name} on {formatDate(race.date)}.
            </>
          )}
        </p>
        <p>
          Last full week: <b>{Math.round(latest.km)} km</b>, with a longest run
          of <b>{Math.round(latest.longest)} km</b>.
        </p>
      </div>

      <figure className="weeks">
        <figcaption>Kilometres per week</figcaption>
        <ol>
          {weeks.map(({ week, km, longest }, i) => {
            const labelled = i === 0 || i === weeks.length - 1;
            const newMonth = i === 0 || month(week) !== month(weeks[i - 1].week);
            return (
              <li key={week}>
                <span className="sr-only">
                  Week of {formatDate(week)}: {km} km, longest run {longest} km
                </span>
                <span className="weeks-plot" aria-hidden>
                  <span
                    className="weeks-bar"
                    style={{ height: `${(km / max) * 100}%` }}
                  >
                    {labelled && (
                      <span className="weeks-value">{Math.round(km)}</span>
                    )}
                  </span>
                </span>
                <span className="weeks-month" aria-hidden>
                  {newMonth && month(week)}
                </span>
                <span className="weeks-tip" aria-hidden>
                  <b>{km} km</b>
                  <br />
                  Week of {formatDate(week, "short")}
                  <br />
                  Longest run {longest} km
                </span>
              </li>
            );
          })}
        </ol>
      </figure>
    </section>
  );
}
