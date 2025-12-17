
export type Participant = {
    name : string
    partner? : string
}
export type Tournament = {
    name : string,
    status : "pending" | "pools" | "brackets" | "finished"
    participants : Participant[]
}
export function createTournament(name : string) : Tournament {
    return {
        name,
        status : "pending",
        participants : []
    }
}

export function startTournament(tournament: Tournament): void {
    if (tournament.participants.length < 3) {
        throw new Error("At least 3 participants required");
    }
    tournament.status = "pools";
}

