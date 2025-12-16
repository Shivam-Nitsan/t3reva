const CounterBlock = ({ value, suffix }) => {
  if (value === undefined || value === null) return null
  return (
    <div className="block block-counter">
      <strong>
        {value}
        {suffix}
      </strong>
    </div>
  )
}

export default CounterBlock

