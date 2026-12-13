import React from 'react';
import { LocalizedString } from '../types/i18n';
import { useLanguage } from '../i18n/LanguageContext';

interface BilingualNameProps {
  name: LocalizedString;
  className?: string;
  subClassName?: string;
  inline?: boolean;
  showZh?: boolean;
}

export const BilingualName: React.FC<BilingualNameProps> = ({
  name,
  className = 'font-bold text-slate-100',
  subClassName = 'text-[11px] font-medium text-slate-400',
  inline = false,
  showZh = false,
}) => {
  const { nameOf, subNameOf } = useLanguage();
  const primary = nameOf(name);
  const secondary = subNameOf(name);

  if (inline) {
    return (
      <span className={className}>
        {primary}
        {secondary && <span className={`ml-1.5 ${subClassName}`}>({secondary})</span>}
        {showZh && name.zh && <span className="ml-1.5 text-[10px] text-slate-500">[{name.zh}]</span>}
      </span>
    );
  }

  return (
    <span className="inline-flex flex-col leading-tight">
      <span className={className}>{primary}</span>
      {(secondary || (showZh && name.zh)) && (
        <span className={subClassName}>
          {secondary}
          {showZh && name.zh ? `${secondary ? ' · ' : ''}${name.zh}` : ''}
        </span>
      )}
    </span>
  );
};
