'use client';
import { cn } from '@/lib/utils';
import React, { ReactNode, useState, createContext, useContext } from 'react';
import { Info } from 'lucide-react';
import GlobalTooltip from './GlobalTooltip';

const ExpandContext = createContext<
  { open: boolean; toggleOpen: () => void } | undefined
>(undefined);

type TProps = {
  title: string | ReactNode;
  tooltip?: ReactNode | string;
  subTitle?: string | ReactNode;
  buttons?: ReactNode;
  expandedButtons?: ReactNode;
};

const GlobalHeader = ({
  title,
  subTitle,
  buttons,
  expandedButtons,
  tooltip,
}: TProps) => {
  const [open, setOpen] = useState(false);
  const toggleOpen = () => setOpen((prev) => !prev);

  return (
    <ExpandContext.Provider value={{ open, toggleOpen }}>
      <div className="border-forground-border flex flex-col flex-wrap justify-between gap-3 border-b pb-1 sm:flex-row sm:items-center">
        <div className="mr-5">
          <div className="flex items-center gap-1">
            <h2 className="text-base font-semibold text-black md:text-lg lg:text-xl">
              {title}
            </h2>
            <GlobalTooltip
              className="border-forground-border border p-2 shadow-md"
              tooltip={<div>{tooltip || subTitle}</div>}
            >
              <h2 className="text-dark-gray cursor-pointer pt-1">
                <Info size={16} />
              </h2>
            </GlobalTooltip>
          </div>
          <p className="text-gray text-xs md:text-sm lg:text-base">
            {subTitle}
          </p>
        </div>
        <>{buttons}</>
      </div>

      <div className="overflow-hidden">
        <div
          className={cn(
            'h-0 -translate-y-7 overflow-hidden transition-all duration-300 ease-in-out',
            {
              'h-12 translate-y-0 pt-2': open,
            },
          )}
        >
          {expandedButtons}
        </div>
      </div>
    </ExpandContext.Provider>
  );
};

// add this buttom inside GlobalHeader. whetever button wrapped inside it will work as the expande button. make sure to pass the expandeButtons props

export const ExpandButton = ({ children }: { children: ReactNode }) => {
  const context = useContext(ExpandContext);
  if (!context) {
    throw new Error('ExpandButton must be used within a GlobalHeader');
  }

  return <div onClick={context.toggleOpen}>{children}</div>;
};

export default GlobalHeader;
