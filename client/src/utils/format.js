export function formatSensorValue(value, unit) {
  if (value === null || value === undefined || value === '') return '--'
  return `${value}${unit}`
}
