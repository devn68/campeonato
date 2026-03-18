const STORAGE_KEY = 'campeonato_portal_data_v4';
const AUTH_KEY = 'campeonato_portal_auth_v4';
const DEFAULT_PLAYER_IMAGE = 'img/player_generico.webp';

const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyDGwRud3uu611H9XNdonm2vhK6X1qGV1PA',
  authDomain: 'campeonato-d8589.firebaseapp.com',
  projectId: 'campeonato-d8589',
  storageBucket: 'campeonato-d8589.appspot.com',
  messagingSenderId: '75476565989',
  appId: '1:75476565989:web:9d70107aa952a4bcb8b90c',
  measurementId: 'G-HT4C8JL8DG'
};

const COLLECTIONS = {
  teams: 'teams',
  players: 'players',
  rounds: 'rounds',
  matches: 'matches',
  events: 'events',
  settings: 'settings'
};

const appState = {
  page: document.body.dataset.page || 'dashboard',
  cardFilter: 'todos',
  tableView: 'normal',
  adminView: 'overview',
  usingFirebase: false,
  data: null,
  firebase: null,
  authUser: null,
  dataLoaded: false
};

const defaultData = {
  settings: {},
  teams: [],
  players: [],
  rounds: [],
  matches: [],
  events: []
};

const INITIAL_SEED_DATA = {
  "settings": {},
  "teams": [
    {
      "id": "team_chelsea",
      "name": "Chelsea",
      "logo": ""
    },
    {
      "id": "team_liverpool",
      "name": "Liverpool",
      "logo": ""
    },
    {
      "id": "team_manchester_city",
      "name": "Manchester City",
      "logo": ""
    }
  ],
  "players": [
    {
      "id": "player_jairo",
      "name": "Jairo",
      "teamId": "team_chelsea",
      "photo": "",
      "seedStats": {
        "goals": 16,
        "assists": 2,
        "yellows": 2,
        "reds": 0
      }
    },
    {
      "id": "player_gabriel",
      "name": "Gabriel Cardoso",
      "teamId": "team_chelsea",
      "photo": "",
      "seedStats": {
        "goals": 15,
        "assists": 12,
        "yellows": 2,
        "reds": 0
      }
    },
    {
      "id": "player_lisa",
      "name": "Lisa",
      "teamId": "team_chelsea",
      "photo": "",
      "seedStats": {
        "goals": 0,
        "assists": 0,
        "yellows": 0,
        "reds": 0
      }
    },
    {
      "id": "player_tau",
      "name": "Tauã",
      "teamId": "team_chelsea",
      "photo": "",
      "seedStats": {
        "goals": 1,
        "assists": 0,
        "yellows": 0,
        "reds": 0
      }
    },
    {
      "id": "player_andrei",
      "name": "Andrei",
      "teamId": "team_chelsea",
      "photo": "",
      "seedStats": {
        "goals": 0,
        "assists": 1,
        "yellows": 0,
        "reds": 0
      }
    },
    {
      "id": "player_hs",
      "name": "HS",
      "teamId": "team_chelsea",
      "photo": "",
      "seedStats": {
        "goals": 13,
        "assists": 3,
        "yellows": 0,
        "reds": 0
      }
    },
    {
      "id": "player_oziel",
      "name": "Oziel",
      "teamId": "team_chelsea",
      "photo": "",
      "seedStats": {
        "goals": 2,
        "assists": 7,
        "yellows": 3,
        "reds": 0
      }
    },
    {
      "id": "player_thiago",
      "name": "Thiago",
      "teamId": "team_chelsea",
      "photo": "",
      "seedStats": {
        "goals": 0,
        "assists": 2,
        "yellows": 0,
        "reds": 0
      }
    },
    {
      "id": "player_riquelme",
      "name": "Riquelme",
      "teamId": "team_chelsea",
      "photo": "",
      "seedStats": {
        "goals": 1,
        "assists": 0,
        "yellows": 0,
        "reds": 0
      }
    },
    {
      "id": "player_breno_costa",
      "name": "Breno Costa",
      "teamId": "team_chelsea",
      "photo": "",
      "seedStats": {
        "goals": 0,
        "assists": 3,
        "yellows": 0,
        "reds": 0
      }
    },
    {
      "id": "player_pablo",
      "name": "Pablo",
      "teamId": "team_liverpool",
      "photo": "",
      "seedStats": {
        "goals": 5,
        "assists": 0,
        "yellows": 0,
        "reds": 0
      }
    },
    {
      "id": "player_raphael",
      "name": "Raphael",
      "teamId": "team_liverpool",
      "photo": "",
      "seedStats": {
        "goals": 0,
        "assists": 0,
        "yellows": 3,
        "reds": 0
      }
    },
    {
      "id": "player_neto",
      "name": "Neto",
      "teamId": "team_liverpool",
      "photo": "",
      "seedStats": {
        "goals": 11,
        "assists": 15,
        "yellows": 2,
        "reds": 0
      }
    },
    {
      "id": "player_ramon",
      "name": "Ramon",
      "teamId": "team_liverpool",
      "photo": "",
      "seedStats": {
        "goals": 3,
        "assists": 3,
        "yellows": 0,
        "reds": 0
      }
    },
    {
      "id": "player_jo_o_victor",
      "name": "João Victor",
      "teamId": "team_liverpool",
      "photo": "",
      "seedStats": {
        "goals": 0,
        "assists": 0,
        "yellows": 0,
        "reds": 0
      }
    },
    {
      "id": "player_seko",
      "name": "Seko",
      "teamId": "team_liverpool",
      "photo": "",
      "seedStats": {
        "goals": 27,
        "assists": 3,
        "yellows": 0,
        "reds": 0
      }
    },
    {
      "id": "player_edilson",
      "name": "Edilson",
      "teamId": "team_liverpool",
      "photo": "",
      "seedStats": {
        "goals": 0,
        "assists": 0,
        "yellows": 1,
        "reds": 0
      }
    },
    {
      "id": "player_jean",
      "name": "Jean",
      "teamId": "team_liverpool",
      "photo": "",
      "seedStats": {
        "goals": 2,
        "assists": 0,
        "yellows": 1,
        "reds": 0
      }
    },
    {
      "id": "player_edgar",
      "name": "Edgar",
      "teamId": "team_liverpool",
      "photo": "",
      "seedStats": {
        "goals": 0,
        "assists": 0,
        "yellows": 0,
        "reds": 0
      }
    },
    {
      "id": "player_diego",
      "name": "Diego",
      "teamId": "team_liverpool",
      "photo": "",
      "seedStats": {
        "goals": 0,
        "assists": 0,
        "yellows": 0,
        "reds": 0
      }
    },
    {
      "id": "player_lucas",
      "name": "Lucas",
      "teamId": "team_manchester_city",
      "photo": "",
      "seedStats": {
        "goals": 12,
        "assists": 5,
        "yellows": 0,
        "reds": 0
      }
    },
    {
      "id": "player_wilson",
      "name": "Wilson",
      "teamId": "team_manchester_city",
      "photo": "",
      "seedStats": {
        "goals": 0,
        "assists": 0,
        "yellows": 0,
        "reds": 0
      }
    },
    {
      "id": "player_diego_marcelo",
      "name": "Diego Marcelo",
      "teamId": "team_manchester_city",
      "photo": "",
      "seedStats": {
        "goals": 4,
        "assists": 3,
        "yellows": 0,
        "reds": 0
      }
    },
    {
      "id": "player_guilherme",
      "name": "Guilherme",
      "teamId": "team_manchester_city",
      "photo": "",
      "seedStats": {
        "goals": 8,
        "assists": 3,
        "yellows": 1,
        "reds": 0
      }
    },
    {
      "id": "player_vt",
      "name": "VT",
      "teamId": "team_manchester_city",
      "photo": "",
      "seedStats": {
        "goals": 16,
        "assists": 14,
        "yellows": 0,
        "reds": 0
      }
    },
    {
      "id": "player_np",
      "name": "NP",
      "teamId": "team_manchester_city",
      "photo": "",
      "seedStats": {
        "goals": 17,
        "assists": 17,
        "yellows": 2,
        "reds": 0
      }
    },
    {
      "id": "player_clayton",
      "name": "Clayton",
      "teamId": "team_manchester_city",
      "photo": "",
      "seedStats": {
        "goals": 0,
        "assists": 0,
        "yellows": 0,
        "reds": 0
      }
    },
    {
      "id": "player_lf",
      "name": "LF",
      "teamId": "team_manchester_city",
      "photo": "",
      "seedStats": {
        "goals": 2,
        "assists": 3,
        "yellows": 0,
        "reds": 0
      }
    },
    {
      "id": "player_macedo",
      "name": "Macedo",
      "teamId": "team_manchester_city",
      "photo": "",
      "seedStats": {
        "goals": 0,
        "assists": 0,
        "yellows": 0,
        "reds": 0
      }
    },
    {
      "id": "player_uga_uga",
      "name": "UGA",
      "teamId": "team_manchester_city",
      "photo": "",
      "seedStats": {
        "goals": 1,
        "assists": 0,
        "yellows": 0,
        "reds": 0
      }
    },
    {
      "id": "player_gabriel_amaral",
      "name": "Gabriel Amaral",
      "teamId": "",
      "photo": "",
      "seedStats": {
        "goals": 2,
        "assists": 0,
        "yellows": 0,
        "reds": 0
      }
    },
    {
      "id": "player_vitinha",
      "name": "Vitinha",
      "teamId": "",
      "photo": "",
      "seedStats": {
        "goals": 10,
        "assists": 8,
        "yellows": 0,
        "reds": 0
      }
    },
    {
      "id": "player_neemias",
      "name": "Neemias",
      "teamId": "",
      "photo": "",
      "seedStats": {
        "goals": 0,
        "assists": 1,
        "yellows": 0,
        "reds": 0
      }
    }
  ],
  "rounds": [
    {
      "id": "round_seed_01",
      "title": "Rodada 1",
      "date": "2025-10-14",
      "status": "finished"
    },
    {
      "id": "round_seed_02",
      "title": "Rodada 2",
      "date": "2025-10-28",
      "status": "finished"
    },
    {
      "id": "round_seed_03",
      "title": "Rodada 3",
      "date": "2025-11-04",
      "status": "finished"
    },
    {
      "id": "round_seed_04",
      "title": "Rodada 4",
      "date": "2025-11-11",
      "status": "finished"
    },
    {
      "id": "round_seed_05",
      "title": "Rodada 5",
      "date": "2025-11-18",
      "status": "finished"
    },
    {
      "id": "round_seed_06",
      "title": "Rodada 6",
      "date": "2025-11-25",
      "status": "finished"
    },
    {
      "id": "round_seed_07",
      "title": "Rodada 7",
      "date": "2025-12-02",
      "status": "finished"
    },
    {
      "id": "round_seed_08",
      "title": "Rodada 8",
      "date": "2025-12-09",
      "status": "finished"
    },
    {
      "id": "round_seed_09",
      "title": "Rodada 9",
      "date": "2025-12-16",
      "status": "finished"
    },
    {
      "id": "round_seed_10",
      "title": "Rodada 10",
      "date": "2025-12-23",
      "status": "finished"
    },
    {
      "id": "round_seed_11",
      "title": "Rodada 11",
      "date": "2026-01-06",
      "status": "finished"
    },
    {
      "id": "round_seed_12",
      "title": "Rodada 12",
      "date": "2026-01-13",
      "status": "finished"
    },
    {
      "id": "round_seed_13",
      "title": "Rodada 13",
      "date": "2026-01-20",
      "status": "finished"
    },
    {
      "id": "round_seed_14",
      "title": "Rodada 14",
      "date": "2026-01-27",
      "status": "finished"
    },
    {
      "id": "round_seed_15",
      "title": "Rodada 15",
      "date": "2026-03-10",
      "status": "finished"
    }
  ],
  "matches": [
    {
      "id": "match_seed_01_01",
      "roundId": "round_seed_01",
      "date": "2025-10-14",
      "homeTeamId": "team_liverpool",
      "awayTeamId": "team_manchester_city",
      "status": "finished",
      "homeScore": 3,
      "awayScore": 2
    },
    {
      "id": "match_seed_01_02",
      "roundId": "round_seed_01",
      "date": "2025-10-14",
      "homeTeamId": "team_liverpool",
      "awayTeamId": "team_chelsea",
      "status": "finished",
      "homeScore": 0,
      "awayScore": 2
    },
    {
      "id": "match_seed_01_03",
      "roundId": "round_seed_01",
      "date": "2025-10-14",
      "homeTeamId": "team_chelsea",
      "awayTeamId": "team_manchester_city",
      "status": "finished",
      "homeScore": 3,
      "awayScore": 4
    },
    {
      "id": "match_seed_02_01",
      "roundId": "round_seed_02",
      "date": "2025-10-28",
      "homeTeamId": "team_chelsea",
      "awayTeamId": "team_manchester_city",
      "status": "finished",
      "homeScore": 2,
      "awayScore": 3
    },
    {
      "id": "match_seed_02_02",
      "roundId": "round_seed_02",
      "date": "2025-10-28",
      "homeTeamId": "team_manchester_city",
      "awayTeamId": "team_liverpool",
      "status": "finished",
      "homeScore": 4,
      "awayScore": 1
    },
    {
      "id": "match_seed_02_03",
      "roundId": "round_seed_02",
      "date": "2025-10-28",
      "homeTeamId": "team_chelsea",
      "awayTeamId": "team_liverpool",
      "status": "finished",
      "homeScore": 4,
      "awayScore": 3
    },
    {
      "id": "match_seed_03_01",
      "roundId": "round_seed_03",
      "date": "2025-11-04",
      "homeTeamId": "team_liverpool",
      "awayTeamId": "team_chelsea",
      "status": "finished",
      "homeScore": 5,
      "awayScore": 3
    },
    {
      "id": "match_seed_03_02",
      "roundId": "round_seed_03",
      "date": "2025-11-04",
      "homeTeamId": "team_manchester_city",
      "awayTeamId": "team_chelsea",
      "status": "finished",
      "homeScore": 2,
      "awayScore": 2
    },
    {
      "id": "match_seed_03_03",
      "roundId": "round_seed_03",
      "date": "2025-11-04",
      "homeTeamId": "team_liverpool",
      "awayTeamId": "team_manchester_city",
      "status": "finished",
      "homeScore": 4,
      "awayScore": 1
    },
    {
      "id": "match_seed_04_01",
      "roundId": "round_seed_04",
      "date": "2025-11-11",
      "homeTeamId": "team_liverpool",
      "awayTeamId": "team_manchester_city",
      "status": "finished",
      "homeScore": 1,
      "awayScore": 0
    },
    {
      "id": "match_seed_04_02",
      "roundId": "round_seed_04",
      "date": "2025-11-11",
      "homeTeamId": "team_chelsea",
      "awayTeamId": "team_liverpool",
      "status": "finished",
      "homeScore": 2,
      "awayScore": 3
    },
    {
      "id": "match_seed_04_03",
      "roundId": "round_seed_04",
      "date": "2025-11-11",
      "homeTeamId": "team_chelsea",
      "awayTeamId": "team_manchester_city",
      "status": "finished",
      "homeScore": 1,
      "awayScore": 3
    },
    {
      "id": "match_seed_05_01",
      "roundId": "round_seed_05",
      "date": "2025-11-18",
      "homeTeamId": "team_manchester_city",
      "awayTeamId": "team_chelsea",
      "status": "finished",
      "homeScore": 1,
      "awayScore": 0
    },
    {
      "id": "match_seed_05_02",
      "roundId": "round_seed_05",
      "date": "2025-11-18",
      "homeTeamId": "team_manchester_city",
      "awayTeamId": "team_liverpool",
      "status": "finished",
      "homeScore": 5,
      "awayScore": 0
    },
    {
      "id": "match_seed_05_03",
      "roundId": "round_seed_05",
      "date": "2025-11-18",
      "homeTeamId": "team_chelsea",
      "awayTeamId": "team_liverpool",
      "status": "finished",
      "homeScore": 1,
      "awayScore": 1
    },
    {
      "id": "match_seed_06_01",
      "roundId": "round_seed_06",
      "date": "2025-11-25",
      "homeTeamId": "team_chelsea",
      "awayTeamId": "team_liverpool",
      "status": "finished",
      "homeScore": 3,
      "awayScore": 1
    },
    {
      "id": "match_seed_06_02",
      "roundId": "round_seed_06",
      "date": "2025-11-25",
      "homeTeamId": "team_manchester_city",
      "awayTeamId": "team_chelsea",
      "status": "finished",
      "homeScore": 3,
      "awayScore": 0
    },
    {
      "id": "match_seed_06_03",
      "roundId": "round_seed_06",
      "date": "2025-11-25",
      "homeTeamId": "team_liverpool",
      "awayTeamId": "team_manchester_city",
      "status": "finished",
      "homeScore": 0,
      "awayScore": 3
    },
    {
      "id": "match_seed_07_01",
      "roundId": "round_seed_07",
      "date": "2025-12-02",
      "homeTeamId": "team_manchester_city",
      "awayTeamId": "team_liverpool",
      "status": "finished",
      "homeScore": 4,
      "awayScore": 2
    },
    {
      "id": "match_seed_07_02",
      "roundId": "round_seed_07",
      "date": "2025-12-02",
      "homeTeamId": "team_liverpool",
      "awayTeamId": "team_chelsea",
      "status": "finished",
      "homeScore": 2,
      "awayScore": 3
    },
    {
      "id": "match_seed_07_03",
      "roundId": "round_seed_07",
      "date": "2025-12-02",
      "homeTeamId": "team_chelsea",
      "awayTeamId": "team_manchester_city",
      "status": "finished",
      "homeScore": 1,
      "awayScore": 0
    },
    {
      "id": "match_seed_08_01",
      "roundId": "round_seed_08",
      "date": "2025-12-09",
      "homeTeamId": "team_manchester_city",
      "awayTeamId": "team_chelsea",
      "status": "finished",
      "homeScore": 0,
      "awayScore": 2
    },
    {
      "id": "match_seed_08_02",
      "roundId": "round_seed_08",
      "date": "2025-12-09",
      "homeTeamId": "team_liverpool",
      "awayTeamId": "team_manchester_city",
      "status": "finished",
      "homeScore": 1,
      "awayScore": 0
    },
    {
      "id": "match_seed_08_03",
      "roundId": "round_seed_08",
      "date": "2025-12-09",
      "homeTeamId": "team_chelsea",
      "awayTeamId": "team_liverpool",
      "status": "finished",
      "homeScore": 2,
      "awayScore": 3
    },
    {
      "id": "match_seed_09_01",
      "roundId": "round_seed_09",
      "date": "2025-12-16",
      "homeTeamId": "team_chelsea",
      "awayTeamId": "team_liverpool",
      "status": "finished",
      "homeScore": 2,
      "awayScore": 0
    },
    {
      "id": "match_seed_09_02",
      "roundId": "round_seed_09",
      "date": "2025-12-16",
      "homeTeamId": "team_manchester_city",
      "awayTeamId": "team_chelsea",
      "status": "finished",
      "homeScore": 2,
      "awayScore": 1
    },
    {
      "id": "match_seed_09_03",
      "roundId": "round_seed_09",
      "date": "2025-12-16",
      "homeTeamId": "team_liverpool",
      "awayTeamId": "team_manchester_city",
      "status": "finished",
      "homeScore": 0,
      "awayScore": 3
    },
    {
      "id": "match_seed_10_01",
      "roundId": "round_seed_10",
      "date": "2025-12-23",
      "homeTeamId": "team_liverpool",
      "awayTeamId": "team_manchester_city",
      "status": "finished",
      "homeScore": 3,
      "awayScore": 1
    },
    {
      "id": "match_seed_10_02",
      "roundId": "round_seed_10",
      "date": "2025-12-23",
      "homeTeamId": "team_chelsea",
      "awayTeamId": "team_liverpool",
      "status": "finished",
      "homeScore": 3,
      "awayScore": 1
    },
    {
      "id": "match_seed_10_03",
      "roundId": "round_seed_10",
      "date": "2025-12-23",
      "homeTeamId": "team_manchester_city",
      "awayTeamId": "team_chelsea",
      "status": "finished",
      "homeScore": 3,
      "awayScore": 1
    },
    {
      "id": "match_seed_11_01",
      "roundId": "round_seed_11",
      "date": "2026-01-06",
      "homeTeamId": "team_chelsea",
      "awayTeamId": "team_manchester_city",
      "status": "finished",
      "homeScore": 3,
      "awayScore": 2
    },
    {
      "id": "match_seed_11_02",
      "roundId": "round_seed_11",
      "date": "2026-01-06",
      "homeTeamId": "team_manchester_city",
      "awayTeamId": "team_liverpool",
      "status": "finished",
      "homeScore": 4,
      "awayScore": 1
    },
    {
      "id": "match_seed_11_03",
      "roundId": "round_seed_11",
      "date": "2026-01-06",
      "homeTeamId": "team_liverpool",
      "awayTeamId": "team_chelsea",
      "status": "finished",
      "homeScore": 3,
      "awayScore": 1
    },
    {
      "id": "match_seed_12_01",
      "roundId": "round_seed_12",
      "date": "2026-01-13",
      "homeTeamId": "team_liverpool",
      "awayTeamId": "team_chelsea",
      "status": "finished",
      "homeScore": 4,
      "awayScore": 1
    },
    {
      "id": "match_seed_12_02",
      "roundId": "round_seed_12",
      "date": "2026-01-13",
      "homeTeamId": "team_chelsea",
      "awayTeamId": "team_manchester_city",
      "status": "finished",
      "homeScore": 2,
      "awayScore": 2
    },
    {
      "id": "match_seed_12_03",
      "roundId": "round_seed_12",
      "date": "2026-01-13",
      "homeTeamId": "team_manchester_city",
      "awayTeamId": "team_liverpool",
      "status": "finished",
      "homeScore": 0,
      "awayScore": 5
    },
    {
      "id": "match_seed_13_01",
      "roundId": "round_seed_13",
      "date": "2026-01-20",
      "homeTeamId": "team_liverpool",
      "awayTeamId": "team_manchester_city",
      "status": "finished",
      "homeScore": 1,
      "awayScore": 3
    },
    {
      "id": "match_seed_13_02",
      "roundId": "round_seed_13",
      "date": "2026-01-20",
      "homeTeamId": "team_chelsea",
      "awayTeamId": "team_liverpool",
      "status": "finished",
      "homeScore": 1,
      "awayScore": 3
    },
    {
      "id": "match_seed_13_03",
      "roundId": "round_seed_13",
      "date": "2026-01-20",
      "homeTeamId": "team_manchester_city",
      "awayTeamId": "team_chelsea",
      "status": "finished",
      "homeScore": 0,
      "awayScore": 3
    },
    {
      "id": "match_seed_14_01",
      "roundId": "round_seed_14",
      "date": "2026-01-27",
      "homeTeamId": "team_chelsea",
      "awayTeamId": "team_manchester_city",
      "status": "finished",
      "homeScore": 2,
      "awayScore": 3
    },
    {
      "id": "match_seed_14_02",
      "roundId": "round_seed_14",
      "date": "2026-01-27",
      "homeTeamId": "team_manchester_city",
      "awayTeamId": "team_liverpool",
      "status": "finished",
      "homeScore": 4,
      "awayScore": 1
    },
    {
      "id": "match_seed_14_03",
      "roundId": "round_seed_14",
      "date": "2026-01-27",
      "homeTeamId": "team_liverpool",
      "awayTeamId": "team_chelsea",
      "status": "finished",
      "homeScore": 5,
      "awayScore": 2
    },
    {
      "id": "match_seed_15_01",
      "roundId": "round_seed_15",
      "date": "2026-03-10",
      "homeTeamId": "team_liverpool",
      "awayTeamId": "team_chelsea",
      "status": "finished",
      "homeScore": 2,
      "awayScore": 1
    },
    {
      "id": "match_seed_15_02",
      "roundId": "round_seed_15",
      "date": "2026-03-10",
      "homeTeamId": "team_chelsea",
      "awayTeamId": "team_manchester_city",
      "status": "finished",
      "homeScore": 0,
      "awayScore": 1
    },
    {
      "id": "match_seed_15_03",
      "roundId": "round_seed_15",
      "date": "2026-03-10",
      "homeTeamId": "team_manchester_city",
      "awayTeamId": "team_liverpool",
      "status": "finished",
      "homeScore": 1,
      "awayScore": 0
    }
  ],
  "events": []
};

