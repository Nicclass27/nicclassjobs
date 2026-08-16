export function formatSalary(salary: { min?: number; max?: number; currency: string; period: string; isDisclosed: boolean }): string {
  if (!salary || !salary.isDisclosed || (!salary.min && !salary.max)) {
    return 'Competitive / Undisclosed';
  }

  const curr = salary.currency === 'NGN' ? '₦' : salary.currency + ' ';
  const formatNum = (num: number) => num.toLocaleString('en-NG');

  if (salary.min && salary.max) {
    return `${curr}${formatNum(salary.min)} – ${curr}${formatNum(salary.max)} / ${salary.period === 'monthly' ? 'mo' : salary.period}`;
  }
  if (salary.min) {
    return `From ${curr}${formatNum(salary.min)} / ${salary.period === 'monthly' ? 'mo' : salary.period}`;
  }
  return `Up to ${curr}${formatNum(salary.max!)} / ${salary.period === 'monthly' ? 'mo' : salary.period}`;
}

export function formatDate(dateStr: string): string {
  try {
    const date = new Date(dateStr);
    return new Intl.DateTimeFormat('en-NG', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(date);
  } catch {
    return dateStr;
  }
}

export function getRelativeTime(dateStr: string): string {
  try {
    const date = new Date(dateStr);
    const now = new Date('2026-08-15');
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays}d ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)}w ago`;
    return `${Math.floor(diffDays / 30)}mo ago`;
  } catch {
    return 'Recently';
  }
}

export function getScoreColorClass(score: number): {
  bg: string;
  text: string;
  border: string;
  barColor: string;
  badgeBg: string;
} {
  if (score >= 85) {
    return {
      bg: 'bg-emerald-50 text-emerald-800',
      text: 'text-emerald-700',
      border: 'border-emerald-200',
      barColor: 'bg-emerald-600',
      badgeBg: 'bg-emerald-100 text-emerald-800',
    };
  }
  if (score >= 70) {
    return {
      bg: 'bg-teal-50 text-teal-800',
      text: 'text-teal-700',
      border: 'border-teal-200',
      barColor: 'bg-teal-600',
      badgeBg: 'bg-teal-100 text-teal-800',
    };
  }
  if (score >= 50) {
    return {
      bg: 'bg-amber-50 text-amber-800',
      text: 'text-amber-700',
      border: 'border-amber-200',
      barColor: 'bg-amber-500',
      badgeBg: 'bg-amber-100 text-amber-800',
    };
  }
  return {
    bg: 'bg-slate-100 text-slate-700',
    text: 'text-slate-600',
    border: 'border-slate-200',
    barColor: 'bg-slate-500',
    badgeBg: 'bg-slate-100 text-slate-700',
  };
}
