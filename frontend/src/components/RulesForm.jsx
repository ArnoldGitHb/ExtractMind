import { useState } from "react";

export default function RulesForm({ setRules }) {
  const [fields, setFields] = useState([
    { key: "", label: "", position: "below" }
  ]);

  const addField = () => {
    setFields([...fields, { key: "", label: "", position: "below" }]);
  };

  const update = (index, field, value) => {
    const updated = [...fields];
    updated[index][field] = value;
    setFields(updated);
  };

  const saveRules = () => {
    const obj = {};

    fields.forEach(f => {
      if (f.key && f.label) {
        obj[f.key] = {
          label: f.label,
          position: f.position
        };
      }
    });

    setRules(obj);
    alert("✅ Rules saved");
  };

  return (
    <div>
      <h2>⚙️ Extraction Rules</h2>

      {fields.map((f, i) => (
        <div key={i}>
          <input
            placeholder="Key (invoice_number)"
            onChange={(e) => update(i, "key", e.target.value)}
          />

          <input
            placeholder="Label (Invoice Number)"
            onChange={(e) => update(i, "label", e.target.value)}
          />

          <select
            onChange={(e) => update(i, "position", e.target.value)}
          >
            <option value="below">Below</option>
            <option value="above">Above</option>
            <option value="same">Same Line</option>
          </select>
        </div>
      ))}

      <button onClick={addField}>+ Add Field</button>
      <button onClick={saveRules}>Save Rules</button>
    </div>
  );
}