function uid(prefix) {
  return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
}

function deepClone(value) {
  return JSON.parse(JSON.stringify(value));
}

function byId(arr, id) {
  return arr.find((item) => item.id === id);
}

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}


function normalizePersonName(value = '') {
  return String(value || '')
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function normalizeData(data) {
  const normalized = deepClone(defaultData);
  const source = data && typeof data === 'object' ? data : {};

  normalized.settings = { ...(source.settings || {}) };
  delete normalized.settings.defaultTeamLogo;
  normalized.settings.defaultPlayerImage = DEFAULT_PLAYER_IMAGE;

  normalized.teams = Array.isArray(source.teams)
    ? source.teams.map((team) => ({
        id: team.id || uid('team'),
        name: (team.name || 'Time sem nome').trim(),
        logo: team.logo || '',
        createdAt: team.createdAt || ''
      }))
    : [];

  normalized.players = Array.isArray(source.players)
    ? source.players.map((player) => ({
        id: player.id || uid('player'),
        name: (player.name || 'Jogador sem nome').trim(),
        teamId: player.teamId || '',
        photo: player.photo || '',
        seedStats: {
          goals: Number(player?.seedStats?.goals || 0),
          assists: Number(player?.seedStats?.assists || 0),
          yellows: Number(player?.seedStats?.yellows || 0),
          reds: Number(player?.seedStats?.reds || 0)
        },
        createdAt: player.createdAt || ''
      }))
    : [];

  normalized.rounds = Array.isArray(source.rounds)
    ? source.rounds.map((round) => ({
        id: round.id || uid('round'),
        title: (round.title || 'Rodada').trim(),
        date: round.date || '',
        status: round.status === 'finished' ? 'finished' : 'upcoming',
        createdAt: round.createdAt || ''
      }))
    : [];

  normalized.matches = Array.isArray(source.matches)
    ? source.matches.map((match) => ({
        id: match.id || uid('match'),
        roundId: match.roundId || '',
        date: match.date || '',
        homeTeamId: match.homeTeamId || '',
        awayTeamId: match.awayTeamId || '',
        status: match.status === 'finished' ? 'finished' : 'scheduled',
        homeScore: Number.isFinite(Number(match.homeScore)) ? Number(match.homeScore) : null,
        awayScore: Number.isFinite(Number(match.awayScore)) ? Number(match.awayScore) : null,
        createdAt: match.createdAt || ''
      }))
    : [];

  normalized.events = Array.isArray(source.events)
    ? source.events.map((event) => ({
        id: event.id || uid('event'),
        matchId: event.matchId || '',
        playerId: event.playerId || '',
        teamId: event.teamId || '',
        type: event.type || 'goal',
        quantity: Math.max(1, Number(event.quantity || 1)),
        createdAt: event.createdAt || ''
      }))
    : [];

  return normalized;
}


function hasMeaningfulData(data) {
  return Boolean(
    data &&
    (data.teams?.length || data.players?.length || data.rounds?.length || data.matches?.length || data.events?.length)
  );
}

function buildSeedPlayerMap() {
  const idMap = new Map();
  const nameMap = new Map();

  (INITIAL_SEED_DATA.players || []).forEach((player) => {
    const seedStats = deepClone(player.seedStats || {});
    idMap.set(player.id, seedStats);
    nameMap.set(normalizePersonName(player.name), seedStats);
  });

  return { idMap, nameMap };
}

function applySeedStatsToData(data) {
  const normalized = normalizeData(data);
  const { idMap, nameMap } = buildSeedPlayerMap();

  normalized.players = normalized.players.map((player) => {
    const matchedSeed = idMap.get(player.id) || nameMap.get(normalizePersonName(player.name)) || {};
    const currentSeed = player.seedStats || {};

    return {
      ...player,
      seedStats: {
        goals: Number(currentSeed.goals ?? matchedSeed.goals ?? 0),
        assists: Number(currentSeed.assists ?? matchedSeed.assists ?? 0),
        yellows: Number(currentSeed.yellows ?? matchedSeed.yellows ?? 0),
        reds: Number(currentSeed.reds ?? matchedSeed.reds ?? 0)
      }
    };
  });

  return normalized;
}

function shouldRefreshSeedData(data) {
  const version = data?.settings?.seedVersion || '';
  return version !== '2026-03-16-base-roster-v2';
}

function mergeSeedIntoExistingData(data) {
  const current = applySeedStatsToData(data || defaultData);
  const seeded = getInitialSeedData();
  const teamByName = new Map(current.teams.map((team) => [normalizePersonName(team.name), team]));
  const playerByName = new Map(current.players.map((player) => [normalizePersonName(player.name), player]));

  seeded.teams.forEach((team) => {
    if (!teamByName.has(normalizePersonName(team.name))) {
      current.teams.push(team);
      teamByName.set(normalizePersonName(team.name), team);
    }
  });

  seeded.players.forEach((seedPlayer) => {
    const key = normalizePersonName(seedPlayer.name);
    const existing = playerByName.get(key);
    if (existing) {
      if (!existing.teamId && seedPlayer.teamId) existing.teamId = seedPlayer.teamId;
      existing.seedStats = deepClone(seedPlayer.seedStats || existing.seedStats || {});
    } else {
      current.players.push(seedPlayer);
      playerByName.set(key, seedPlayer);
    }
  });

  current.settings = {
    ...(current.settings || {}),
    defaultPlayerImage: DEFAULT_PLAYER_IMAGE,
    seedVersion: '2026-03-16-base-roster-v2',
    updatedAt: new Date().toISOString()
  };

  return applySeedStatsToData(current);
}

function getInitialSeedData() {
  const seeded = normalizeData(INITIAL_SEED_DATA);
  const timestamp = new Date().toISOString();

  seeded.settings = {
    ...seeded.settings,
    defaultPlayerImage: DEFAULT_PLAYER_IMAGE,
    seedVersion: '2026-03-16-base-roster-v2',
    updatedAt: timestamp
  };

  seeded.teams = seeded.teams.map((team) => ({
    ...team,
    createdAt: team.createdAt || timestamp,
    updatedAt: team.updatedAt || timestamp
  }));

  seeded.players = seeded.players.map((player) => ({
    ...player,
    createdAt: player.createdAt || timestamp,
    updatedAt: player.updatedAt || timestamp
  }));

  seeded.rounds = seeded.rounds.map((round) => ({
    ...round,
    createdAt: round.createdAt || timestamp,
    updatedAt: round.updatedAt || timestamp
  }));

  seeded.matches = seeded.matches.map((match) => ({
    ...match,
    createdAt: match.createdAt || timestamp,
    updatedAt: match.updatedAt || timestamp
  }));

  seeded.events = seeded.events.map((event) => ({
    ...event,
    createdAt: event.createdAt || timestamp,
    updatedAt: event.updatedAt || timestamp
  }));

  return seeded;
}

async function hydrateFirebaseWithSeedData(seedData) {
  if (!appState.usingFirebase) return;

  const writes = [];
  seedData.teams.forEach((team) => writes.push(setDoc(COLLECTIONS.teams, team.id, team, false)));
  seedData.players.forEach((player) => writes.push(setDoc(COLLECTIONS.players, player.id, player, false)));
  seedData.rounds.forEach((round) => writes.push(setDoc(COLLECTIONS.rounds, round.id, round, false)));
  seedData.matches.forEach((match) => writes.push(setDoc(COLLECTIONS.matches, match.id, match, false)));
  seedData.events.forEach((item) => writes.push(setDoc(COLLECTIONS.events, item.id, item, false)));
  writes.push(setDoc(COLLECTIONS.settings, 'main', seedData.settings, true));

  await Promise.all(writes);
}

function formatDate(dateString) {
  if (!dateString) return 'Sem data';
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short'
  }).format(new Date(`${dateString}T12:00:00`));
}

