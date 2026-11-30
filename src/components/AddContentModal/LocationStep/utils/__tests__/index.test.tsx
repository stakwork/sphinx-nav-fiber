import { validateLatitude, validateLongitude } from '../index'

describe('LocationStep utils validation', () => {
  describe('validateLatitude', () => {
    it('returns required error for empty string', () => {
      expect(validateLatitude('')).toBe('Latitude is required.')
    })

    it('returns required error for whitespace only', () => {
      expect(validateLatitude('   ')).toBe('Latitude is required.')
    })

    it('returns required error for non‑numeric input', () => {
      expect(validateLatitude('abc')).toBe('Latitude is required.')
    })

    it('returns range error for values below -90', () => {
      expect(validateLatitude('-91')).toBe('Latitude must be between -90 and 90.')
    })

    it('returns range error for values above 90', () => {
      expect(validateLatitude('91')).toBe('Latitude must be between -90 and 90.')
    })

    it('returns true for valid latitude values', () => {
      expect(validateLatitude('0')).toBe(true)
      expect(validateLatitude('45')).toBe(true)
      expect(validateLatitude('-45')).toBe(true)
    })
  })

  describe('validateLongitude', () => {
    it('returns required error for undefined', () => {
      // @ts-ignore – testing runtime behavior with undefined
      expect(validateLongitude(undefined)).toBe('Longitude is required.')
    })

    it('returns required error for null', () => {
      // @ts-ignore – testing runtime behavior with null
      expect(validateLongitude(null)).toBe('Longitude is required.')
    })

    it('returns required error for NaN', () => {
      expect(validateLongitude(NaN)).toBe('Longitude is required.')
    })

    it('returns range error for values below -180', () => {
      expect(validateLongitude(-181)).toBe('Longitude must be between -180 and 180.')
    })

    it('returns range error for values above 180', () => {
      expect(validateLongitude(181)).toBe('Longitude must be between -180 and 180.')
    })

    it('returns true for valid longitude values', () => {
      expect(validateLongitude(0)).toBe(true)
      expect(validateLongitude(90)).toBe(true)
      expect(validateLongitude(-90)).toBe(true)
    })
  })
})