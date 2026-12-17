const LOCALE = "id-ID";
const TIME_ZONE = "Asia/Jakarta";

const rupiah = new Intl.NumberFormat(LOCALE, {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});
const number = new Intl.NumberFormat(LOCALE);
const date = new Intl.DateTimeFormat(LOCALE, {
  day: "2-digit",
  month: "2-digit",
  year: "numeric",
  timeZone: TIME_ZONE,
});
const time = new Intl.DateTimeFormat(LOCALE, {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: TIME_ZONE,
});

export const formatRupiah = (value: number) => rupiah.format(value);
export const formatNumber = (value: number) => number.format(value);

/** Waktu dari API selalu UTC (ISO 8601) dan ditampilkan dalam WIB. */
export const formatDate = (iso: string) => date.format(new Date(iso));
export const formatDateTime = (iso: string) =>
  `${formatDate(iso)} ${time.format(new Date(iso))} WIB`;
