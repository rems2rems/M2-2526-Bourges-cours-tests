
export type Participant = {
    name : string
    partner : string | null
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