function formatDateLong(dateString) {
  if (!dateString) return 'Sem data';
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric'
  }).format(new Date(`${dateString}T12:00:00`));
}

function setNotice(id, message, type = 'success') {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = message;
  el.className = `notice ${type}`;
}

function hideNotice(id) {
  const el = document.getElementById(id);
  if (el) {
    el.className = 'notice hidden';
    el.textContent = '';
  }
}

function canUseFirebase() {
  return Boolean(
    window.firebase &&
      FIREBASE_CONFIG.apiKey &&
      FIREBASE_CONFIG.projectId &&
      FIREBASE_CONFIG.authDomain
  );
}

async function initFirebase() {
  if (!canUseFirebase()) return null;

  if (!firebase.apps.length) {
    firebase.initializeApp(FIREBASE_CONFIG);
  }

  appState.firebase = {
    app: firebase.app(),
    auth: firebase.auth(),
    db: firebase.firestore(),
    storage: firebase.storage(),
    fieldValue: firebase.firestore.FieldValue,
    timestamp: firebase.firestore.FieldValue.serverTimestamp
  };
  appState.usingFirebase = true;

  return appState.firebase;
}

function loadLocalData() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      let normalized = applySeedStatsToData(JSON.parse(saved));
      if (hasMeaningfulData(normalized)) {
        if (shouldRefreshSeedData(normalized)) {
          normalized = mergeSeedIntoExistingData(normalized);
          localStorage.setItem(STORAGE_KEY, JSON.stringify(normalized));
        }
        return normalized;
      }
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  const seeded = mergeSeedIntoExistingData(getInitialSeedData());
  localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
  return seeded;
}

function persistLocalSnapshot() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(applySeedStatsToData(appState.data || defaultData)));
}

function collectionRef(name) {
  return appState.firebase.db.collection(name);
}

async function getCollectionDocs(name) {
  const snap = await collectionRef(name).get();
  return snap.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
}

function sanitizeForFirestore(data) {
  return JSON.parse(JSON.stringify(data));
}

async function loadFirebaseData() {
  const [teams, players, rounds, matches, events, settingsDocs] = await Promise.all([
    getCollectionDocs(COLLECTIONS.teams),
    getCollectionDocs(COLLECTIONS.players),
    getCollectionDocs(COLLECTIONS.rounds),
    getCollectionDocs(COLLECTIONS.matches),
    getCollectionDocs(COLLECTIONS.events),
    getCollectionDocs(COLLECTIONS.settings)
  ]);

  const settingsDoc = settingsDocs.find((item) => item.id === 'main') || {};

  appState.data = applySeedStatsToData({
    settings: settingsDoc,
    teams,
    players,
    rounds,
    matches,
    events
  });

  persistLocalSnapshot();
}

async function ensureFirebaseBaseDocs() {
  const settingsDoc = collectionRef(COLLECTIONS.settings).doc('main');
  const snap = await settingsDoc.get();
  if (!snap.exists) {
    await settingsDoc.set({
      defaultPlayerImage: DEFAULT_PLAYER_IMAGE,
      updatedAt: appState.firebase.timestamp()
    }, { merge: true });
  }
}

async function loadData() {
  try {
    await initFirebase();
    if (appState.usingFirebase) {
      await ensureFirebaseBaseDocs();
      await loadFirebaseData();

      if (!hasMeaningfulData(appState.data)) {
        const seeded = mergeSeedIntoExistingData(getInitialSeedData());
        appState.data = seeded;
        await hydrateFirebaseWithSeedData(seeded);
        persistLocalSnapshot();
      } else if (shouldRefreshSeedData(appState.data)) {
        appState.data = mergeSeedIntoExistingData(appState.data);
        await hydrateFirebaseWithSeedData(appState.data);
        persistLocalSnapshot();
      }

      return;
    }
  } catch (error) {
    console.error('Falha ao carregar Firebase:', error);
    appState.usingFirebase = false;
  }

  appState.data = loadLocalData();
}

async function ensureDataLoaded() {
  if (appState.dataLoaded) return;
  await loadData();
  appState.dataLoaded = true;
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}


function loadImageElement(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Não foi possível ler a imagem selecionada.'));
    };
    img.src = url;
  });
}

async function imageFileToDataUrl(file, options = {}) {
  const {
    maxWidth = 900,
    maxHeight = 900,
    quality = 0.86,
    preferredMimeType = 'image/webp',
    maxBytes = 320000
  } = options;

  if ((file.type || '').includes('svg')) {
    return fileToDataUrl(file);
  }

  const img = await loadImageElement(file);
  let ratio = Math.min(maxWidth / img.width, maxHeight / img.height, 1);
  let width = Math.max(1, Math.round(img.width * ratio));
  let height = Math.max(1, Math.round(img.height * ratio));

  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  const render = (w, h) => {
    canvas.width = w;
    canvas.height = h;
    ctx.clearRect(0, 0, w, h);
    ctx.drawImage(img, 0, 0, w, h);
  };

  render(width, height);

  const mimeCandidates = [];
  if (preferredMimeType) mimeCandidates.push(preferredMimeType);
  if ((file.type || '').includes('png') || (file.type || '').includes('webp')) {
    mimeCandidates.push('image/webp');
    mimeCandidates.push('image/png');
  } else {
    mimeCandidates.push('image/webp');
    mimeCandidates.push('image/jpeg');
  }

  let mimeType = [...new Set(mimeCandidates)].find(Boolean) || 'image/webp';
  let currentQuality = quality;
  let dataUrl = canvas.toDataURL(mimeType, currentQuality);

  while (dataUrl.length > maxBytes && currentQuality > 0.5) {
    currentQuality -= 0.08;
    dataUrl = canvas.toDataURL(mimeType, currentQuality);
  }

  while (dataUrl.length > maxBytes && width > 240 && height > 240) {
    width = Math.max(240, Math.round(width * 0.86));
    height = Math.max(240, Math.round(height * 0.86));
    render(width, height);
    currentQuality = Math.min(currentQuality, 0.76);
    dataUrl = canvas.toDataURL(mimeType, currentQuality);

    while (dataUrl.length > maxBytes && currentQuality > 0.5) {
      currentQuality -= 0.06;
      dataUrl = canvas.toDataURL(mimeType, currentQuality);
    }
  }

  return dataUrl;
}

function isLikelyInlineImage(url = '') {
  return typeof url === 'string' && url.startsWith('data:image/');
}

function humanizeFirebaseError(error, context = 'operação') {
  const code = error?.code || '';
  const message = error?.message || '';

  if (code.includes('storage/unauthorized') || code.includes('permission-denied')) {
    return `Sem permissão no Firebase para concluir ${context}. Confira as regras do Storage/Firestore.`;
  }

  if (code.includes('storage/invalid-default-bucket') || code.includes('storage/bucket-not-found')) {
    return 'O bucket do Firebase Storage não está configurado corretamente.';
  }

  if (code.includes('storage/canceled')) {
    return 'O upload da imagem foi cancelado.';
  }

  if (code.includes('storage/retry-limit-exceeded') || code.includes('network-request-failed')) {
    return 'Falha de conexão ao enviar a imagem. Tente novamente.';
  }

  if (code.includes('auth/')) {
    return message || 'Sua sessão do Firebase expirou. Entre novamente.';
  }

  return message || `Não foi possível concluir ${context}.`;
}

function getStorageBucketCandidates() {
  const configuredBucket = (FIREBASE_CONFIG.storageBucket || '').replace(/^gs:\/\//, '');
  const projectBucket = FIREBASE_CONFIG.projectId ? `${FIREBASE_CONFIG.projectId}.appspot.com` : '';
  const candidates = [
    projectBucket ? `gs://${projectBucket}` : null,
    configuredBucket ? `gs://${configuredBucket}` : null,
    null
  ];

  return [...new Set(candidates.filter((value, index) => index === 0 || value))];
}

function withTimeout(promise, ms, message) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(message)), ms);
    Promise.resolve(promise)
      .then((value) => {
        clearTimeout(timer);
        resolve(value);
      })
      .catch((error) => {
        clearTimeout(timer);
        reject(error);
      });
  });
}

