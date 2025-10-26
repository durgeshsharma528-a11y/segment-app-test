import React, { useState } from "react";
import "./index.css";

const SCHEMAS = [
  { label: "First Name", value: "first_name" },
  { label: "Last Name", value: "last_name" },
  { label: "Gender", value: "gender" },
  { label: "Age", value: "age" },
  { label: "Account Name", value: "account_name" },
  { label: "City", value: "city" },
  { label: "State", value: "state" },
];

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [segmentName, setSegmentName] = useState("");
  const [addSelectValue, setAddSelectValue] = useState("");
  const [selectedSchemas, setSelectedSchemas] = useState([]);

  const usedValues = selectedSchemas.map((s) => s.value);

  function handleAddSchema() {
    if (!addSelectValue) return;
    const schemaObj = SCHEMAS.find((s) => s.value === addSelectValue);
    if (!schemaObj) return;
    setSelectedSchemas((prev) => [...prev, { id: Date.now(), ...schemaObj }]);
    setAddSelectValue("");
  }

  function handleChangeRow(id, newValue) {
    setSelectedSchemas((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const found = SCHEMAS.find((s) => s.value === newValue);
        return found ? { ...r, value: found.value, label: found.label } : r;
      })
    );
  }

  function handleRemoveRow(id) {
    setSelectedSchemas((prev) => prev.filter((r) => r.id !== id));
  }

  function rowOptions(currentId) {
    const otherUsed = selectedSchemas
      .filter((r) => r.id !== currentId)
      .map((r) => r.value);
    return SCHEMAS.filter((s) => !otherUsed.includes(s.value));
  }

  return (
    <div className="page">
      <header className="topbar">
        <h1>View Audience</h1>
      </header>

      <main className="content">
        <button
          className="btn-outline btn-primary"
          onClick={() => setIsOpen(true)}
        >
          Save segment
        </button>
      </main>

      {isOpen && (
        <div className="modal-overlay" onClick={() => setIsOpen(false)}>
          <div className="drawer" onClick={(e) => e.stopPropagation()}>
            <div className="drawer-header">
              <button className="back" onClick={() => setIsOpen(false)}>
                ‹
              </button>
              <h2>Saving Segment</h2>
            </div>

            <div className="drawer-body">
              <label className="field-label">
                Enter the Name of the Segment
              </label>
              <input
                type="text"
                placeholder="Name of the segment"
                value={segmentName}
                onChange={(e) => setSegmentName(e.target.value)}
                className="text-input"
              />

              <p className="help">
                To save your segment, you need to add the schemas to build the
                query
              </p>

              <div className="add-row">
                <select
                  value={addSelectValue}
                  onChange={(e) => setAddSelectValue(e.target.value)}
                >
                  <option value="">Add schema to segment</option>
                  {SCHEMAS.filter((s) => !usedValues.includes(s.value)).map(
                    (o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    )
                  )}
                </select>
                <button className="btn-add btn-primary" onClick={handleAddSchema}>
                  Add
                </button>
              </div>

              <a
                className="add-new-schema"
                onClick={(e) => {
                  e.preventDefault();
                  if (
                    SCHEMAS.filter((s) => !usedValues.includes(s.value)).length >
                    0
                  ) {
                    // ready to add more
                  } else {
                    alert("No more schemas available to add.");
                  }
                }}
                href="#"
              >
                + Add new schema
              </a>

              <div className="blue-box">
                {selectedSchemas.length === 0 && (
                  <p className="muted">No schema added yet</p>
                )}
                {selectedSchemas.map((row) => (
                  <div className="schema-row" key={row.id}>
                    <div className="dot user" title="User Trait"></div>
                    <select
                      value={row.value}
                      onChange={(e) =>
                        handleChangeRow(row.id, e.target.value)
                      }
                    >
                      {rowOptions(row.id).map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                      {!rowOptions(row.id).some(
                        (o) => o.value === row.value
                      ) && (
                        <option value={row.value}>{row.label}</option>
                      )}
                    </select>

                    <button
                      className="row-remove"
                      onClick={() => handleRemoveRow(row.id)}
                    >
                      −
                    </button>
                  </div>
                ))}
              </div>
            </div>

            <div className="drawer-footer">
              <button
                className="btn-primary"
                onClick={() => {
                  // Only close the modal now
                  alert("Segment saved locally (no server call).");
                  setIsOpen(false);
                }}
              >
                Save the Segment
              </button>
              <button className="btn-cancel" onClick={() => setIsOpen(false)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
