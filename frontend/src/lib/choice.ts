import { useState } from "react"

export function useChoice(initial: string) {
  const [value, setValue] = useState(initial)
  return {
    value,
    select: setValue,
    pressed: (name: string) => name === value,
  }
}
