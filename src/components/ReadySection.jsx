import './ReadySection.css';

export default function ReadySection() {
  return (
    <section className="ready">
      <div className="ready-left">
        <h2 className="ready-title">Ready for a New Set?</h2>
      </div>
      <div className="ready-right">
        <p className="ready-desc">
          Browse our latest collection and book your<br />
          appointment to transform your nails from plain to fantastic!
        </p>
        <button className="ready-btn">View Recent Works</button>
      </div>
    </section>
  );
}