function uploadTaskToPromise(task) {
  return new Promise((resolve, reject) => {
    task.on(
      'state_changed',
      null,
      (error) => reject(error),
      () => resolve(task.snapshot)
    );
  });
}

async function uploadImage(file, folder) {
  if (!file) return '';

  const isLogo = folder === 'team-logos';
  return imageFileToDataUrl(file, {
    maxWidth: isLogo ? 512 : 900,
    maxHeight: isLogo ? 512 : 900,
    quality: isLogo ? 0.92 : 0.84,
    preferredMimeType: isLogo ? 'image/webp' : 'image/webp',
    maxBytes: isLogo ? 220000 : 320000
  });
}

async function withAdminSubmit(formElement, pendingLabel, action) {
  const submitButton = formElement?.querySelector('button[type="submit"]');
  const originalLabel = submitButton?.textContent || pendingLabel;

  try {
    if (submitButton) {
      submitButton.disabled = true;
      submitButton.textContent = pendingLabel;
    }

    hideNotice('admin-notice');
    await action();
  } catch (error) {
    console.error(error);
    showAdminMessage(humanizeFirebaseError(error), 'error');
  } finally {
    if (submitButton) {
      submitButton.disabled = false;
      submitButton.textContent = originalLabel;
    }
  }
}

function getSettings() {
  return { defaultPlayerImage: DEFAULT_PLAYER_IMAGE, ...(appState.data?.settings || {}) };
}

function getPlayerPhoto(player) {
  return player?.photo || DEFAULT_PLAYER_IMAGE;
}

function getTeamLogo(team) {
  return team?.logo || '';
}

function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean).slice(0, 2);
  if (!parts.length) return '?';
  return parts.map((part) => part[0]?.toUpperCase() || '').join('');
}

function renderTeamIdentity(team, size = 'sm') {
  const className = size === 'lg' ? 'team-badge team-badge-lg' : 'team-badge';
  const logo = getTeamLogo(team);
  if (logo) {
    return `<img class="${className}" src="${escapeHtml(logo)}" alt="${escapeHtml(team?.name || 'Time')}">`;
  }
  return `<div class="${className} team-badge-fallback" aria-label="${escapeHtml(team?.name || 'Time')}">${escapeHtml(getInitials(team?.name || 'Time'))}</div>`;
}

function getFinishedMatches() {
  return appState.data.matches.filter((match) => match.status === 'finished');
}

function getUpcomingRounds() {
  return appState.data.rounds
    .filter((round) => round.status === 'upcoming')
    .sort((a, b) => (a.date || '').localeCompare(b.date || ''));
}

function getNextRound() {
  return getUpcomingRounds()[0] || null;
}

function matchesByRound(roundId) {
  return appState.data.matches
    .filter((match) => match.roundId === roundId)
    .sort((a, b) => (a.date || '').localeCompare(b.date || ''));
}

function getPlayerStats() {
  return appState.data.players.map((player) => {
    const events = appState.data.events.filter((event) => event.playerId === player.id);
    const team = byId(appState.data.teams, player.teamId);
    const seed = player.seedStats || {};

    const countByType = (type) => events
      .filter((event) => event.type === type)
      .reduce((sum, event) => sum + Math.max(1, Number(event.quantity || 1)), 0);

    const goals = Number(seed.goals || 0) + countByType('goal');
    const assists = Number(seed.assists || 0) + countByType('assist');
    const yellows = Number(seed.yellows || 0) + countByType('yellow_card');
    const reds = Number(seed.reds || 0) + countByType('red_card');

    return {
      ...player,
      team,
      goals,
      assists,
      yellows,
      reds,
      totalCards: yellows + reds
    };
  });
}

function getStandings() {
  const table = appState.data.teams.map((team) => ({
    id: team.id,
    name: team.name,
    logo: getTeamLogo(team),
    played: 0,
    wins: 0,
    draws: 0,
    losses: 0,
    goalsFor: 0,
    goalsAgainst: 0,
    goalDiff: 0,
    points: 0,
    yellows: 0,
    reds: 0,
    cards: 0,
    form: []
  }));

  const finished = getFinishedMatches().sort((a, b) => (a.date || '').localeCompare(b.date || ''));

  finished.forEach((match) => {
    const home = byId(table, match.homeTeamId);
    const away = byId(table, match.awayTeamId);
    if (!home || !away) return;

    const homeScore = Number(match.homeScore || 0);
    const awayScore = Number(match.awayScore || 0);

    home.played += 1;
    away.played += 1;

    home.goalsFor += homeScore;
    home.goalsAgainst += awayScore;
    away.goalsFor += awayScore;
    away.goalsAgainst += homeScore;

    if (homeScore > awayScore) {
      home.wins += 1;
      home.points += 3;
      away.losses += 1;
      home.form.push('V');
      away.form.push('D');
    } else if (awayScore > homeScore) {
      away.wins += 1;
      away.points += 3;
      home.losses += 1;
      home.form.push('D');
      away.form.push('V');
    } else {
      home.draws += 1;
      away.draws += 1;
      home.points += 1;
      away.points += 1;
      home.form.push('E');
      away.form.push('E');
    }
  });

  appState.data.players.forEach((player) => {
    const team = byId(table, player.teamId);
    if (!team) return;

    team.yellows += Number(player?.seedStats?.yellows || 0);
    team.reds += Number(player?.seedStats?.reds || 0);
  });

  appState.data.events.forEach((event) => {
    const team = byId(table, event.teamId);
    if (!team) return;

    const qty = Math.max(1, Number(event.quantity || 1));

    if (event.type === 'yellow_card') {
      team.yellows += qty;
    }

    if (event.type === 'red_card') {
      team.reds += qty;
    }
  });

  table.forEach((team) => {
    team.goalDiff = team.goalsFor - team.goalsAgainst;
    team.cards = team.yellows + team.reds;
    team.form = team.form.slice(-3);
  });

  return table.sort(
    (a, b) =>
      b.points - a.points ||
      b.wins - a.wins ||
      b.goalDiff - a.goalDiff ||
      b.goalsFor - a.goalsFor ||
      a.cards - b.cards ||
      a.name.localeCompare(b.name, 'pt-BR')
  );
}

function rankingPositions(sortedValues, key) {
  let last = null;
  let pos = 0;

  return sortedValues.map((item, index) => {
    if (item[key] !== last) {
      pos = index + 1;
      last = item[key];
    }
    return pos;
  });
}

function renderEmptyState(message = 'Sem dados.') {
  return `<div class="empty">${escapeHtml(message)}</div>`;
}

function renderDashboardList(targetId, players, metric, limit = 5, cardsMode = false) {
  const el = document.getElementById(targetId);
  if (!el) return;

  const list = players.slice(0, limit);
  if (!list.length) {
    el.innerHTML = renderEmptyState();
    return;
  }

  const positions = rankingPositions(list, metric);
  el.innerHTML = `
    <div class="stats-list">
      ${list
        .map(
          (player, index) => `
            <article class="stat-row premium-row">
              <div class="stat-rank">${positions[index]}</div>
              <img class="player-photo" src="${escapeHtml(getPlayerPhoto(player))}" alt="${escapeHtml(player.name)}">
              <div class="player-meta">
                <div class="player-name">${escapeHtml(player.name)}</div>
                <div class="team-line">
                  ${renderTeamIdentity(player.team)}
                  <span>${escapeHtml(player.team?.name || 'Sem time')}</span>
                </div>
              </div>
              ${
                cardsMode
                  ? `<div class="card-stats"><small><span class="card-icon yellow"></span>${player.yellows}</small><small><span class="card-icon red"></span>${player.reds}</small><div class="stat-value">${player.totalCards}</div></div>`
                  : `<div class="stat-value">${player[metric]}</div>`
              }
            </article>`
        )
        .join('')}
    </div>`;
}

function renderFullRanking(targetId, items, metric, label) {
  const el = document.getElementById(targetId);
  if (!el) return;

  if (!items.length) {
    el.innerHTML = renderEmptyState('Nenhum ranking disponível ainda.');
    return;
  }

  const positions = rankingPositions(items, metric);
  const isCompactRankingPage = ['artilheiros-content', 'assistencias-content'].includes(targetId);
  const headerClass = isCompactRankingPage ? 'header-row ranking-header' : 'header-row';
  const rowClass = isCompactRankingPage ? 'full-row ranking-row premium-row' : 'full-row premium-row';

  el.innerHTML = `
    <div class="${headerClass}">
      <div>#</div>
      <div>Jogador</div>
      <div>${escapeHtml(label)}</div>
    </div>
    <div class="full-list">
      ${items
        .map(
          (item, index) => `
            <article class="${rowClass}">
              <div class="stat-rank">${positions[index]}</div>
              <div class="player-block">
                <img class="player-photo" src="${escapeHtml(getPlayerPhoto(item))}" alt="${escapeHtml(item.name)}">
                <div class="player-meta">
                  <div class="player-name">${escapeHtml(item.name)}</div>
                  <div class="team-line">
                    ${renderTeamIdentity(item.team)}
                    <span>${escapeHtml(item.team?.name || 'Sem time')}</span>
                  </div>
                </div>
              </div>
              <div class="stat-value">${item[metric]}</div>
            </article>`
        )
        .join('')}
    </div>`;
}

function renderDashboardGoalsAssists() {
  const el = document.getElementById('dashboard-gols-assistencias');
  if (!el) return;

  const stats = getPlayerStats();
  const scorers = [...stats]
    .sort((a, b) => b.goals - a.goals || a.name.localeCompare(b.name, 'pt-BR'))
    .slice(0, 3);
  const assists = [...stats]
    .sort((a, b) => b.assists - a.assists || a.name.localeCompare(b.name, 'pt-BR'))
    .slice(0, 3);

  const renderMini = (title, items, metric, href) => `
    <a class="mini-stat-card" href="${href}">
      <div class="mini-stat-head">
        <strong>${title}</strong>
        <span>Ver mais</span>
      </div>
      ${items.length ? items.map((item, index) => `
        <div class="mini-stat-row">
          <span class="mini-rank">${index + 1}</span>
          <span class="mini-name">${escapeHtml(item.name)}</span>
          <strong>${Number(item[metric] || 0)}</strong>
        </div>
      `).join('') : '<div class="empty">Sem dados.</div>'}
    </a>`;

  el.innerHTML = `
    <div class="dashboard-split-stats">
      ${renderMini('Artilheiros', scorers, 'goals', 'artilheiros.html')}
      ${renderMini('Assistências', assists, 'assists', 'assistencias.html')}
    </div>`;
}

function renderCardsPage() {
  const el = document.getElementById('cartoes-content');
  if (!el) return;

  const list = getPlayerStats().sort(
    (a, b) =>
      b.totalCards - a.totalCards ||
      b.yellows - a.yellows ||
      b.reds - a.reds ||
      a.name.localeCompare(b.name, 'pt-BR')
  );

  if (!list.length) {
    el.innerHTML = renderEmptyState('Nenhum cartão registrado ainda.');
    return;
  }

  const positions = rankingPositions(list, 'totalCards');
  const mode = appState.cardFilter;
  const label = mode === 'amarelo' ? 'Amarelos' : mode === 'vermelho' ? 'Vermelhos' : 'Total';

  el.innerHTML = `
    <div class="header-row">
      <div>#</div>
      <div>Jogador</div>
      <div>${label}</div>
    </div>
    <div class="full-list">
      ${list
        .map(
          (item, index) => `
            <article class="full-row premium-row">
              <div class="stat-rank">${positions[index]}</div>
              <div class="player-block">
                <img class="player-photo" src="${escapeHtml(getPlayerPhoto(item))}" alt="${escapeHtml(item.name)}">
                <div class="player-meta">
                  <div class="player-name">${escapeHtml(item.name)}</div>
                  <div class="team-line">
                    ${renderTeamIdentity(item.team)}
                    <span>${escapeHtml(item.team?.name || 'Sem time')}</span>
                  </div>
                </div>
              </div>
              <div class="cards-value-group">
                ${mode !== 'vermelho' ? `<div class="cards-chip"><span class="card-icon yellow"></span>${item.yellows}</div>` : ''}
                ${mode !== 'amarelo' ? `<div class="cards-chip"><span class="card-icon red"></span>${item.reds}</div>` : ''}
                <div class="cards-total">${mode === 'amarelo' ? item.yellows : mode === 'vermelho' ? item.reds : item.totalCards}</div>
              </div>
            </article>`
        )
        .join('')}
    </div>`;
}

