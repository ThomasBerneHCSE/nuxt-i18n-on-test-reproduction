export default defineI18nConfig(() => ({
  legacy: false,
  numberFormats: {
    fr: {
      currency: {
        style: 'currency',
        currency: 'EUR',
        notation: 'standard',
      },
      currencySigned: {
        style: 'currency',
        currency: 'EUR',
        notation: 'standard',
        signDisplay: 'always',
      },
      currencyShort: {
        style: 'currency',
        currency: 'EUR',
        notation: 'compact',
      },
      currencyNoDecimal: {
        style: 'currency',
        currency: 'EUR',
        notation: 'standard',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      },
      currencyDecimal: {
        style: 'currency',
        notation: 'standard',
        currency: 'EUR',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      },
      decimal: {
        style: 'decimal',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      },
      percent: {
        style: 'percent',
        useGrouping: false,
      },
      percentDecimal: {
        style: 'percent',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      },
    },
    en: {
      currency: {
        style: 'currency',
        currency: 'USD',
        notation: 'standard',
      },
      currencySigned: {
        style: 'currency',
        currency: 'USD',
        notation: 'standard',
        signDisplay: 'always',
      },
      currencyShort: {
        style: 'currency',
        currency: 'USD',
        notation: 'compact',
      },
      currencyNoDecimal: {
        style: 'currency',
        currency: 'USD',
        notation: 'standard',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
      },
      currencyDecimal: {
        style: 'currency',
        notation: 'standard',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      },
      decimal: {
        style: 'decimal',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      },
      percent: {
        style: 'percent',
        useGrouping: false,
      },
    },
  },
  datetimeFormats: {
    fr: {
      month: {
        year: '2-digit',
        month: '2-digit',
      },
      longMonth: {
        month: 'long',
      },
      short: {
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
      },
      semiShort: {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      },
      dateTime: {
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
      },
      time: {
        hour: 'numeric',
        minute: 'numeric',
      },
      longDate: {
        day: 'numeric',
        year: 'numeric',
        month: 'long',
      },
      expires: {
        year: 'numeric',
        month: 'numeric',
      },
      day: {
        day: 'numeric',
      },
    },
    en: {
      month: {
        year: '2-digit',
        month: '2-digit',
      },
      longMonth: {
        month: 'long',
      },
      short: {
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
      },
      semiShort: {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      },
      dateTime: {
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        hour: 'numeric',
        minute: 'numeric',
      },
      longDate: {
        day: 'numeric',
        year: 'numeric',
        month: 'long',
      },
      expires: {
        year: 'numeric',
        month: 'numeric',
      },
      day: {
        day: 'numeric',
      },
    },
  },
}));
