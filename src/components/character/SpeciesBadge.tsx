import React from 'react';
import { useStarWars } from '../../context/StarWarsContext';
import { getSpeciesTheme } from '../../utils/speciesColors';
import { Dna } from 'lucide-react';

interface SpeciesBadgeProps {
  speciesUrls: string[];
  customName?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const SpeciesBadge: React.FC<SpeciesBadgeProps> = ({
  speciesUrls,
  customName,
  size = 'md',
}) => {
  const { species } = useStarWars();

  let resolvedName = customName;

  if (!resolvedName) {
    if (!speciesUrls || speciesUrls.length === 0) {
      resolvedName = 'Human';
    } else {
      const match = species.find((s) => s.url === speciesUrls[0]);
      resolvedName = match ? match.name : 'Alien Species';
    }
  }

  const theme = getSpeciesTheme(resolvedName);

  const sizeClasses = {
    sm: 'text-[10px] px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
    lg: 'text-sm px-3 py-1.5 font-semibold',
  }[size];

  const iconSizes = {
    sm: 'w-2.5 h-2.5',
    md: 'w-3 h-3',
    lg: 'w-3.5 h-3.5',
  }[size];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full font-medium tracking-wide transition-all shadow-sm ${sizeClasses}`}
      style={{
        backgroundColor: theme.badgeBg,
        color: theme.badgeText,
        borderColor: theme.border,
        borderWidth: '1px',
        boxShadow: `0 0 10px ${theme.glow}`,
      }}
    >
      <Dna className={`${iconSizes} shrink-0 animate-pulse`} style={{ color: theme.primary }} />
      <span>{resolvedName}</span>
    </span>
  );
};
