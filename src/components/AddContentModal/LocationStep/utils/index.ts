export const validateLatitude = (valueString: string) => {
  // Trim whitespace to correctly handle empty inputs
  if (valueString.trim() === '') {
    return 'Latitude is required.'
  }

  const value = Number(valueString)

  // If conversion fails (NaN), treat as missing required value
  if (Number.isNaN(value)) {
    return 'Latitude is required.'
  }

  if (value < -90 || value > 90) {
    return 'Latitude must be between -90 and 90.'
  }

  return true
}

export const validateLongitude = (value: number) => {
  // Explicitly check for undefined, null, or NaN
  if (value === undefined || value === null || Number.isNaN(value)) {
    return 'Longitude is required.'
  }

  if (value < -180 || value > 180) {
    return 'Longitude must be between -180 and 180.'
  }

  return true
}