function renderStandings() {
  const el = document.getElementById('classificacao-content');
  if (!el) return;

  const table = getStandings();
  if (!table.length) {
    el.innerHTML = renderEmptyState('Nenhuma classificação disponível.');
    return;
  }

  if (appState.tableView === 'forma') {
    el.innerHTML = `
      <div class="table-wrap premium-table-wrap">
        <table class="standings-table">
          <thead>
            <tr>
              <th>Pos</th>
              <th>Time</th>
              <th>Pts</th>
              <th>Últimos jogos</th>
            </tr>
          </thead>
          <tbody>
            ${table
              .map(
                (team, index) => `
                  <tr>
                    <td><div class="rank-box">${index + 1}</div></td>
                    <td>
                      <div class="team-cell">
                        ${renderTeamIdentity(team, 'lg')}
                        <strong>${escapeHtml(team.name)}</strong>
                      </div>
                    </td>
                    <td>${team.points}</td>
                    <td>
                      <div class="form-pills">
                        ${team.form.length ? team.form.map((result) => `<span class="form-pill ${result}">${result}</span>`).join('') : '<span class="muted">—</span>'}
                      </div>
                    </td>
                  </tr>`
              )
              .join('')}
          </tbody>
        </table>
      </div>`;
    return;
  }

  el.innerHTML = `
    <div class="table-wrap premium-table-wrap">
      <table class="standings-table">
        <thead>
          <tr>
            <th>Pos</th>
            <th>Time</th>
            <th>Pts</th>
            <th>J</th>
            <th>V</th>
            <th>E</th>
            <th>D</th>
            <th>GP</th>
            <th>GC</th>
            <th>SG</th>
            <th>CA</th>
            <th>CV</th>
            <th>Cartões</th>
          </tr>
        </thead>
        <tbody>
          ${table
            .map(
              (team, index) => `
                <tr>
                  <td><div class="rank-box">${index + 1}</div></td>
                  <td>
                    <div class="team-cell">
                      ${renderTeamIdentity(team, 'lg')}
                      <strong>${escapeHtml(team.name)}</strong>
                    </div>
                  </td>
                  <td><strong>${team.points}</strong></td>
                  <td>${team.played}</td>
                  <td>${team.wins}</td>
                  <td>${team.draws}</td>
                  <td>${team.losses}</td>
                  <td>${team.goalsFor}</td>
                  <td>${team.goalsAgainst}</td>
                  <td>${team.goalDiff}</td>
                  <td>${team.yellows}</td>
                  <td>${team.reds}</td>
                  <td>${team.cards}</td>
                </tr>`
            )
            .join('')}
        </tbody>
      </table>
    </div>`;
}

function renderDashboardStandings() {
  const el = document.getElementById('dashboard-classificacao');
  if (!el) return;

  const table = getStandings().slice(0, 6);
  if (!table.length) {
    el.innerHTML = renderEmptyState('Nenhum time cadastrado ainda.');
    return;
  }

  el.innerHTML = `
    <div class="table-wrap premium-table-wrap compact">
      <table class="standings-table">
        <thead>
          <tr>
            <th>Pos</th>
            <th>Time</th>
            <th>Pts</th>
          </tr>
        </thead>
        <tbody>
          ${table
            .map(
              (team, index) => `
                <tr>
                  <td>${index + 1}</td>
                  <td>
                    <div class="team-cell">
                      ${renderTeamIdentity(team, 'lg')}
                      <strong>${escapeHtml(team.name)}</strong>
                    </div>
                  </td>
                  <td><strong>${team.points}</strong></td>
                </tr>`
            )
            .join('')}
        </tbody>
      </table>
    </div>`;
}

function matchCard(match, showScore = true) {
  const home = byId(appState.data.teams, match.homeTeamId);
  const away = byId(appState.data.teams, match.awayTeamId);
  const score = showScore ? `${match.homeScore ?? 0} - ${match.awayScore ?? 0}` : 'vs';
  const status = match.status === 'finished' ? 'FT' : formatDate(match.date);

  return `
    <article class="match-card premium-row">
      <div class="match-row">
        <div class="match-side home">
          <span>${escapeHtml(home?.name || 'Time')}</span>
          ${renderTeamIdentity(home, 'lg')}
        </div>
        <div class="score-box">
          <div class="score-main">${score}</div>
          <div class="score-status">${status}</div>
        </div>
        <div class="match-side away">
          ${renderTeamIdentity(away, 'lg')}
          <span>${escapeHtml(away?.name || 'Time')}</span>
        </div>
      </div>
    </article>`;
}

function renderRoundsBlock(targetId, rounds, mode = 'past') {
  const el = document.getElementById(targetId);
  if (!el) return;

  if (!rounds.length) {
    el.innerHTML = renderEmptyState('Nada por aqui ainda.');
    return;
  }

  el.innerHTML = rounds
    .map((round) => {
      const roundMatches = matchesByRound(round.id).filter((match) =>
        mode === 'past' ? match.status === 'finished' : match.status !== 'finished'
      );

      return `
        <section class="match-list round-block">
          <div class="match-date">${escapeHtml(round.title)} • ${formatDateLong(round.date)}</div>
          ${roundMatches.length ? roundMatches.map((match) => matchCard(match, mode === 'past')).join('') : renderEmptyState('Sem jogos nesta rodada.')}
        </section>`;
    })
    .join('');
}

function renderDashboardRounds() {
  const pastRounds = [...appState.data.rounds]
    .filter((round) => round.status === 'finished')
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    .slice(0, 1);

  const nextRound = getNextRound();
  renderRoundsBlock('dashboard-rodadas-anteriores', pastRounds, 'past');
  renderRoundsBlock('dashboard-proxima-rodada', nextRound ? [nextRound] : [], 'next');
}

function populatePublicPages() {
  const stats = getPlayerStats();
  const topScorers = [...stats].sort((a, b) => b.goals - a.goals || a.name.localeCompare(b.name, 'pt-BR'));
  const topAssists = [...stats].sort((a, b) => b.assists - a.assists || a.name.localeCompare(b.name, 'pt-BR'));
  const topCards = [...stats].sort(
    (a, b) =>
      b.totalCards - a.totalCards ||
      b.yellows - a.yellows ||
      a.name.localeCompare(b.name, 'pt-BR')
  );

  renderDashboardStandings();
  renderDashboardGoalsAssists();
  renderDashboardList('dashboard-artilheiros', topScorers, 'goals');
  renderDashboardList('dashboard-assistencias', topAssists, 'assists');
  renderDashboardList('dashboard-cartoes', topCards, 'totalCards', 5, true);
  renderDashboardRounds();

  renderStandings();
  renderFullRanking('artilheiros-content', topScorers, 'goals', 'Gols');
  renderFullRanking('assistencias-content', topAssists, 'assists', 'Assistências');
  renderCardsPage();

  const finishedRounds = [...appState.data.rounds]
    .filter((round) => round.status === 'finished')
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''));

  const nextRound = getNextRound();
  renderRoundsBlock('rodadas-passadas', finishedRounds, 'past');
  renderRoundsBlock('rodadas-futuras', nextRound ? [nextRound] : [], 'next');
}

function isLocalAdmin() {
  return localStorage.getItem(AUTH_KEY) === 'true';
}

function setLocalAdmin(value) {
  localStorage.setItem(AUTH_KEY, value ? 'true' : 'false');
}

async function loginAdmin(email, password) {
  if (!appState.usingFirebase) {
    throw new Error('Firebase não está disponível.');
  }

  await appState.firebase.auth.signInWithEmailAndPassword(email, password);
  appState.authUser = appState.firebase.auth.currentUser;
  setLocalAdmin(true);
}

async function logoutAdmin() {
  if (appState.usingFirebase) {
    await appState.firebase.auth.signOut();
  }
  appState.authUser = null;
  setLocalAdmin(false);
}

function isAdminLogged() {
  return appState.usingFirebase ? Boolean(appState.firebase?.auth.currentUser) : isLocalAdmin();
}

function teamOptions(selected = '') {
  return [...appState.data.teams]
    .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))
    .map((team) => `<option value="${team.id}" ${team.id === selected ? 'selected' : ''}>${escapeHtml(team.name)}</option>`)
    .join('');
}

function roundOptions(selected = '') {
  return [...appState.data.rounds]
    .sort((a, b) => (a.date || '').localeCompare(b.date || ''))
    .map((round) => `<option value="${round.id}" ${round.id === selected ? 'selected' : ''}>${escapeHtml(round.title)}</option>`)
    .join('');
}

function matchOptions(selected = '') {
  return [...appState.data.matches]
    .sort((a, b) => (b.date || '').localeCompare(a.date || ''))
    .map((match) => {
      const home = byId(appState.data.teams, match.homeTeamId);
      const away = byId(appState.data.teams, match.awayTeamId);
      return `<option value="${match.id}" ${match.id === selected ? 'selected' : ''}>${escapeHtml(home?.name || '')} x ${escapeHtml(away?.name || '')} • ${formatDateLong(match.date)}</option>`;
    })
    .join('');
}

function playerOptions(selected = '') {
  return [...appState.data.players]
    .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))
    .map((player) => `<option value="${player.id}" ${player.id === selected ? 'selected' : ''}>${escapeHtml(player.name)}</option>`)
    .join('');
}

function fillAdminSelects() {
  ['player-team', 'match-home', 'match-away', 'event-team', 'match-editor-home', 'match-editor-away'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.innerHTML = `<option value="">Selecione</option>${teamOptions(el.value)}`;
    }
  });

  ['match-round', 'match-editor-round'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.innerHTML = `<option value="">Selecione</option>${roundOptions(el.value)}`;
    }
  });

  ['result-match', 'event-match', 'match-editor-picker'].forEach((id) => {
    const el = document.getElementById(id);
    if (el) {
      const prefix = id === 'match-editor-picker'
        ? '<option value="">Nova partida</option>'
        : '<option value="">Selecione</option>';
      el.innerHTML = `${prefix}${matchOptions(el.value)}`;
    }
  });

  const eventPlayer = document.getElementById('event-player');
  if (eventPlayer) {
    eventPlayer.innerHTML = `<option value="">Selecione</option>${playerOptions(eventPlayer.value)}`;
  }
}

function renderAdminOverview() {
  const el = document.getElementById('admin-overview');
  if (!el) return;

  const standings = getStandings();
  const nextRound = getNextRound();
  const cards = [
    { value: appState.data.teams.length, label: 'times cadastrados' },
    { value: appState.data.players.length, label: 'jogadores' },
    { value: appState.data.rounds.length, label: 'rodadas' },
    { value: getFinishedMatches().length, label: 'partidas finalizadas' },
    { value: appState.data.events.length, label: 'eventos' },
    { value: nextRound ? nextRound.title : 'Nenhuma', label: 'próxima rodada' }
  ];

  el.innerHTML = `
    <div class="overview-grid">
      ${cards
        .map(
          (card) => `
            <article class="overview-card">
              <strong>${escapeHtml(String(card.value))}</strong>
              <span>${escapeHtml(card.label)}</span>
            </article>`
        )
        .join('')}
    </div>
    <div class="table-wrap premium-table-wrap" style="margin-top: 18px;">
      <table class="list-table">
        <thead>
          <tr>
            <th>Pos</th>
            <th>Time</th>
            <th>Pontos</th>
          </tr>
        </thead>
        <tbody>
          ${
            standings.length
              ? standings
                  .map(
                    (team, index) => `
                      <tr>
                        <td>${index + 1}</td>
                        <td>
                          <span class="item-chip">
                            ${renderTeamIdentity(team)}
                            ${escapeHtml(team.name)}
                          </span>
                        </td>
                        <td>${team.points}</td>
                      </tr>`
                  )
                  .join('')
              : `<tr><td colspan="3">Nenhum dado disponível.</td></tr>`
          }
        </tbody>
      </table>
    </div>`;
}

function renderTeamsAdmin() {
  const el = document.getElementById('teams-list');
  if (!el) return;

  if (!appState.data.teams.length) {
    el.innerHTML = renderEmptyState('Nenhum time cadastrado.');
    return;
  }

  el.innerHTML = `
    <div class="table-wrap premium-table-wrap">
      <table class="list-table">
        <thead>
          <tr>
            <th>Time</th>
            <th>Jogadores</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          ${appState.data.teams
            .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))
            .map(
              (team) => `
                <tr>
                  <td>
                    <span class="item-chip">
                      ${renderTeamIdentity(team)}
                      ${escapeHtml(team.name)}
                    </span>
                  </td>
                  <td>${appState.data.players.filter((player) => player.teamId === team.id).length}</td>
                  <td>
                    <div class="inline-actions">
                      <button class="btn btn-soft btn-sm" data-edit-team="${team.id}">Editar</button>
                      <button class="btn btn-danger btn-sm" data-delete-team="${team.id}">Excluir</button>
                    </div>
                  </td>
                </tr>`
            )
            .join('')}
        </tbody>
      </table>
    </div>`;
}

function renderPlayersAdmin() {
  const el = document.getElementById('players-list');
  if (!el) return;

  if (!appState.data.players.length) {
    el.innerHTML = renderEmptyState('Nenhum jogador cadastrado.');
    return;
  }

  el.innerHTML = `
    <div class="table-wrap premium-table-wrap">
      <table class="list-table">
        <thead>
          <tr>
            <th>Jogador</th>
            <th>Time</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          ${appState.data.players
            .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'))
            .map((player) => {
              const team = byId(appState.data.teams, player.teamId);
              return `
                <tr>
                  <td>
                    <span class="item-chip">
                      <img src="${escapeHtml(getPlayerPhoto(player))}" alt="${escapeHtml(player.name)}">
                      ${escapeHtml(player.name)}
                    </span>
                  </td>
                  <td>
                    <span class="item-chip">
                      ${renderTeamIdentity(team)}
                      ${escapeHtml(team?.name || 'Sem time')}
                    </span>
                  </td>
                  <td>
                    <div class="inline-actions">
                      <button class="btn btn-soft btn-sm" data-edit-player="${player.id}">Editar</button>
                      <button class="btn btn-danger btn-sm" data-delete-player="${player.id}">Excluir</button>
                    </div>
                  </td>
                </tr>`;
            })
            .join('')}
        </tbody>
      </table>
    </div>`;
}

