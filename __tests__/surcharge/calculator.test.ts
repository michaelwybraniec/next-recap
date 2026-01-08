/**
 * Unit tests for surcharge calculator
 */

import { describe, it, expect } from 'vitest';
import { calculateSurcharge } from '@/lib/surcharge/calculator';

describe('calculateSurcharge', () => {
  describe('Credit Card', () => {
    it('should return 0 surcharge for credit card in EU countries', () => {
      const result = calculateSurcharge(100, 'credit_card', 'FR');
      expect(result.amount).toBe(0);
      expect(result.applied).toBe(false);
      expect(result.label).toBe('No surcharge (legal restriction)');
      expect(result.legalNote).toContain('EU PSD2');
    });

    it('should calculate 2.5% surcharge for credit card in non-EU countries', () => {
      const result = calculateSurcharge(100, 'credit_card', 'US');
      expect(result.amount).toBe(2.5);
      expect(result.applied).toBe(true);
      expect(result.label).toBe('Credit Card Fee (2.5%)');
    });

    it('should round credit card surcharge to 2 decimal places', () => {
      const result = calculateSurcharge(33.33, 'credit_card', 'US');
      expect(result.amount).toBe(0.83); // 33.33 * 0.025 = 0.8325, rounded to 0.83
    });
  });

  describe('Debit Card', () => {
    it('should return 0 surcharge for debit card in EU countries', () => {
      const result = calculateSurcharge(100, 'debit_card', 'DE');
      expect(result.amount).toBe(0);
      expect(result.applied).toBe(false);
      expect(result.label).toBe('No surcharge (legal restriction)');
    });

    it('should calculate 1% surcharge for debit card in non-EU countries', () => {
      const result = calculateSurcharge(100, 'debit_card', 'US');
      expect(result.amount).toBe(1.0);
      expect(result.applied).toBe(true);
      expect(result.label).toBe('Debit Card Fee (1%)');
    });

    it('should round debit card surcharge to 2 decimal places', () => {
      const result = calculateSurcharge(33.33, 'debit_card', 'US');
      expect(result.amount).toBe(0.33); // 33.33 * 0.01 = 0.3333, rounded to 0.33
    });
  });

  describe('PayPal', () => {
    it('should calculate €0.35 flat fee for PayPal in EU countries', () => {
      const result = calculateSurcharge(100, 'paypal', 'FR');
      expect(result.amount).toBe(0.35);
      expect(result.applied).toBe(true);
      expect(result.label).toBe('PayPal Processing Fee (€0.35)');
    });

    it('should calculate €0.35 flat fee for PayPal in non-EU countries', () => {
      const result = calculateSurcharge(100, 'paypal', 'US');
      expect(result.amount).toBe(0.35);
      expect(result.applied).toBe(true);
    });

    it('should apply same fee regardless of amount', () => {
      const result1 = calculateSurcharge(10, 'paypal', 'US');
      const result2 = calculateSurcharge(1000, 'paypal', 'US');
      expect(result1.amount).toBe(0.35);
      expect(result2.amount).toBe(0.35);
    });
  });

  describe('Cash', () => {
    it('should return 0 surcharge for cash amounts ≤ €1000', () => {
      const result = calculateSurcharge(500, 'cash', 'US');
      expect(result.amount).toBe(0);
      expect(result.applied).toBe(false);
      expect(result.label).toBe('No Surcharge (Cash)');
    });

    it('should return 0 surcharge for cash exactly €1000', () => {
      const result = calculateSurcharge(1000, 'cash', 'US');
      expect(result.amount).toBe(0);
      expect(result.applied).toBe(false);
    });

    it('should calculate €5 surcharge for cash amounts > €1000', () => {
      const result = calculateSurcharge(1500, 'cash', 'US');
      expect(result.amount).toBe(5);
      expect(result.applied).toBe(true);
      expect(result.label).toBe('Large Cash Fee (€5)');
    });

    it('should apply cash surcharge for amounts just over threshold', () => {
      const result = calculateSurcharge(1000.01, 'cash', 'US');
      expect(result.amount).toBe(5);
      expect(result.applied).toBe(true);
    });
  });

  describe('Transfer', () => {
    it('should return 0 surcharge for transfer in any country', () => {
      const result = calculateSurcharge(100, 'transfer', 'FR');
      expect(result.amount).toBe(0);
      expect(result.applied).toBe(false);
      expect(result.label).toBe('No Surcharge (SEPA Transfer)');
    });

    it('should return 0 surcharge for transfer in non-EU countries', () => {
      const result = calculateSurcharge(1000, 'transfer', 'US');
      expect(result.amount).toBe(0);
      expect(result.applied).toBe(false);
    });
  });

  describe('Edge cases', () => {
    it('should handle €0 amount', () => {
      const result = calculateSurcharge(0, 'credit_card', 'US');
      expect(result.amount).toBe(0);
    });

    it('should handle very large amounts', () => {
      const result = calculateSurcharge(1000000, 'credit_card', 'US');
      expect(result.amount).toBe(25000); // 1,000,000 * 0.025 = 25,000
    });

    it('should round all amounts to 2 decimal places', () => {
      const result = calculateSurcharge(33.333, 'credit_card', 'US');
      expect(result.amount).toBe(0.83); // Rounded to 2 decimals
    });

    it('should include legal note in all results', () => {
      const result = calculateSurcharge(100, 'credit_card', 'US');
      expect(result.legalNote).toBeDefined();
      expect(typeof result.legalNote).toBe('string');
    });
  });

  describe('EU restrictions enforcement', () => {
    it('should enforce EU ban for credit card in all EU countries', () => {
      const euCountries = ['FR', 'DE', 'ES', 'IT', 'NL', 'BE', 'FI', 'PT'];
      for (const country of euCountries) {
        const result = calculateSurcharge(100, 'credit_card', country);
        expect(result.amount).toBe(0);
        expect(result.applied).toBe(false);
      }
    });

    it('should enforce EU ban for debit card in all EU countries', () => {
      const euCountries = ['FR', 'DE', 'ES', 'IT', 'NL', 'BE', 'FI', 'PT'];
      for (const country of euCountries) {
        const result = calculateSurcharge(100, 'debit_card', country);
        expect(result.amount).toBe(0);
        expect(result.applied).toBe(false);
      }
    });

    it('should allow PayPal in EU countries', () => {
      const result = calculateSurcharge(100, 'paypal', 'FR');
      expect(result.amount).toBe(0.35);
      expect(result.applied).toBe(true);
    });
  });
});

