const months = [
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
  'يونيو',
  'يوليو',
  'أغسطس',
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
];

export function formatArabicDate(dateStr, showYear = true) {
  const [year, month, day] = dateStr.split('-');
  const label = months[Number(month) - 1];
  return showYear ? `${Number(day)} ${label} ${year}` : `${Number(day)} ${label}`;
}
