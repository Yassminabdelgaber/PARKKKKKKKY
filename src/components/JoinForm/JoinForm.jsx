import { useEffect, useRef, useState } from "react";
import { useLang } from "../../i18n/LangContext.jsx";
import Reveal from "../Reveal/Reveal.jsx";
import "./JoinForm.css";

const initial = { name: "", phone: "", email: "", garageName: "", address: "", spots: "", type: "" };

function Field({ id, label, full, children }) {
  return (
    <div className={`field ${full ? "field--full" : ""}`}>
      <label htmlFor={id}>{label}</label>
      {children}
    </div>
  );
}

export default function JoinForm() {
  const { t } = useLang();
  const j = t.join;
  const [form, setForm] = useState(initial);
  const [status, setStatus] = useState("idle"); // idle | sending | sent
  const timers = useRef([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    setStatus("sending");
    // TODO: اربطي هنا الـ API الحقيقي
    timers.current.push(
      setTimeout(() => {
        setStatus("sent");
        setForm(initial);
        timers.current.push(setTimeout(() => setStatus("idle"), 3500));
      }, 900)
    );
  };

  return (
    <section className="join" id="join">
      <div className="container join__inner">
        <Reveal variant="right" className="join__text">
          <h2>{j.title}</h2>
          <p>{j.text}</p>
        </Reveal>

        <Reveal variant="left" className="join__cardWrap">
          <form className="join__card" onSubmit={onSubmit}>
            <h3>{j.formTitle}</h3>
            <p className="join__lead">{j.lead}</p>

            <div className="join__grid">
              <Field id="name" label={j.name.l}>
                <input id="name" name="name" value={form.name} onChange={onChange} placeholder={j.name.p} required />
              </Field>
              <Field id="phone" label={j.phone.l}>
                <input id="phone" name="phone" type="tel" dir="ltr" value={form.phone} onChange={onChange} placeholder={j.phone.p} required />
              </Field>

              <Field id="email" label={j.email.l}>
                <input id="email" name="email" type="email" dir="ltr" value={form.email} onChange={onChange} placeholder={j.email.p} required />
              </Field>
              <Field id="garageName" label={j.garage.l}>
                <input id="garageName" name="garageName" value={form.garageName} onChange={onChange} placeholder={j.garage.p} required />
              </Field>

              <Field id="address" label={j.address.l} full>
                <input id="address" name="address" value={form.address} onChange={onChange} placeholder={j.address.p} required />
              </Field>

              <Field id="spots" label={j.spots.l}>
                <input id="spots" name="spots" type="number" min="1" value={form.spots} onChange={onChange} placeholder={j.spots.p} required />
              </Field>
              <Field id="type" label={j.type.l}>
                <select id="type" name="type" value={form.type} onChange={onChange} required>
                  <option value="" disabled>{j.type.p}</option>
                  <option value="covered">{j.covered}</option>
                  <option value="open">{j.open}</option>
                </select>
              </Field>
            </div>

            <button
              className={`btn btn--pink btn--block join__submit ${status === "sent" ? "is-sent" : ""}`}
              disabled={status === "sending"}
            >
              {status === "idle" && j.submit}
              {status === "sending" && <span className="spinner" aria-label={j.sending} />}
              {status === "sent" && j.sent}
            </button>

            <small className="join__note">{j.note}</small>
          </form>
        </Reveal>
      </div>
    </section>
  );
}
