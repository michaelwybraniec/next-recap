/**
 * Unit tests for country rules functionality
 */

import { describe, it, expect } from 'vitest';
import { getCountryRule, EU_COUNTRIES } from '@/lib/surcharge/country-rules';

describe('getCountryRule', () => {
  describe('EU countries', () => {
    it('should return allowSurcharge: false for all EU countries', () => {
      for (const country of EU_COUNTRIES) {
        const rule = getCountryRule(country);
        expect(rule.allowSurcharge).toBe(false);
        expect(rule.legalNote).toBe('Surcharge banned under EU PSD2 for consumer cards');
      }
    });

    it('should return allowSurcharge: false for France (FR)', () => {
      const rule = getCountryRule('FR');
      expect(rule.allowSurcharge).toBe(false);
      expect(rule.legalNote).toContain('EU PSD2');
    });

    it('should return allowSurcharge: false for Germany (DE)', () => {
      const rule = getCountryRule('DE');
      expect(rule.allowSurcharge).toBe(false);
    });

    it('should return allowSurcharge: false for Spain (ES)', () => {
      const rule = getCountryRule('ES');
      expect(rule.allowSurcharge).toBe(false);
    });
  });

  describe('Non-EU countries', () => {
    it('should return allowSurcharge: true for US', () => {
      const rule = getCountryRule('US');
      expect(rule.allowSurcharge).toBe(true);
      expect(rule.legalNote).toBe('Surcharge allowed – show transparently');
    });

    it('should return allowSurcharge: true for Australia (AU)', () => {
      const rule = getCountryRule('AU');
      expect(rule.allowSurcharge).toBe(true);
    });

    it('should return allowSurcharge: true for Canada (CA)', () => {
      const rule = getCountryRule('CA');
      expect(rule.allowSurcharge).toBe(true);
    });

    it('should return allowSurcharge: true for UK (GB)', () => {
      const rule = getCountryRule('GB');
      expect(rule.allowSurcharge).toBe(true);
    });
  });

  describe('Invalid country codes', () => {
    it('should handle invalid country codes gracefully', () => {
      const rule = getCountryRule('XX');
      // Invalid codes default to allowing surcharge (safer default)
      expect(rule.allowSurcharge).toBe(true);
      expect(rule.legalNote).toBe('Surcharge allowed – show transparently');
    });

    it('should handle empty string gracefully', () => {
      const rule = getCountryRule('');
      expect(rule.allowSurcharge).toBe(true);
    });

    it('should handle lowercase country codes', () => {
      // Should still work if lowercase is passed
      const rule = getCountryRule('us');
      expect(rule.allowSurcharge).toBe(true);
    });
  });
});

