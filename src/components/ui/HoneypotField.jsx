/**
 * A field people never see or reach; bots fill it in and the server then refuses the form
 * (server/spam.js). The name is deliberately neutral so browser autofill leaves it alone.
 */
export default function HoneypotField() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
      <label>
        Leave this empty
        <input name="extraNote" type="text" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  );
}
