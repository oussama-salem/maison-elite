const CURRENCY_FORMATTER = new Intl.NumberFormat("fr-MA", {
  currency: "MAD",
  style: "currency",
});

const FormatCurrency = (number) => CURRENCY_FORMATTER.format(number);

export default FormatCurrency;
