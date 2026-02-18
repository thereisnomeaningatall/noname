import { WEEKDAYS } from '../constants/data';

/** Returns app weekday: 1=Mon, 2=Tue, ..., 7=Sun */
export function getTodayWeekday(): number {
  const jsDay = new Date().getDay(); // 0=Sun..6=Sat
  return jsDay === 0 ? 7 : jsDay;
}

/** Returns today's date as YYYY-MM-DD */
export function todayString(): string {
  return dateToString(new Date());
}

export function dateToString(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

/** Returns short weekday name for app weekday (1-7) */
export function weekdayShortName(weekday: number): string {
  return WEEKDAYS.find(w => w.id === weekday)?.short ?? '';
}

/** Returns full weekday name for app weekday (1-7) */
export function weekdayFullName(weekday: number): string {
  return WEEKDAYS.find(w => w.id === weekday)?.full ?? '';
}

/**
 * Returns the next `count` days starting from today,
 * with date string and app weekday.
 */
export function getUpcomingDays(
  count = 7,
): { date: string; weekday: number; label: string; isToday: boolean }[] {
  const result = [];
  for (let i = 0; i < count; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    const jsDay = d.getDay();
    const weekday = jsDay === 0 ? 7 : jsDay;
    result.push({
      date: dateToString(d),
      weekday,
      label: weekdayFullName(weekday),
      isToday: i === 0,
    });
  }
  return result;
}
