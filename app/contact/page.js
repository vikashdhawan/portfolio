export default function Contact() {
  return (
    <main>
      <section className="contactSection">
        <h1>Contact Me</h1>

        <div className="form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message"></textarea>
          <button>Send Message</button>
        </div>
      </section>
    </main>
  );
}