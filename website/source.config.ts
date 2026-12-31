import { rehypeCodeDefaultOptions } from 'fumadocs-core/mdx-plugins';
import { remarkNpm } from 'fumadocs-core/mdx-plugins/remark-npm';
import { remarkSteps } from 'fumadocs-core/mdx-plugins/remark-steps';
import { defineConfig } from 'fumadocs-mdx/config';
import { transformerTwoslash } from 'fumadocs-twoslash';
import { remarkAutoTypeTable } from 'fumadocs-typescript';

export default defineConfig({
  mdxOptions: {
    remarkPlugins: [remarkAutoTypeTable, remarkSteps, remarkNpm],
    rehypeCodeOptions: {
      ...rehypeCodeDefaultOptions,
      transformers: [
        ...(rehypeCodeDefaultOptions.transformers ?? []),
        transformerTwoslash({
          throws: false,
          twoslashOptions: {
            handbookOptions: {
              // The docs contain illustrative snippets that intentionally
              // reference undefined placeholders. `noErrors` suppresses the red
              // squiggle output entirely.
              noErrors: true,
              noErrorValidation: true,
            },
          },
          onTwoslashError: (error, code, lang) => {
            console.warn(
              `\n[twoslash] ${lang} FAILED:\n${String(
                (error as Error)?.message ?? error
              ).slice(0, 600)}\n`
            );
            return undefined;
          },
        }),
      ],
    },
  },
});
