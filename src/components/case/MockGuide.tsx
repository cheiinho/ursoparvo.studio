import Icon from "./Icon";
import "./mock-guide.css";

/**
 * How to operate the screen below, written next to it and always visible:
 * nothing depends on hover. Each step names a real control and what it does.
 */
export default function MockGuide({
  title,
  steps,
  icon = true,
}: {
  title: string;
  steps: readonly string[];
  icon?: boolean;
}) {
  return (
    <div className="mock-guide" role="note" aria-label={title}>
      <p className="mock-guide__title">
        {icon ? <Icon name="touch" inline /> : null}
        {title}
      </p>
      <ol className="mock-guide__steps">
        {steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
    </div>
  );
}
