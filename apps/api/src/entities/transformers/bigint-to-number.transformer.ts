import { ValueTransformer } from 'typeorm';

export const bigintToNumber: ValueTransformer = {
  to(value: number): string {
    return value.toString();
  },
  from(value: string): number {
    return parseInt(value, 10);
  },
};
