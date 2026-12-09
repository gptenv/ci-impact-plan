import { z } from 'zod';
export const comparisonOutputs = { plan_ci_tests: z.record(z.string(), z.json()) };
