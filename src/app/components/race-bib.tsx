/** The current running goal, as a race bib. Keep in step with the About page. */
export function RaceBib() {
  return (
    <div className="bib">
      <span className="pin" />
      <span className="pin" />
      <span className="pin" />
      <span className="pin" />
      <p className="bib-top">Currently training for</p>
      <p className="bib-number">SUB 35</p>
      <p className="bib-foot">
        <b>10 km</b>
        <b>Isak Farah</b>
      </p>
    </div>
  );
}
