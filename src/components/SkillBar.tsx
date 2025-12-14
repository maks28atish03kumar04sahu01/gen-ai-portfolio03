import { cn } from '@/lib/utils';

interface SkillBarProps {
  name: string;
  level: number;
  category?: string;
  className?: string;
}

export function SkillBar({ name, level, category, className }: SkillBarProps) {
  return (
    <div className={cn('group', className)}>
      <div className="flex justify-between items-center mb-2">
        <span className="font-medium text-sm group-hover:text-primary transition-colors">
          {name}
        </span>
        <span className="text-muted-foreground text-sm">{level}%</span>
      </div>
      <div className="h-2 bg-secondary rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-1000 ease-out"
          style={{ width: `${level}%` }}
        />
      </div>
    </div>
  );
}

interface SkillChipProps {
  name: string;
  level?: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  className?: string;
}

export function SkillChip({ name, level = 'intermediate', className }: SkillChipProps) {
  const levelColors = {
    beginner: 'border-muted-foreground/30 text-muted-foreground',
    intermediate: 'border-primary/50 text-primary',
    advanced: 'border-primary text-primary',
    expert: 'border-accent text-accent',
  };

  return (
    <div
      className={cn(
        'px-4 py-2 rounded-full border bg-card/50 text-sm font-medium transition-all duration-300',
        'hover:scale-105 hover:shadow-soft cursor-default',
        levelColors[level],
        className
      )}
    >
      {name}
    </div>
  );
}
