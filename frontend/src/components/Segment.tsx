type SegmentProps = {
  label: string
  options: readonly string[]
  pressed: (name: string) => boolean
  onSelect: (name: string) => void
  className?: string
}

export function Segment({ label, options, pressed, onSelect, className = "segment" }: SegmentProps) {
  return (
    <div className={className} role="group" aria-label={label}>
      {options.map(name => (
        <button key={name} type="button" aria-pressed={pressed(name)} onClick={() => onSelect(name)}>
          {name}
        </button>
      ))}
    </div>
  )
}
