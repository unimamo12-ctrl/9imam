
export enum MonthStatus {
  Paid = 'مدفوع',
  NotPaid = 'غير مدفوع',
  Pending = 'قيد الانتظار',
}

export const MONTHS = [
  'سبتمبر',
  'أكتوبر',
  'نوفمبر',
  'ديسمبر',
  'يناير',
  'فبراير',
  'مارس',
  'أبريل',
  'مايو',
] as const;

export type MonthKey = 
  | 'september'
  | 'october'
  | 'november'
  | 'december'
  | 'january'
  | 'february'
  | 'march'
  | 'april'
  | 'may';

export const MONTH_MAP: Record<typeof MONTHS[number], MonthKey> = {
    'سبتمبر': 'september',
    'أكتوبر': 'october',
    'نوفمبر': 'november',
    'ديسمبر': 'december',
    'يناير': 'january',
    'فبراير': 'february',
    'مارس': 'march',
    'أبريل': 'april',
    'مايو': 'may',
};

export interface Student {
  id: string; // Registration number
  firstName: string;
  lastName: string;
  phone1: string;
  phone2?: string;
  monthlyStatus: Record<MonthKey, MonthStatus>;
}
