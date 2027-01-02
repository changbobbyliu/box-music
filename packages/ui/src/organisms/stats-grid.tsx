import { StatCard, type StatCardProps } from '../molecules/stat-card';
import { CardGrid } from './card-grid';

export type Stat = StatCardProps;

export function StatsGrid({ stats }: { stats: Stat[] }) {
  return (
    <CardGrid density="compact">
      {stats.map((stat) => (
        <StatCard key={stat.label} {...stat} />
      ))}
    </CardGrid>
  );
}
