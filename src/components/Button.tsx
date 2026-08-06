import Link from "next/link";
import type { ReactNode } from "react";

interface ButtonProps {
  href: string;
  children: ReactNode;
  className?: string;
}

export default function Button({ href, children, className = "" }: ButtonProps) {
  return (
    <Link
      href={href}
      className={`group relative inline-block overflow-visible px-[26px] py-[17px] text-[15px] font-medium text-body shadow-[inset_0_0_0_1px_var(--color-border)] ${className}`}
    >
      <span className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-ink-2 transition-transform duration-300 ease-out group-hover:scale-x-100" />
      <span className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-ink-2 transition-transform duration-300 ease-out group-hover:scale-x-100" />
      <span className="absolute inset-y-0 left-0 w-px origin-top scale-y-0 bg-ink-2 transition-transform duration-300 ease-out group-hover:scale-y-100" />
      <span className="absolute inset-y-0 right-0 w-px origin-top scale-y-0 bg-ink-2 transition-transform duration-300 ease-out group-hover:scale-y-100" />
      <span className="absolute inset-x-0 bottom-0 h-0 bg-ink-2 transition-all duration-300 ease-out group-hover:h-full" />
      <span className="relative z-[1] block overflow-hidden">
        <span className="relative z-[1] block transition-colors duration-200 ease-out group-hover:text-white">
          {children}
        </span>
      </span>
    </Link>
  );
}
