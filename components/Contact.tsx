const hours = [
  { days: "Monday to Friday", time: "12:00 to 22:00" },
  { days: "Saturday and Sunday", time: "10:00 to 23:00" },
];

export default function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <h2 id="contact-heading" className="section-title">
        Find Us
      </h2>
      <p className="section-note">
        Sample details for a training project. Address and hours to be
        confirmed.
      </p>
      <p>Spice Route Kitchen, Wuse 2, Abuja</p>
      <ul className="hours-list">
        {hours.map((row) => (
          <li key={row.days}>
            <span>{row.days}</span>
            <span>{row.time}</span>
          </li>
        ))}
      </ul>
      <a
        href="https://www.google.com/maps/search/?api=1&query=Wuse+2+Abuja"
        target="_blank"
        rel="noopener"
        className="hero-btn"
      >
        Open in Maps
      </a>
    </section>
  );
}