function renderRoundsAdmin() {
  const el = document.getElementById('rounds-list');
  if (!el) return;

  if (!appState.data.rounds.length) {
    el.innerHTML = renderEmptyState('Nenhuma rodada cadastrada.');
    return;
  }

  const sortedRounds = [...appState.data.rounds].sort((a, b) => (a.date || '').localeCompare(b.date || ''));
  el.innerHTML = sortedRounds
    .map(
      (round) => `
        <article class="panel admin-round-panel">
          <div class="panel-head">
            <div>
              <h2>${escapeHtml(round.title)}</h2>
              <div class="muted">${formatDateLong(round.date)} • ${round.status === 'upcoming' ? 'próxima rodada' : 'finalizada'}</div>
            </div>
            <div class="inline-actions">
              <button class="btn btn-soft btn-sm" data-edit-round="${round.id}">Editar rodada</button>
              <button class="btn btn-danger btn-sm" data-delete-round="${round.id}">Excluir rodada</button>
            </div>
          </div>
          <div class="table-wrap premium-table-wrap compact">
            <table class="list-table">
              <thead>
                <tr>
                  <th>Jogo</th>
                  <th>Status</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                ${
                  matchesByRound(round.id)
                    .map((match) => {
                      const home = byId(appState.data.teams, match.homeTeamId);
                      const away = byId(appState.data.teams, match.awayTeamId);
                      return `
                        <tr>
                          <td>${escapeHtml(home?.name || '')} x ${escapeHtml(away?.name || '')}</td>
                          <td>${match.status === 'finished' ? `${match.homeScore} x ${match.awayScore}` : 'Agendado'}</td>
                          <td>
                            <div class="inline-actions">
                              <button class="btn btn-soft btn-sm" data-edit-match="${match.id}">Editar jogo</button>
                              <button class="btn btn-danger btn-sm" data-delete-match="${match.id}">Excluir jogo</button>
                            </div>
                          </td>
                        </tr>`;
                    })
                    .join('') || '<tr><td colspan="3">Sem jogos</td></tr>'
                }
              </tbody>
            </table>
          </div>
        </article>`
    )
    .join('');
}

function renderEventsAdmin() {
  const el = document.getElementById('events-list');
  if (!el) return;

  if (!appState.data.events.length) {
    el.innerHTML = renderEmptyState('Nenhum evento cadastrado.');
    return;
  }

  const labelMap = {
    goal: 'Gol',
    assist: 'Assistência',
    yellow_card: 'Amarelo',
    red_card: 'Vermelho'
  };

  el.innerHTML = `
    <div class="table-wrap premium-table-wrap">
      <table class="list-table">
        <thead>
          <tr>
            <th>Evento</th>
            <th>Partida</th>
            <th>Ação</th>
          </tr>
        </thead>
        <tbody>
          ${appState.data.events
            .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''))
            .map((event) => {
              const player = byId(appState.data.players, event.playerId);
              const team = byId(appState.data.teams, event.teamId);
              const match = byId(appState.data.matches, event.matchId);
              const home = match ? byId(appState.data.teams, match.homeTeamId) : null;
              const away = match ? byId(appState.data.teams, match.awayTeamId) : null;

              return `
                <tr>
                  <td>${labelMap[event.type] || 'Evento'}${Number(event.quantity || 1) > 1 ? ` x${Number(event.quantity || 1)}` : ''} • ${escapeHtml(player?.name || 'Jogador')} (${escapeHtml(team?.name || 'Time')})</td>
                  <td>${escapeHtml(home?.name || '')} x ${escapeHtml(away?.name || '')}</td>
                  <td><button class="btn btn-danger btn-sm" data-delete-event="${event.id}">Excluir</button></td>
                </tr>`;
            })
            .join('')}
        </tbody>
      </table>
    </div>`;
}

function renderSettingsPreview() {
  const el = document.getElementById('settings-preview');
  if (!el) return;

  el.innerHTML = `
    <div class="section-grid settings-grid">
      <div class="admin-note">
        <div class="muted">Imagem padrão do jogador</div>
        <div class="settings-lockup">
          <img src="${escapeHtml(DEFAULT_PLAYER_IMAGE)}" alt="Padrão jogador" class="settings-preview-img settings-preview-player">
          <div>
            <strong>Definida no código</strong>
            <div class="muted">Usada automaticamente quando o jogador não possui foto cadastrada.</div>
          </div>
        </div>
      </div>
      <div class="admin-note">
        <div class="muted">Clubes sem foto genérica</div>
        <div class="settings-lockup">
          <div class="team-badge team-badge-lg team-badge-fallback">CL</div>
          <div>
            <strong>Sem placeholder de imagem</strong>
            <div class="muted">Quando um clube não tiver escudo, o sistema exibe apenas uma badge tipográfica.</div>
          </div>
        </div>
      </div>
    </div>`;
}

function refreshAdmin() {
  fillAdminSelects();
  renderAdminOverview();
  renderTeamsAdmin();
  renderPlayersAdmin();
  renderRoundsAdmin();
  renderMatchCenterPanel();
  renderSettingsPreview();
}

function showAdminView(view) {
  appState.adminView = view;

  document.querySelectorAll('.admin-menu button[data-admin-view]').forEach((button) => {
    button.classList.toggle('active', button.dataset.adminView === view);
  });

  document.querySelectorAll('.admin-section').forEach((section) => {
    section.classList.toggle('hidden', section.dataset.adminSection !== view);
  });
}

async function syncFirestoreSnapshot() {
  if (!appState.usingFirebase) return;
  await loadFirebaseData();
}

async function openAdmin() {
  await ensureDataLoaded();
  await syncFirestoreSnapshot();
  document.getElementById('admin-login')?.classList.add('hidden');
  document.getElementById('admin-app')?.classList.remove('hidden');
  refreshAdmin();
}

function closeAdmin() {
  document.getElementById('admin-login')?.classList.remove('hidden');
  document.getElementById('admin-app')?.classList.add('hidden');
}

async function setDoc(collectionName, id, data, merge = true) {
  if (appState.usingFirebase) {
    await collectionRef(collectionName).doc(id).set(sanitizeForFirestore(data), { merge });
  }
}

async function deleteDoc(collectionName, id) {
  if (appState.usingFirebase) {
    await collectionRef(collectionName).doc(id).delete();
  }
}

async function saveSettings() {
  const payload = {
    ...getSettings(),
    defaultPlayerImage: DEFAULT_PLAYER_IMAGE,
    updatedAt: new Date().toISOString()
  };
  appState.data.settings = payload;
  await setDoc(COLLECTIONS.settings, 'main', payload, true);
  persistLocalSnapshot();
}

