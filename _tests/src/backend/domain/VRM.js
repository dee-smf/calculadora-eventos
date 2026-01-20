import { VRM } from "../../../../js/backend/domain/VRM.js"

describe('VRM', () => {
    
    it('exists', () => {
        expect(VRM).not.toBeUndefined();
        expect(VRM).not.toBeNull();
    });

    it('isnt null, undefined or infinity', () => {    
        expect(VRM).not.toBePositiveInfinity();
    });

    it('is a number instance', () => {
        expect(typeof(VRM)).toBe('number');
    });

    it('is greater than zero', () => {
        expect(VRM).toBeGreaterThan(0);
    });

});