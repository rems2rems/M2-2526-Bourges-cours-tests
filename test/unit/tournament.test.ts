import { expect } from "chai";
import { describe, it } from "node:test";
import { createTournament } from "#/logic/tournament";

describe("tournament state",()=>{
    it("must created with state 'pending'",()=>{
        const tournament = createTournament("tournoi bourges 2025")
        expect(tournament.state).to.be("pending")
        expect(tournament.participants).be([])
    })
})