async function handleTeamSave(event) {
  event.preventDefault();

  await withAdminSubmit(event.target, 'Salvando...', async () => {
    const id = document.getElementById('team-id').value || uid('team');
    const name = document.getElementById('team-name').value.trim();
    const file = document.getElementById('team-logo').files[0];

    if (!name) {
      showAdminMessage('Digite o nome do time.', 'error');
      return;
    }

    const current = byId(appState.data.teams, id);
    const logo = file ? await uploadImage(file, 'team-logos') : current?.logo || '';
    const payload = {
      id,
      name,
      logo,
      createdAt: current?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    if (current) {
      Object.assign(current, payload);
    } else {
      appState.data.teams.push(payload);
    }

    await setDoc(COLLECTIONS.teams, id, payload, false);
    persistLocalSnapshot();
    event.target.reset();
    document.getElementById('team-id').value = '';
    showAdminMessage('Time salvo com sucesso.');
    rerenderAll();
  });
}

function resetPlayerPhotoRemovalFlag() {
  const input = document.getElementById('player-remove-photo');
  if (input) input.value = 'false';
}

function shouldRemovePlayerPhoto() {
  return document.getElementById('player-remove-photo')?.value === 'true';
}

function markPlayerPhotoForRemoval() {
  const input = document.getElementById('player-remove-photo');
  const playerId = document.getElementById('player-id')?.value || '';
  if (!input) return;

  if (!playerId) {
    showAdminMessage('Selecione um jogador já cadastrado para remover a foto atual.', 'error');
    return;
  }

  input.value = 'true';
  const photoInput = document.getElementById('player-photo');
  if (photoInput) photoInput.value = '';
  showAdminMessage('Foto marcada para remoção. Clique em "Salvar jogador" para confirmar.', 'success');
}

async function handlePlayerSave(event) {
  event.preventDefault();

  await withAdminSubmit(event.target, 'Salvando...', async () => {
    const id = document.getElementById('player-id').value || uid('player');
    const name = document.getElementById('player-name').value.trim();
    const teamId = document.getElementById('player-team').value;
    const file = document.getElementById('player-photo').files[0];

    if (!name || !teamId) {
      showAdminMessage('Preencha nome e time do jogador.', 'error');
      return;
    }

    const current = byId(appState.data.players, id);
    const removeCurrentPhoto = shouldRemovePlayerPhoto();
    const photo = removeCurrentPhoto
      ? ''
      : (file ? await uploadImage(file, 'player-photos') : current?.photo || '');
    const payload = {
      id,
      name,
      teamId,
      photo,
      seedStats: current?.seedStats || {
        goals: 0,
        assists: 0,
        yellows: 0,
        reds: 0
      },
      createdAt: current?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    if (current) {
      Object.assign(current, payload);
    } else {
      appState.data.players.push(payload);
    }

    await setDoc(COLLECTIONS.players, id, payload, false);
    persistLocalSnapshot();
    event.target.reset();
    document.getElementById('player-id').value = '';
    resetPlayerPhotoRemovalFlag();
    showAdminMessage(removeCurrentPhoto ? 'Jogador salvo e foto removida com sucesso.' : 'Jogador salvo com sucesso.');
    rerenderAll();
  });
}

async function handleRoundSave(event) {
  event.preventDefault();

  await withAdminSubmit(event.target, 'Salvando...', async () => {
    const id = document.getElementById('round-id').value || uid('round');
    const title = document.getElementById('round-title').value.trim();
    const date = document.getElementById('round-date').value;
    const status = document.getElementById('round-status').value;

    if (!title || !date) {
      showAdminMessage('Preencha título e data da rodada.', 'error');
      return;
    }

    const current = byId(appState.data.rounds, id);
    const payload = {
      id,
      title,
      date,
      status,
      createdAt: current?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    if (current) {
      Object.assign(current, payload);
    } else {
      appState.data.rounds.push(payload);
    }

    await setDoc(COLLECTIONS.rounds, id, payload, false);
    persistLocalSnapshot();
    event.target.reset();
    document.getElementById('round-id').value = '';
    showAdminMessage('Rodada salva com sucesso.');
    rerenderAll();
  });
}

async function handleMatchSave(event) {
  event.preventDefault();

  await withAdminSubmit(event.target, 'Salvando...', async () => {
    const id = document.getElementById('match-id').value || uid('match');
    const roundId = document.getElementById('match-round').value;
    const date = document.getElementById('match-date').value;
    const homeTeamId = document.getElementById('match-home').value;
    const awayTeamId = document.getElementById('match-away').value;
    const status = document.getElementById('match-status').value;

    if (!roundId || !date || !homeTeamId || !awayTeamId) {
      showAdminMessage('Preencha todos os campos do jogo.', 'error');
      return;
    }

    if (homeTeamId === awayTeamId) {
      showAdminMessage('Escolha times diferentes para a partida.', 'error');
      return;
    }

    const current = byId(appState.data.matches, id);
    const payload = {
      id,
      roundId,
      date,
      homeTeamId,
      awayTeamId,
      status,
      homeScore: current?.homeScore ?? (status === 'finished' ? 0 : null),
      awayScore: current?.awayScore ?? (status === 'finished' ? 0 : null),
      createdAt: current?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    if (current) {
      Object.assign(current, payload);
    } else {
      appState.data.matches.push(payload);
    }

    await setDoc(COLLECTIONS.matches, id, payload, false);
    persistLocalSnapshot();
    event.target.reset();
    document.getElementById('match-id').value = '';
    showAdminMessage('Jogo salvo com sucesso.');
    rerenderAll();
  });
}

async function updateRoundStatus(roundId) {
  const round = byId(appState.data.rounds, roundId);
  if (!round) return;
  const roundMatches = matchesByRound(roundId);
  const allFinished = roundMatches.length > 0 && roundMatches.every((item) => item.status === 'finished');
  const nextStatus = allFinished ? 'finished' : 'upcoming';

  if (round.status !== nextStatus) {
    round.status = nextStatus;
    round.updatedAt = new Date().toISOString();
    await setDoc(COLLECTIONS.rounds, round.id, round, false);
  }
}

async function handleResultSave(event) {
  event.preventDefault();

  await withAdminSubmit(event.target, 'Salvando...', async () => {
    const matchId = document.getElementById('result-match').value;
    const home = Number(document.getElementById('result-home').value);
    const away = Number(document.getElementById('result-away').value);
    const match = byId(appState.data.matches, matchId);

    if (!matchId || Number.isNaN(home) || Number.isNaN(away) || !match) {
      showAdminMessage('Selecione a partida e informe o placar.', 'error');
      return;
    }

    match.homeScore = home;
    match.awayScore = away;
    match.status = 'finished';
    match.updatedAt = new Date().toISOString();

    await setDoc(COLLECTIONS.matches, match.id, match, false);
    await updateRoundStatus(match.roundId);
    persistLocalSnapshot();
    event.target.reset();
    showAdminMessage('Resultado salvo. A tabela foi atualizada.');
    rerenderAll();
  });
}

async function handleEventSave(event) {
  event.preventDefault();

  await withAdminSubmit(event.target, 'Salvando...', async () => {
    const matchId = document.getElementById('event-match').value;
    const playerId = document.getElementById('event-player').value;
    const teamId = document.getElementById('event-team').value;
    const type = document.getElementById('event-type').value;

    if (!matchId || !playerId || !teamId) {
      showAdminMessage('Preencha partida, jogador e time do evento.', 'error');
      return;
    }

    const payload = {
      id: uid('event'),
      matchId,
      playerId,
      teamId,
      type,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    appState.data.events.push(payload);
    await setDoc(COLLECTIONS.events, payload.id, payload, false);
    persistLocalSnapshot();
    showAdminMessage('Evento adicionado com sucesso.');
    event.target.reset();
    rerenderAll();
  });
}

async function handleSettingsSave(event) {
  event.preventDefault();

  await withAdminSubmit(event.target, 'Salvando...', async () => {
    await saveSettings();
    showAdminMessage('Configuração validada. A imagem padrão continua fixa no código.', 'success');
    event.target.reset();
    rerenderAll();
  });
}

function fillTeamForm(id) {
  const team = byId(appState.data.teams, id);
  if (!team) return;
  document.getElementById('team-id').value = team.id;
  document.getElementById('team-name').value = team.name;
  showAdminView('times');
}

function fillPlayerForm(id) {
  const player = byId(appState.data.players, id);
  if (!player) return;
  document.getElementById('player-id').value = player.id;
  document.getElementById('player-name').value = player.name;
  document.getElementById('player-team').value = player.teamId;
  const photoInput = document.getElementById('player-photo');
  if (photoInput) photoInput.value = '';
  resetPlayerPhotoRemovalFlag();
  showAdminView('players');
}

function fillRoundForm(id) {
  const round = byId(appState.data.rounds, id);
  if (!round) return;
  document.getElementById('round-id').value = round.id;
  document.getElementById('round-title').value = round.title;
  document.getElementById('round-date').value = round.date;
  document.getElementById('round-status').value = round.status;
  showAdminView('match-center');
}

function fillMatchForm(id) {
  loadMatchIntoEditor(id);
  showAdminView('match-center');
}

async function deleteTeam(id) {
  const linkedPlayers = appState.data.players.some((player) => player.teamId === id);
  const linkedMatches = appState.data.matches.some((match) => match.homeTeamId === id || match.awayTeamId === id);

  if (linkedPlayers || linkedMatches) {
    showAdminMessage('Não é possível excluir o time enquanto houver jogadores ou partidas ligadas a ele.', 'error');
    return;
  }

  if (!window.confirm('Excluir este time?')) return;
  appState.data.teams = appState.data.teams.filter((team) => team.id !== id);
  await deleteDoc(COLLECTIONS.teams, id);
  persistLocalSnapshot();
  showAdminMessage('Time excluído.');
  rerenderAll();
}

async function deletePlayer(id) {
  if (!window.confirm('Excluir este jogador? Os eventos dele também serão removidos.')) return;

  const eventsToDelete = appState.data.events.filter((event) => event.playerId === id);
  await Promise.all(eventsToDelete.map((event) => deleteDoc(COLLECTIONS.events, event.id)));
  appState.data.players = appState.data.players.filter((player) => player.id !== id);
  appState.data.events = appState.data.events.filter((event) => event.playerId !== id);
  await deleteDoc(COLLECTIONS.players, id);
  persistLocalSnapshot();
  showAdminMessage('Jogador excluído com sucesso.');
  rerenderAll();
}

async function deleteRound(id) {
  const linkedMatches = appState.data.matches.filter((match) => match.roundId === id);
  if (linkedMatches.length) {
    showAdminMessage('Exclua os jogos dessa rodada antes de excluir a rodada.', 'error');
    return;
  }

  if (!window.confirm('Excluir esta rodada?')) return;
  appState.data.rounds = appState.data.rounds.filter((round) => round.id !== id);
  await deleteDoc(COLLECTIONS.rounds, id);
  persistLocalSnapshot();
  showAdminMessage('Rodada excluída.');
  rerenderAll();
}

async function deleteMatch(id) {
  if (!window.confirm('Excluir esta partida? Os eventos ligados a ela também serão removidos.')) return;

  const match = byId(appState.data.matches, id);
  const eventsToDelete = appState.data.events.filter((event) => event.matchId === id);
  await Promise.all(eventsToDelete.map((event) => deleteDoc(COLLECTIONS.events, event.id)));
  appState.data.matches = appState.data.matches.filter((item) => item.id !== id);
  appState.data.events = appState.data.events.filter((event) => event.matchId !== id);
  await deleteDoc(COLLECTIONS.matches, id);
  if (match?.roundId) {
    await updateRoundStatus(match.roundId);
  }
  persistLocalSnapshot();
  showAdminMessage('Partida excluída.');
  rerenderAll();
}

async function deleteEvent(id) {
  if (!window.confirm('Excluir este evento?')) return;

  appState.data.events = appState.data.events.filter((event) => event.id !== id);
  await deleteDoc(COLLECTIONS.events, id);
  persistLocalSnapshot();
  showAdminMessage('Evento excluído.');
  rerenderAll();
}

function getMatchTeamsFromEditor() {
  return {
    homeTeamId: document.getElementById('match-editor-home')?.value || '',
    awayTeamId: document.getElementById('match-editor-away')?.value || ''
  };
}

function getEligiblePlayersForTeams(homeTeamId, awayTeamId) {
  const allowed = new Set([homeTeamId, awayTeamId].filter(Boolean));
  return appState.data.players
    .filter((player) => allowed.has(player.teamId))
    .sort((a, b) => a.name.localeCompare(b.name, 'pt-BR'));
}

function eventTypeLabel(type) {
  return ({ goal: 'Gol', assist: 'Assistência', yellow_card: 'Amarelo', red_card: 'Vermelho' }[type] || 'Evento');
}

function createEventRowMarkup() {
  return `
    <div class="event-row">
      <div class="field">
        <label>Tipo</label>
        <select class="event-row-type">
          <option value="goal">Gol</option>
          <option value="assist">Assistência</option>
          <option value="yellow_card">Cartão amarelo</option>
          <option value="red_card">Cartão vermelho</option>
        </select>
      </div>
      <div class="field">
        <label>Time</label>
        <select class="event-row-team"></select>
      </div>
      <div class="field">
        <label>Jogador</label>
        <select class="event-row-player"></select>
      </div>
      <div class="field">
        <label>Qtd.</label>
        <input class="event-row-quantity" type="number" min="0" step="1" value="1">
      </div>
      <button class="btn btn-danger btn-sm" type="button" data-remove-event-row="1">Remover</button>
    </div>`;
}

function getEventRowMaxQuantity(row) {
  const type = row.querySelector('.event-row-type')?.value || 'goal';
  const teamId = row.querySelector('.event-row-team')?.value || '';
  const homeTeamId = document.getElementById('match-editor-home')?.value || '';
  const awayTeamId = document.getElementById('match-editor-away')?.value || '';
  const homeScore = Math.max(0, Number(document.getElementById('match-editor-home-score')?.value || 0));
  const awayScore = Math.max(0, Number(document.getElementById('match-editor-away-score')?.value || 0));

  if (type === 'yellow_card' || type === 'red_card') return 1;
  if (type !== 'goal' && type !== 'assist') return 99;
  if (teamId === homeTeamId) return Math.max(0, homeScore);
  if (teamId === awayTeamId) return Math.max(0, awayScore);
  return 0;
}

function syncEventRowQuantityState(row) {
  const type = row.querySelector('.event-row-type')?.value || 'goal';
  const quantityInput = row.querySelector('.event-row-quantity');
  if (!quantityInput) return;

  const maxQty = getEventRowMaxQuantity(row);
  quantityInput.max = maxQty;

  if (type === 'yellow_card' || type === 'red_card') {
    quantityInput.value = 1;
    quantityInput.readOnly = true;
    return;
  }

  quantityInput.readOnly = false;

  if (maxQty === 0 && !quantityInput.value) {
    quantityInput.value = 0;
    return;
  }

  if (!quantityInput.value || Number(quantityInput.value) < 1) {
    quantityInput.value = 1;
  }
}

function populateEventRow(row, data = {}) {
  const { homeTeamId, awayTeamId } = getMatchTeamsFromEditor();
  const teams = [byId(appState.data.teams, homeTeamId), byId(appState.data.teams, awayTeamId)].filter(Boolean);
  const teamSelect = row.querySelector('.event-row-team');
  const playerSelect = row.querySelector('.event-row-player');
  const typeSelect = row.querySelector('.event-row-type');
  const quantityInput = row.querySelector('.event-row-quantity');
  const selectedTeamId = data.teamId || teamSelect.value || '';
  const validTeamId = teams.some((team) => team.id === selectedTeamId) ? selectedTeamId : (teams[0]?.id || '');

  teamSelect.innerHTML = `<option value="">Selecione</option>${teams.map((team) => `<option value="${team.id}" ${team.id === validTeamId ? 'selected' : ''}>${escapeHtml(team.name)}</option>`).join('')}`;

  const allowedPlayers = getEligiblePlayersForTeams(homeTeamId, awayTeamId).filter((player) => !validTeamId || player.teamId === validTeamId);
  const selectedPlayerId = allowedPlayers.some((player) => player.id === data.playerId) ? data.playerId : (allowedPlayers[0]?.id || '');
  playerSelect.innerHTML = `<option value="">Selecione</option>${allowedPlayers.map((player) => `<option value="${player.id}" ${player.id === selectedPlayerId ? 'selected' : ''}>${escapeHtml(player.name)}</option>`).join('')}`;

  if (data.type) typeSelect.value = data.type;
  if (quantityInput) quantityInput.value = Math.max(1, Number(data.quantity || quantityInput.value || 1));
  syncEventRowQuantityState(row);

  teamSelect.addEventListener('change', () => populateEventRow(row, { type: typeSelect.value, teamId: teamSelect.value, playerId: '' }));
  typeSelect.addEventListener('change', () => syncEventRowQuantityState(row));
  quantityInput?.addEventListener('blur', () => syncEventRowQuantityState(row));
}

function addMatchEventRow(data = {}) {
  const container = document.getElementById('match-events-builder');
  if (!container) return;
  const wrap = document.createElement('div');
  wrap.innerHTML = createEventRowMarkup().trim();
  const row = wrap.firstElementChild;
  container.appendChild(row);
  populateEventRow(row, data);
}

function refreshMatchEventRows() {
  document.querySelectorAll('#match-events-builder .event-row').forEach((row) => {
    const data = {
      type: row.querySelector('.event-row-type')?.value || 'goal',
      teamId: row.querySelector('.event-row-team')?.value || '',
      playerId: row.querySelector('.event-row-player')?.value || '',
      quantity: row.querySelector('.event-row-quantity')?.value || 1
    };
    populateEventRow(row, data);
  });
}

function groupMatchEventsForEditor(events) {
  const grouped = new Map();

  events.forEach((item) => {
    const key = [item.type, item.teamId, item.playerId].join('::');
    if (!grouped.has(key)) {
      grouped.set(key, {
        type: item.type,
        teamId: item.teamId,
        playerId: item.playerId,
        quantity: 0
      });
    }
    grouped.get(key).quantity += 1;
  });

  return [...grouped.values()];
}

function resetMatchEditor() {
  document.getElementById('match-editor-form')?.reset();
  document.getElementById('match-editor-id').value = '';
  document.getElementById('match-editor-picker').value = '';
  document.getElementById('match-editor-status').value = 'scheduled';
  document.getElementById('match-editor-home-score').value = 0;
  document.getElementById('match-editor-away-score').value = 0;
  const builder = document.getElementById('match-events-builder');
  if (builder) builder.innerHTML = '';
  refreshMatchEventRows();
}

function loadMatchIntoEditor(id) {
  const match = byId(appState.data.matches, id);
  if (!match) return;
  document.getElementById('match-editor-id').value = match.id;
  document.getElementById('match-editor-picker').value = match.id;
  document.getElementById('match-editor-round').value = match.roundId;
  document.getElementById('match-editor-date').value = match.date;
  document.getElementById('match-editor-home').value = match.homeTeamId;
  document.getElementById('match-editor-away').value = match.awayTeamId;
  document.getElementById('match-editor-status').value = match.status;
  document.getElementById('match-editor-home-score').value = Number(match.homeScore ?? 0);
  document.getElementById('match-editor-away-score').value = Number(match.awayScore ?? 0);

  const builder = document.getElementById('match-events-builder');
  if (builder) builder.innerHTML = '';
  const events = appState.data.events.filter((event) => event.matchId === match.id);
  if (events.length) {
    groupMatchEventsForEditor(events).forEach((event) => addMatchEventRow(event));
  }
  refreshMatchEventRows();
}

function collectMatchEditorEvents(matchId) {
  const { homeTeamId, awayTeamId } = getMatchTeamsFromEditor();
  const allowedTeams = new Set([homeTeamId, awayTeamId].filter(Boolean));
  const rows = [...document.querySelectorAll('#match-events-builder .event-row')];
  const events = [];

  for (const row of rows) {
    const type = row.querySelector('.event-row-type')?.value || 'goal';
    const teamId = row.querySelector('.event-row-team')?.value || '';
    const playerId = row.querySelector('.event-row-player')?.value || '';
    const rawQuantity = Number(row.querySelector('.event-row-quantity')?.value || 0);
    const hasAnyValue = Boolean(teamId || playerId || rawQuantity > 0);

    if (!hasAnyValue) continue;

    if (!teamId || !playerId) {
      throw new Error('Preencha time e jogador em cada evento antes de salvar.');
    }

    const maxAllowed = getEventRowMaxQuantity(row);

    if (rawQuantity < 1) {
      continue;
    }

    if (rawQuantity > maxAllowed) {
      const team = byId(appState.data.teams, teamId);
      const typeLabel = type === 'goal' ? 'gols' : type === 'assist' ? 'assistências' : 'eventos';
      throw new Error(`${team?.name || 'Time'}: o máximo permitido para ${typeLabel} nessa linha é ${maxAllowed}, conforme o placar da partida.`);
    }

    const quantity = Math.max(1, rawQuantity);
    const player = byId(appState.data.players, playerId);

    if (!allowedTeams.has(teamId)) {
      throw new Error('Há evento com time fora da partida.');
    }

    if (!player || player.teamId !== teamId) {
      throw new Error('Há evento com jogador incompatível com o time selecionado.');
    }

    if ((type === 'yellow_card' || type === 'red_card') && quantity !== 1) {
      throw new Error('Cartão deve ser lançado com quantidade 1 por evento.');
    }

    for (let index = 0; index < quantity; index += 1) {
      events.push({
        id: uid('event'),
        matchId,
        playerId,
        teamId,
        type,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      });
    }
  }

  return events;
}

function validateMatchEventTotals(match, events) {
  if (match.status !== 'finished') return;

  const totals = new Map([
    [match.homeTeamId, { goals: 0, assists: 0 }],
    [match.awayTeamId, { goals: 0, assists: 0 }]
  ]);

  events.forEach((item) => {
    const bucket = totals.get(item.teamId);
    if (!bucket) return;
    if (item.type === 'goal') bucket.goals += 1;
    if (item.type === 'assist') bucket.assists += 1;
  });

  const checks = [
    { teamId: match.homeTeamId, expectedGoals: Number(match.homeScore || 0) },
    { teamId: match.awayTeamId, expectedGoals: Number(match.awayScore || 0) }
  ];

  checks.forEach(({ teamId, expectedGoals }) => {
    const team = byId(appState.data.teams, teamId);
    const bucket = totals.get(teamId) || { goals: 0, assists: 0 };
    const teamName = team?.name || 'Time';

    if (bucket.goals !== expectedGoals) {
      throw new Error(`${teamName}: você informou ${expectedGoals} gol(s) no placar, então precisa lançar exatamente ${expectedGoals} gol(s) nos eventos.`);
    }

    if (bucket.assists > expectedGoals) {
      throw new Error(`${teamName}: assistências não podem passar de ${expectedGoals}, porque o time fez ${expectedGoals} gol(s).`);
    }
  });
}

async function handleMatchEditorSave(event) {
  event.preventDefault();

  await withAdminSubmit(event.target, 'Salvando...', async () => {
    const id = document.getElementById('match-editor-id').value || uid('match');
    const roundId = document.getElementById('match-editor-round').value;
    const date = document.getElementById('match-editor-date').value;
    const homeTeamId = document.getElementById('match-editor-home').value;
    const awayTeamId = document.getElementById('match-editor-away').value;
    const status = document.getElementById('match-editor-status').value;
    const homeScore = Number(document.getElementById('match-editor-home-score').value || 0);
    const awayScore = Number(document.getElementById('match-editor-away-score').value || 0);

    if (!roundId || !date || !homeTeamId || !awayTeamId) {
      showAdminMessage('Preencha rodada, data e os dois times.', 'error');
      return;
    }

    if (homeTeamId === awayTeamId) {
      showAdminMessage('Escolha times diferentes para a partida.', 'error');
      return;
    }

    const current = byId(appState.data.matches, id);
    const payload = {
      id,
      roundId,
      date,
      homeTeamId,
      awayTeamId,
      status,
      homeScore: status === 'finished' ? homeScore : null,
      awayScore: status === 'finished' ? awayScore : null,
      createdAt: current?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    const newEvents = collectMatchEditorEvents(id);
    validateMatchEventTotals(payload, newEvents);
    const oldEvents = appState.data.events.filter((item) => item.matchId === id);

    if (current) Object.assign(current, payload);
    else appState.data.matches.push(payload);

    appState.data.events = appState.data.events.filter((item) => item.matchId !== id).concat(newEvents);

    await setDoc(COLLECTIONS.matches, id, payload, false);
    await Promise.all(oldEvents.map((item) => deleteDoc(COLLECTIONS.events, item.id)));
    await Promise.all(newEvents.map((item) => setDoc(COLLECTIONS.events, item.id, item, false)));
    await updateRoundStatus(roundId);
    persistLocalSnapshot();
    fillAdminSelects();
    document.getElementById('match-editor-picker').value = id;
    showAdminMessage(newEvents.length ? 'Partida salva com sucesso.' : 'Partida salva sem eventos. Você pode editar depois para adicionar gols, assistências e cartões.');
    rerenderAll();
    loadMatchIntoEditor(id);
  });
}

function renderMatchCenterPanel() {
  const el = document.getElementById('match-center-list');
  if (!el) return;

  const matches = [...appState.data.matches].sort((a, b) => (b.date || '').localeCompare(a.date || ''));
  if (!matches.length) {
    el.innerHTML = renderEmptyState('Nenhuma partida cadastrada ainda.');
    if (!document.getElementById('match-editor-id')?.value) resetMatchEditor();
    return;
  }

  el.innerHTML = `
    <div class="admin-match-list">
      ${matches.map((match) => {
        const home = byId(appState.data.teams, match.homeTeamId);
        const away = byId(appState.data.teams, match.awayTeamId);
        const count = appState.data.events.filter((event) => event.matchId === match.id).reduce((sum, event) => sum + Math.max(1, Number(event.quantity || 1)), 0);
        return `
          <button class="admin-match-card ${document.getElementById('match-editor-id')?.value === match.id ? 'active' : ''}" type="button" data-edit-match="${match.id}">
            <strong>${escapeHtml(home?.name || '')} x ${escapeHtml(away?.name || '')}</strong>
            <span>${formatDateLong(match.date)} • ${match.status === 'finished' ? `${match.homeScore} x ${match.awayScore}` : 'Agendado'}</span>
            <small>${count} evento(s)</small>
          </button>`;
      }).join('')}
    </div>`;

  if (!document.getElementById('match-editor-id')?.value) resetMatchEditor();
}

function resetForm(id, hiddenId) {
  document.getElementById(id)?.reset();
  if (hiddenId && document.getElementById(hiddenId)) {
    document.getElementById(hiddenId).value = '';
  }
}

function showAdminMessage(message, type = 'success') {
  setNotice('admin-notice', message, type);
}

function bindPublicEvents() {
  document.querySelectorAll('.segmented button[data-view]').forEach((button) => {
    button.addEventListener('click', () => {
      appState.tableView = button.dataset.view;
      document.querySelectorAll('.segmented button[data-view]').forEach((item) => {
        item.classList.toggle('active', item === button);
      });
      renderStandings();
    });
  });

  document.querySelectorAll('.card-filter button[data-filter]').forEach((button) => {
    button.addEventListener('click', () => {
      appState.cardFilter = button.dataset.filter;
      document.querySelectorAll('.card-filter button[data-filter]').forEach((item) => {
        item.classList.toggle('active', item === button);
      });
      renderCardsPage();
    });
  });

  document.querySelectorAll('[data-dashboard-link]').forEach((card) => {
    card.addEventListener('click', (event) => {
      if (event.target.closest('a')) return;
      const href = card.dataset.dashboardLink;
      if (href) {
        window.location.href = href;
      }
    });
  });
}

function bindAdminEvents() {
  document.getElementById('login-form')?.addEventListener('submit', async (event) => {
    event.preventDefault();
    hideNotice('login-notice');

    const submitButton = event.currentTarget.querySelector('button[type="submit"]');
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;

    try {
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = 'Entrando...';
      }

      await loginAdmin(email, password);
      await openAdmin();
    } catch (error) {
      let message = error?.message || 'Falha no login.';

      if (message.includes('auth/invalid-credential') || message.includes('auth/wrong-password')) {
        message = 'Email ou senha inválidos.';
      } else if (message.includes('auth/user-not-found')) {
        message = 'Usuário admin não encontrado no Firebase.';
      } else if (message.includes('auth/invalid-email')) {
        message = 'Email inválido.';
      } else if (message.includes('auth/network-request-failed')) {
        message = 'Falha de conexão. Verifique sua internet.';
      } else if (message.includes('permission-denied')) {
        message = 'Sem permissão no Firestore. Revise as regras do Firebase.';
      }

      setNotice('login-notice', message, 'error');
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        submitButton.textContent = 'Entrar no painel';
      }
    }
  });

  document.getElementById('logout-btn')?.addEventListener('click', async () => {
    await logoutAdmin();
    closeAdmin();
  });

  document.querySelectorAll('.admin-menu button[data-admin-view]').forEach((button) => {
    button.addEventListener('click', () => showAdminView(button.dataset.adminView));
  });

  document.getElementById('team-form')?.addEventListener('submit', handleTeamSave);
  document.getElementById('player-form')?.addEventListener('submit', handlePlayerSave);
  document.getElementById('round-form')?.addEventListener('submit', handleRoundSave);
  document.getElementById('match-form')?.addEventListener('submit', handleMatchSave);
  document.getElementById('match-editor-form')?.addEventListener('submit', handleMatchEditorSave);
  document.getElementById('settings-form')?.addEventListener('submit', handleSettingsSave);

  document.getElementById('team-form-reset')?.addEventListener('click', () => resetForm('team-form', 'team-id'));
  document.getElementById('player-form-reset')?.addEventListener('click', () => { resetForm('player-form', 'player-id'); resetPlayerPhotoRemovalFlag(); });
  document.getElementById('player-remove-photo-btn')?.addEventListener('click', markPlayerPhotoForRemoval);
  document.getElementById('round-form-reset')?.addEventListener('click', () => resetForm('round-form', 'round-id'));
  document.getElementById('match-form-reset')?.addEventListener('click', () => resetForm('match-form', 'match-id'));
  document.getElementById('match-editor-reset')?.addEventListener('click', resetMatchEditor);
  document.getElementById('add-event-row')?.addEventListener('click', () => addMatchEventRow());
  document.getElementById('match-editor-picker')?.addEventListener('change', (event) => {
    const matchId = event.target.value;
    if (matchId) loadMatchIntoEditor(matchId);
    else resetMatchEditor();
  });
  ['match-editor-home', 'match-editor-away'].forEach((id) => {
    document.getElementById(id)?.addEventListener('change', refreshMatchEventRows);
  });

  document.body.addEventListener('click', async (event) => {
    const target = event.target.closest('[data-edit-team],[data-delete-team],[data-edit-player],[data-delete-player],[data-edit-round],[data-delete-round],[data-edit-match],[data-delete-match],[data-delete-event],[data-remove-event-row]');
    if (!target) return;

    const {
      editTeam,
      deleteTeam: deleteTeamId,
      editPlayer,
      deletePlayer: deletePlayerId,
      editRound,
      deleteRound: deleteRoundId,
      editMatch,
      deleteMatch: deleteMatchId,
      deleteEvent: deleteEventId,
      removeEventRow
    } = target.dataset;

    if (editTeam) fillTeamForm(editTeam);
    if (deleteTeamId) await deleteTeam(deleteTeamId);
    if (editPlayer) fillPlayerForm(editPlayer);
    if (deletePlayerId) await deletePlayer(deletePlayerId);
    if (editRound) fillRoundForm(editRound);
    if (deleteRoundId) await deleteRound(deleteRoundId);
    if (editMatch) fillMatchForm(editMatch);
    if (deleteMatchId) await deleteMatch(deleteMatchId);
    if (deleteEventId) await deleteEvent(deleteEventId);
    if (removeEventRow) {
      target.closest('.event-row')?.remove();
    }
  });
}

function rerenderAll() {
  populatePublicPages();
  if (appState.page === 'admin' && isAdminLogged()) {
    refreshAdmin();
  }
}

async function initAdminAuthState() {
  if (appState.page !== 'admin') return;

  bindAdminEvents();

  if (!appState.usingFirebase) {
    closeAdmin();
    setNotice('login-notice', 'Firebase não carregou. Verifique os scripts e a configuração.', 'error');
    return;
  }

  appState.firebase.auth.onAuthStateChanged(async (user) => {
    appState.authUser = user;

    if (user) {
      try {
        await openAdmin();
      } catch (error) {
        console.error(error);
        closeAdmin();
        setNotice('login-notice', 'Login realizado, mas não foi possível carregar os dados do painel.', 'error');
      }
    } else {
      closeAdmin();
    }
  });
}

async function init() {
  bindPublicEvents();
  await ensureDataLoaded();

  if (appState.page === 'admin') {
    await initAdminAuthState();
    return;
  }

  populatePublicPages();
}

init();
