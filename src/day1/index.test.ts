import { describe, it, expect } from 'vitest';
import TestFunction from './index';

describe('test function test', () => {
    it('returns 1', () => {
        expect(TestFunction()).ToBe(1);
    })
});