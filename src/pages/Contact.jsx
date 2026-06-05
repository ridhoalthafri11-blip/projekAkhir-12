import { useState, useEffect } from "react";
import { getGuestbookMessages, saveGuestbookMessage } from "../data/guestbook";
import ProfilePhoto from "../components/ProfilePhoto";
import "../styles/contact.css";

const getInitialForm = () => {
  const saved = localStorage.getItem("contact_draft");
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch {
      // ignore
    }
  }
  return { name: "", email: "", message: "" };
};

const Contact = () => {
  const [form, setForm] = useState(getInitialForm);
  const [guestbook, setGuestbook] = useState(getGuestbookMessages);

  useEffect(() => {
    localStorage.setItem("contact_draft", JSON.stringify(form));
  }, [form]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newMessage = saveGuestbookMessage({
      name: form.name,
      message: form.message
    });
    setGuestbook([...guestbook, newMessage]);
    setForm({ name: "", email: "", message: "" });
    localStorage.removeItem("contact_draft");
  };

  const handleReset = () => {
    setForm({ name: "", email: "", message: "" });
    localStorage.removeItem("contact_draft");
  };

  return (
    <div className="contact-page">
      <section className="contact-section">
        <div className="container">
          <div className="contact-profile">
            <ProfilePhoto size={220} />
            <h2>Ridho Althafri</h2>
            <p className="contact-availability">Available for Collaboration</p>
            <p className="contact-invite">Feel free to contact me.</p>
            <div className="contact-details">
              <div className="contact-detail-item">
                <span className="contact-detail-icon">📧</span>
                <div>
                  <p className="contact-detail-label">Email</p>
                  <a href="mailto:ridhoalthafri11@gmail.com">ridhoalthafri11@gmail.com</a>
                </div>
              </div>
              <div className="contact-detail-item">
                <span className="contact-detail-icon">📱</span>
                <div>
                  <p className="contact-detail-label">Phone</p>
                  <a href="tel:+6285364160008">085364160008</a>
                </div>
              </div>
              <div className="contact-detail-item">
                <span className="contact-detail-icon">📸</span>
                <div>
                  <p className="contact-detail-label">Instagram</p>
                  <a href="https://www.instagram.com/ridhhoo29/" target="_blank" rel="noopener noreferrer">@ridhhoo29</a>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-lower">
            <div className="contact-form-wrapper">
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Nama</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Masukkan nama Anda"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="email">Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Masukkan email Anda"
                    required
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="message">Pesan</label>
                  <textarea
                    id="message"
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tulis pesan Anda"
                    rows="5"
                    required
                  ></textarea>
                </div>
                <div className="form-actions">
                  <button type="submit" className="btn btn-primary">
                    Kirim Pesan
                  </button>
                  <button type="button" className="btn btn-secondary" onClick={handleReset}>
                    Reset
                  </button>
                </div>
              </form>
            </div>

            <div className="guestbook-wrapper">
              <h2 className="guestbook-title">Guestbook</h2>
              {guestbook.length === 0 ? (
                <p className="guestbook-empty">Belum ada pesan. Jadilah yang pertama!</p>
              ) : (
                <div className="guestbook-list">
                  {guestbook.map((entry) => (
                    <div key={entry.id} className="guestbook-item">
                      <div className="guestbook-item-header">
                        <strong>{entry.name}</strong>
                        <span className="guestbook-date">{entry.date}</span>
                      </div>
                      <p className="guestbook-message">{entry.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
