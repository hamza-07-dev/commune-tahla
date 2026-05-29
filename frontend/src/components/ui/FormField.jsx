/*
|--------------------------------------------------------------------------
| FormField
|--------------------------------------------------------------------------
| Wraps label + input/textarea/select + error message.
| Eliminates the repeated form-group pattern across all forms.
|
| Usage:
|   <FormField label="Title" error={errors.title} required>
|     <input name="title" className="form-control" ... />
|   </FormField>
*/

export default function FormField({ label, error, hint, required, children }) {
  return (
    <div className="form-group">
      {label && (
        <label className="form-label">
          {label}
          {required && <span className="required" aria-hidden>*</span>}
        </label>
      )}
      {children}
      {error && (
        <span className="form-error" role="alert">
          {Array.isArray(error) ? error[0] : error}
        </span>
      )}
      {hint && !error && (
        <span className="form-hint">{hint}</span>
      )}
    </div>
  );
}