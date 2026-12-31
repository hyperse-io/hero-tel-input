import type { FC } from 'react';

const year = new Date().getFullYear();

export const Footer: FC = () => {
  return (
    <footer className="border-fd-border border-t py-8">
      <div className="text-fd-muted-foreground mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-sm md:flex-row">
        <a
          href="https://github.com/hyperse-io"
          target="_blank"
          rel="noreferrer"
          className="hover:text-fd-foreground transition-colors"
        >
          Powered by Hyperse
        </a>
        <p>© {year} Hyperse Inc. All rights reserved.</p>
      </div>
    </footer>
  );
};
