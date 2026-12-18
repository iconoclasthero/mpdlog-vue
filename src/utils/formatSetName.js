const setNames = {
  1: "First Set",
  2: "Second Set",
  3: "Third Set",
  4: "Fourth Set",
  5: "Fifth Set",
  6: "Sixth Set",
  7: "Seventh Set",
  8: "Eighth Set",
  9: "Ninth Set",
  10: "Tenth Set",
}

const setNumbers = {
  one: 1,
  two: 2,
  three: 3,
  four: 4,
  five: 5,
  six: 6,
  seven: 7,
  eight: 8,
  nine: 9,
  ten: 10,
}

const romanNumbers = {
  i: 1,
  ii: 2,
  iii: 3,
  iv: 4,
  v: 5,
  vi: 6,
  vii: 7,
  viii: 8,
  ix: 9,
  x: 10,
}

export function formatSetName(value) {
  if (typeof value !== "string") return value

  const match = value.trim().match(/^set\s+(\d+|[a-z]+)$/i)
  if (!match) return value

  const identifier = match[1].toLowerCase()
  const number =
    Number.isInteger(Number(identifier)) && /^\d+$/.test(identifier)
      ? Number(identifier)
      : setNumbers[identifier] ?? romanNumbers[identifier]

  return setNames[number] ?? value
}
