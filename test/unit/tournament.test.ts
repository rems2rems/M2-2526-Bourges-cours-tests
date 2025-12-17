import { expect } from "chai";
import { describe, it } from "node:test";
import { createTournament, startTournament } from "#logic/tournament";

describe("tournament state",()=>{
    it("must created with state 'pending'",()=>{
        const tournament = createTournament("tournoi bourges 2025")
        expect(tournament.status).to.equal("pending")
        expect(tournament.participants).to.deep.equal([])
    })


    it("should add a participant", ()=>{
        const tournament = createTournament("tournoi bourges 2025")
       tournament.participants.push({
        name: "Ana"
       });
       expect(tournament.participants).to.have.length(1);
       expect(tournament.participants[0].name).to.equal("Ana");
    })


    it("must start with 3 participants minimum", ()=>{
        const tournament = createTournament("tournoi bourges 2025")
        tournament.participants.push({
            name: "Ana"
        });
        tournament.participants.push({
            name: "Bob"
        });
        expect(()=> startTournament(tournament)).to.throw(/3 participants required/)
    })
})