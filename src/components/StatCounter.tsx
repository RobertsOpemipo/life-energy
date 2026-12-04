import { AnimatedCounter } from '@/components/arc/animated-counter/animated-counter';
import type { Stat } from '@/lib/site';

/** A site stat whose digits roll up the first time it scrolls into view (Arc animated counter). */
export default function StatCounter({ stat }: { stat: Stat }) {
  return (
    <span className="arc arc-inherit contents">
      <AnimatedCounter value={stat.value} decimals={stat.decimals ?? 0} prefix={stat.prefix} suffix={stat.suffix} animateOnView />
    </span>
  );
}
