const ProcessStepsBlock = ({ steps = [] }) => {
  if (!steps.length) return null
  return (
    <ol className="block block-process">
      {steps.map((step, idx) => (
        <li key={idx}>
          {step.processNumber && <span>{step.processNumber}. </span>}
          <span dangerouslySetInnerHTML={{ __html: step.processText || '' }} />
        </li>
      ))}
    </ol>
  )
}

export default ProcessStepsBlock

