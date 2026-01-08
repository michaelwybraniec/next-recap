# 💳 Payment Surcharge Guide (EUR Edition)

A guide on implementing surcharges in your payment system across Europe and other countries.

---

## ✅ Normal List – How to Develop Surcharges in EUR

1. **Define why you want a surcharge**  
   → Cover card fees? Speed? Risk? Admin costs?

2. **Know your customer’s country**  
   → EU laws are strict; others allow more freedom.

3. **Classify surcharge types:**
   - % fee (e.g. 2.5% for credit cards)
   - Flat fee (e.g. €0.35 PayPal)
   - Conditional (e.g. €5 cash handling over €1000)

4. **Create business rules:**
   - Based on country
   - Based on payment method
   - Based on amount threshold

5. **Implement JS logic to calculate**
   - Add fee to final price
   - Label fee transparently

6. **Display to user clearly**
   - Always break down surcharges in checkout
   - Allow alternate fee-free methods (transfer, etc.)

7. **Log fees in order + payment metadata**
   - Required for accounting

8. **Audit compliance & test conversion**

---

## 🌍 Payment Surcharge Laws by Region (Simplified Overview)

| Region       | Surcharge on Cards | Notes                                                                 |
|--------------|--------------------|-----------------------------------------------------------------------|
| 🇪🇺 EU         | ❌ **Banned** for most **consumer** cards since 2018 | Directive (EU) 2015/2366 (PSD2) |
| 🇩🇪 Germany    | ❌ **No surcharge** on SEPA, Visa, Mastercard (consumer) | Allowed on B2B cards            |
| 🇫🇷 France     | ❌ No surcharges allowed on consumer payments         | Must include in base price      |
| 🇪🇸 Spain      | ❌ Banned for consumer cards                          | Same PSD2 directive             |
| 🇮🇹 Italy      | ❌ Banned for cards                                   | Can charge for non-card methods |
| 🇬🇧 UK         | ❌ Banned since 2018 (covers all personal cards)     | Post-Brexit law kept in place   |
| 🇺🇸 USA        | ✅ Allowed in most states (max 4%)                   | Must disclose clearly           |
| 🇦🇺 Australia  | ✅ Allowed with limits (must be “reasonable”)        | ACCC enforces fairness          |
| 🇨🇦 Canada     | ✅ Allowed since 2022 (max varies by card network)    | Must notify payment networks    |

---

## 📎 Official Law References

- **EU PSD2 Law** (Directive (EU) 2015/2366)  
  → https://eur-lex.europa.eu/eli/dir/2015/2366/oj

- **UK Law on Payment Surcharges**  
  → https://www.legislation.gov.uk/uksi/2017/752/regulation/6/made

- **ACCC Australia Surcharge Rules**  
  → https://www.accc.gov.au/business/pricing/card-surcharges

- **USA State Laws by Card Type**  
  → https://usa.visa.com/support/consumer/surcharging.html

- **Canada Credit Card Fee Policy**  
  → https://www.canada.ca/en/financial-consumer-agency/services/credit-cards/surcharges.html

---

## 💻 JavaScript Surcharge Calculator (Multi-Country, EUR)

```js
function getCountryRule(countryCode) {
  const EU_COUNTRIES = ['FR', 'DE', 'ES', 'IT', 'NL', 'BE', 'FI', 'PT'];
  const BANNED_EU = EU_COUNTRIES.includes(countryCode);
  return {
    allowSurcharge: !BANNED_EU,
    legalNote: BANNED_EU
      ? 'Surcharge banned under EU PSD2 for consumer cards'
      : 'Surcharge allowed – show transparently'
  };
}

function calculateSurcharge(amountEUR, method, countryCode) {
  const { allowSurcharge, legalNote } = getCountryRule(countryCode);

  let surcharge = 0;
  let label = '';
  let applied = false;

  if (!allowSurcharge) {
    return { amount: 0, label: 'No surcharge (legal restriction)', legalNote, applied: false };
  }

  switch (method) {
    case 'credit_card':
      surcharge = amountEUR * 0.025;
      label = 'Credit Card Fee (2.5%)';
      applied = true;
      break;
    case 'debit_card':
      surcharge = amountEUR * 0.01;
      label = 'Debit Card Fee (1%)';
      applied = true;
      break;
    case 'paypal':
      surcharge = 0.35;
      label = 'PayPal Processing Fee (€0.35)';
      applied = true;
      break;
    case 'cash':
      if (amountEUR > 1000) {
        surcharge = 5;
        label = 'Large Cash Fee (€5)';
        applied = true;
      }
      break;
    case 'transfer':
      surcharge = 0;
      label = 'No Surcharge (SEPA Transfer)';
      break;
    default:
      surcharge = 0;
      label = 'Unknown method – no surcharge';
  }

  return {
    amount: parseFloat(surcharge.toFixed(2)),
    label,
    legalNote,
    applied
  };
}
```

---

## 📦 Summary Table

| Payment Method | Surcharge Type | EUR Region Effect? | Notes |
|----------------|----------------|--------------------|-------|
| Credit Card    | %              | ❌ (EU ban)         | Only B2B may apply |
| PayPal         | Flat €         | ✅ Yes              | Often allowed |
| Cash           | Flat €         | ✅ Yes              | Over large amounts |
| Transfer       | None           | ✅ Yes              | Use for free option |