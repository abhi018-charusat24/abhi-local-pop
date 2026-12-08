
export const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

export const getDaysInMonth = (year: number, month: number): Date[] => {
  const date = new Date(year, month, 1);
  const days = [];
  while (date.getMonth() === month) {
    days.push(new Date(date));
    date.setDate(date.getDate() + 1);
  }
  return days;
};

export const getDayName = (date: Date): string => {
  return date.toLocaleDateString('en-US', { weekday: 'short' });
};

export const isSameDay = (d1: string, d2: string): boolean => {
  return d1 === d2;
};

export const isWithinRange = (dateStr: string, startStr: string, endStr: string): boolean => {
  const date = new Date(dateStr);
  const start = new Date(startStr);
  const end = new Date(endStr);
  // Normalize to start of day
  date.setHours(0,0,0,0);
  start.setHours(0,0,0,0);
  end.setHours(23,59,59,999);
  return date >= start && date <= end;
};
