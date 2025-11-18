# Neo Financial - Take-Home Assignment

In-memory backend for an RPG character management system with battle system.

## Requirements

- Node.js 18+
- npm

## Installation

```bash
npm install
```

## Running

### Development

```bash
npm run dev
```

Server runs on `http://localhost:3000`

### Production

```bash
npm run build
npm start
```

## Testing

```bash
npm test
```

## Project Structure

```
src/
├── domain/              # Pure business logic
├── application/         # Application services
├── infrastructure/      # Technical implementations
│   ├── repository/     # In-memory persistence
│   ├── services/       # Technical services
│   └── jobs/           # Job implementations
└── api/                # HTTP endpoints
```

## Endpoints

### POST /characters

Creates a new character.

**Request:**
```json
{
  "name": "Aragorn",
  "job": "Warrior"
}
```

**Response:**
```json
{
  "id": "uuid",
  "name": "Aragorn",
  "job": "Warrior",
  "stats": {
    "hp": 20,
    "strength": 10,
    "dexterity": 5,
    "intelligence": 5
  },
  "currentHP": 20,
  "maxHP": 20,
  "attackModifier": 9,
  "speedModifier": 4,
  "alive": true
}
```

**Validations:**
- `name`: 4-15 characters, only letters (a-z, A-Z) and underscore (_)
- `job`: Must be `Warrior`, `Thief` or `Mage`

### GET /characters

Lists all characters.

**Response:**
```json
[
  {
    "id": "uuid",
    "name": "Aragorn",
    "job": "Warrior",
    "alive": true
  }
]
```

### GET /characters/:id

Gets details of a specific character.

**Response:**
```json
{
  "id": "uuid",
  "name": "Aragorn",
  "job": "Warrior",
  "stats": {
    "hp": 20,
    "strength": 10,
    "dexterity": 5,
    "intelligence": 5
  },
  "currentHP": 20,
  "maxHP": 20,
  "attackModifier": 9,
  "speedModifier": 4,
  "alive": true
}
```

### POST /battle

Starts a battle between two characters.

**Request:**
```json
{
  "characterId1": "uuid-1",
  "characterId2": "uuid-2"
}
```

**Response:**
```json
{
  "winner": {
    "id": "uuid-1",
    "name": "Aragorn",
    "job": "Warrior",
    "currentHP": 12,
    "maxHP": 20
  },
  "loser": {
    "id": "uuid-2",
    "name": "Legolas",
    "job": "Thief",
    "currentHP": 0,
    "maxHP": 15
  },
  "log": [
    "Battle between Aragorn (Warrior) - 20 HP and Legolas (Thief) - 15 HP begins!",
    "..."
  ]
}
```

## Testing with Postman

I've included a Postman collection to facilitate endpoint testing. Import the `THA_Assignment.postman_collection.json` file into Postman and adjust character IDs as needed.

## Jobs and Stats

### Warrior
- HP: 20, STR: 10, DEX: 5, INT: 5
- Attack Modifier: 80% STR + 20% DEX
- Speed Modifier: 60% DEX + 20% INT

### Thief
- HP: 15, STR: 4, DEX: 10, INT: 4
- Attack Modifier: 25% STR + 100% DEX + 25% INT
- Speed Modifier: 80% DEX

### Mage
- HP: 12, STR: 5, DEX: 6, INT: 10
- Attack Modifier: 20% STR + 20% DEX + 120% INT
- Speed Modifier: 40% DEX + 10% STR

## Notes

- State is kept in memory. All information is lost when the server restarts.
- Dead characters (HP = 0) appear as `alive: false` in listings.
- The battle system randomly determines turn order each round based on speed modifiers.
- Damage is calculated randomly between 0 and the attacker's attack modifier.
