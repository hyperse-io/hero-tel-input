import { createGenerator } from 'fumadocs-typescript';

/**
 * Shared TypeScript generator used by `<AutoTypeTable />` in MDX.
 *
 * The built `dist/*.d.ts` of the component package is resolved through the
 * website `tsconfig` paths, so API tables always reflect the built types.
 */
export const generator = createGenerator({
  tsconfigPath: './tsconfig.json',
});
