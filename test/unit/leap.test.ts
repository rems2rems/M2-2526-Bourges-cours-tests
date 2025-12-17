import { expect } from "chai";
import { describe, it } from "node:test";
import { isLeap } from "../../src/leap.ts";

describe("leap year",()=>{
    it("must return true for year 2024",()=>{
        expect(isLeap(2024)).to.be.true;
    })
})