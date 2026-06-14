import { useFormState } from "react-dom";

export function Submit() {
  const { pending } = useFormState();
  return (
    <p className="actions">
      <button type="submit">{pending ? "Submitting..." : "Submit"}</button>
    </p>
  );
}
