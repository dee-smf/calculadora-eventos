import { Calculator } from '../../../../js/backend/domain/calculator.js';

describe("Calculator", () => {

    beforeEach(()=>{});
    
    describe("his instance,", ()=> {

        it("exists", () => {
            expect(Calculator).not.toBe(null);
        });

    });
});