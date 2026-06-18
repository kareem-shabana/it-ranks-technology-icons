import React from 'react';
import { IconName, iconMap } from './types';

declare const process: { env: { NODE_ENV: string } };

export interface IconProps extends React.ComponentPropsWithoutRef<'svg'> {
  name: IconName;
}

export const Icon = React.forwardRef<SVGSVGElement, IconProps>(
  ({ name, ...props }, ref) => {
    const IconComponent = iconMap[name];

    if (!IconComponent) {
      if (process.env.NODE_ENV !== 'production') {
        console.warn(`[Icon] Icon "${name}" does not exist in the library.`);
      }
      return null;
    }

    return <IconComponent ref={ref} {...props} />;
  }
);

Icon.displayName = 'Icon';
