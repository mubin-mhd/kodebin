import type { ComponentPropsWithoutRef } from "react";
import type { ExtraProps } from "react-markdown";

type TableProps = ComponentPropsWithoutRef<"table"> & ExtraProps;
type TheadProps = ComponentPropsWithoutRef<"thead"> & ExtraProps;
type TbodyProps = ComponentPropsWithoutRef<"tbody"> & ExtraProps;
type TrProps = ComponentPropsWithoutRef<"tr"> & ExtraProps;
type ThProps = ComponentPropsWithoutRef<"th"> & ExtraProps;
type TdProps = ComponentPropsWithoutRef<"td"> & ExtraProps;

/** Wide tables scroll inside their own frame so the page never scrolls sideways. */
export function MdTable({ className, node: _node, ...rest }: TableProps) {
  return (
    <div
      tabIndex={0}
      role="region"
      aria-label="Scrollable table"
      className="my-8 overflow-x-auto rounded-xl border border-slate-200 focus-visible:outline-2 focus-visible:outline-teal-600 dark:border-slate-800"
    >
      <table
        className={`w-full border-collapse text-left text-[0.9375rem] ${className ?? ""}`}
        {...rest}
      />
    </div>
  );
}

export function MdThead({ className, node: _node, ...rest }: TheadProps) {
  return (
    <thead
      className={`border-b border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/60 ${className ?? ""}`}
      {...rest}
    />
  );
}

export function MdTbody({ className, node: _node, ...rest }: TbodyProps) {
  return (
    <tbody
      className={`divide-y divide-slate-200/70 dark:divide-slate-800 bg-slate-900 ${className ?? ""}`}
      {...rest}
    />
  );
}

export function MdTr({ className, node: _node, ...rest }: TrProps) {
  return <tr className={className} {...rest} />;
}

// `style` (text-align from GFM column alignment) passes through via ...rest.
export function MdTh({ className, node: _node, ...rest }: ThProps) {
  return (
    <th
      className={`whitespace-nowrap px-4 py-3 font-semibold text-slate-900 dark:text-slate-100 ${className ?? ""}`}
      {...rest}
    />
  );
}

export function MdTd({ className, node: _node, ...rest }: TdProps) {
  return (
    <td
      className={`px-4 py-3 align-top leading-relaxed text-slate-700 dark:text-slate-300 ${className ?? ""}`}
      {...rest}
    />
  );
}
