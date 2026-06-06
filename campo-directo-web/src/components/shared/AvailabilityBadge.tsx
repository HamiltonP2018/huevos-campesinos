import type { Availability } from '../../types/domain';
import { CheckCircle, Clock, XCircle } from 'lucide-react';
import { AVAILABILITY_LABELS } from '../../utils/labels';

interface AvailabilityBadgeProps {
  availability: Availability;
  size?: 'sm' | 'md';
}

const CONFIG = {
  today: {
    label: AVAILABILITY_LABELS.today,
    icon: CheckCircle,
    className: 'bg-[#1D9E75]/10 text-[#1D9E75] border border-[#1D9E75]/20',
  },
  tomorrow: {
    label: AVAILABILITY_LABELS.tomorrow,
    icon: Clock,
    className: 'bg-[#f9bd14]/10 text-[#6c5000] border border-[#f9bd14]/30',
  },
  out_of_stock: {
    label: AVAILABILITY_LABELS.out_of_stock,
    icon: XCircle,
    className: 'bg-[#717a6b]/10 text-[#717a6b] border border-[#717a6b]/20',
  },
};

export function AvailabilityBadge({ availability, size = 'sm' }: AvailabilityBadgeProps) {
  const { label, icon: Icon, className } = CONFIG[availability];
  const textSize = size === 'sm' ? 'text-[11px]' : 'text-xs';
  const iconSize = size === 'sm' ? 11 : 13;

  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full font-semibold ${textSize} ${className}`}>
      <Icon size={iconSize} strokeWidth={2.5} />
      {label}
    </span>
  );
}
