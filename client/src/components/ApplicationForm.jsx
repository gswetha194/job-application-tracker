import { useState } from "react";

const STATUSES = ["Applied", "Interview", "Offer", "Rejected"];

const LIMITS = { company: 100, role: 100, notes: 1000 };

function toDateInput(value) {
  if (!value) return "";
  // Accept "YYYY-MM-DD" or a full ISO string from the server.
  return String(value).slice(0, 10);
}

function buildInitialValues(initialData) {
  return {
    company: initialData?.company ?? "",
    role: initialData?.role ?? "",
    status: initialData?.status ?? "Applied",
    appliedDate: toDateInput(initialData?.appliedDate),
    jobLink: initialData?.jobLink ?? "",
    notes: initialData?.notes ?? "",
  };
}

function isValidHttpUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

function validate(values) {
  const errors = {};
  const company = values.company.trim();
  const role = values.role.trim();
  const jobLink = values.jobLink.trim();

  if (!company) {
    errors.company = "Company is required";
  } else if (company.length > LIMITS.company) {
    errors.company = `Company must be at most ${LIMITS.company} characters`;
  }

  if (!role) {
    errors.role = "Role is required";
  } else if (role.length > LIMITS.role) {
    errors.role = `Role must be at most ${LIMITS.role} characters`;
  }

  if (jobLink && !isValidHttpUrl(jobLink)) {
    errors.jobLink = "Job link must be a valid http or https URL";
  }

  if (values.notes.trim().length > LIMITS.notes) {
    errors.notes = `Notes must be at most ${LIMITS.notes} characters`;
  }

  return errors;
}

// Turn the server's `errors` (array or object) into a list of messages.
function serverErrorList(errors) {
  if (!errors) return [];
  if (Array.isArray(errors)) {
    return errors.map((e) => (typeof e === "string" ? e : e?.message || e?.msg)).filter(Boolean);
  }
  if (typeof errors === "object") {
    return Object.values(errors)
      .map((e) => (typeof e === "string" ? e : e?.message))
      .filter(Boolean);
  }
  return [];
}

// Pick out server errors keyed by one of our field names.
function serverFieldErrors(errors, fieldNames) {
  if (!errors || Array.isArray(errors) || typeof errors !== "object") return {};
  const result = {};
  for (const name of fieldNames) {
    const e = errors[name];
    const message = typeof e === "string" ? e : e?.message;
    if (message) result[name] = message;
  }
  return result;
}

export default function ApplicationForm({ initialData, onSubmit, onCancel }) {
  const isEdit = Boolean(initialData);
  const [values, setValues] = useState(() => buildInitialValues(initialData));
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState(null);
  const [saving, setSaving] = useState(false);
  const [prevInitialData, setPrevInitialData] = useState(initialData);

  // Reset the form when switching to a different application to edit.
  // (Adjusting state during render avoids an extra effect-driven render.)
  if (initialData !== prevInitialData) {
    setPrevInitialData(initialData);
    setValues(buildInitialValues(initialData));
    setErrors({});
    setServerError(null);
  }

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (saving) return;

    const fieldErrors = validate(values);
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) return;

    const payload = {
      company: values.company.trim(),
      role: values.role.trim(),
      status: values.status,
      appliedDate: values.appliedDate,
      jobLink: values.jobLink.trim(),
      notes: values.notes.trim(),
    };

    setSaving(true);
    setServerError(null);
    try {
      await onSubmit(payload);
    } catch (err) {
      setServerError({
        message: err?.message || "Something went wrong",
        details: serverErrorList(err?.errors),
      });
      setErrors(serverFieldErrors(err?.errors, Object.keys(values)));
    } finally {
      setSaving(false);
    }
  }

  function fieldProps(name) {
    const hasError = Boolean(errors[name]);
    return {
      id: `application-${name}`,
      name,
      value: values[name],
      onChange: handleChange,
      disabled: saving,
      "aria-invalid": hasError || undefined,
      "aria-describedby": hasError ? `application-${name}-error` : undefined,
    };
  }

  function fieldError(name) {
    if (!errors[name]) return null;
    return (
      <p id={`application-${name}-error`} className="field-error">
        {errors[name]}
      </p>
    );
  }

  return (
    <form className="application-form" onSubmit={handleSubmit} noValidate>
      <h2>{isEdit ? "Edit application" : "Add application"}</h2>

      {serverError && (
        <div className="form-error" role="alert">
          <p>{serverError.message}</p>
          {serverError.details.length > 0 && (
            <ul>
              {serverError.details.map((detail, i) => (
                <li key={i}>{detail}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      <div className="form-field">
        <label htmlFor="application-company">Company *</label>
        <input type="text" {...fieldProps("company")} />
        {fieldError("company")}
      </div>

      <div className="form-field">
        <label htmlFor="application-role">Role *</label>
        <input type="text" {...fieldProps("role")} />
        {fieldError("role")}
      </div>

      <div className="form-field">
        <label htmlFor="application-status">Status</label>
        <select {...fieldProps("status")}>
          {STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
        {fieldError("status")}
      </div>

      <div className="form-field">
        <label htmlFor="application-appliedDate">Applied date</label>
        <input type="date" {...fieldProps("appliedDate")} />
        {fieldError("appliedDate")}
      </div>

      <div className="form-field">
        <label htmlFor="application-jobLink">Job link</label>
        <input type="url" placeholder="https://" {...fieldProps("jobLink")} />
        {fieldError("jobLink")}
      </div>

      <div className="form-field">
        <label htmlFor="application-notes">Notes</label>
        <textarea rows={4} {...fieldProps("notes")} />
        <small>
          {values.notes.length}/{LIMITS.notes}
        </small>
        {fieldError("notes")}
      </div>

      <div className="form-actions">
        <button type="submit" disabled={saving}>
          {saving ? "Saving…" : isEdit ? "Save changes" : "Add application"}
        </button>
        <button type="button" onClick={onCancel} disabled={saving}>
          Cancel
        </button>
      </div>
    </form>
  );
}
