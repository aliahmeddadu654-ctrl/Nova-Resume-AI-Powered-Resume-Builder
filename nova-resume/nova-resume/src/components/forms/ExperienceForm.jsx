import React, { useState, useEffect } from "react";
import Field from "../ui/Field";
import Button from "../ui/Button";
import { validateExperience } from "../../utils/validators/experience";
import { suggest } from "../../services/aiService";

const EMPTY = { title: "", organisation: "", from: "", to: "", details: "" };

export default function ExperienceForm({ data, onChange }) {
  const [items, setItems] = useState(data.experience || [EMPTY]);
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    onChange("experience", items);
    setErrors(validateExperience(items));
  }, [items]);

  const edit = (i, key, value) =>
    setItems((list) => list.map((it, n) => (n === i ? { ...it, [key]: value } : it)));
  const remove = (i) => setItems((list) => list.filter((_, n) => n !== i));

  async function improve(i) {
    setBusy(true);
    const text = await suggest("experience", items[i].details);
    edit(i, "details", text);
    setBusy(false);
  }

  return (
    <section className="form form-experience">
      <h2>Experience</h2>
      {items.map((item, i) => (
        <div className="card" key={i}>
          <Field label="Title" value={item.title} error={errors[i]} onChange={(v) => edit(i, "title", v)} />
          <Field label="Organisation" value={item.organisation} onChange={(v) => edit(i, "organisation", v)} />
          <Field label="From" type="month" value={item.from} onChange={(v) => edit(i, "from", v)} />
          <Field label="To" type="month" value={item.to} onChange={(v) => edit(i, "to", v)} />
          <Field label="Details" multiline value={item.details} onChange={(v) => edit(i, "details", v)} />
          <Button disabled={busy} onClick={() => improve(i)}>Improve with AI</Button>
          <Button variant="ghost" onClick={() => remove(i)}>Remove</Button>
        </div>
      ))}
      <Button onClick={() => setItems([...items, EMPTY])}>Add experience</Button>
    </section>
  );
}
