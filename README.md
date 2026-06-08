# pyth-usdy-updater

Simple script to update USDY Pyth price on Sui blockchain.

The script uses the hardcoded USDY Pyth price feed and sends one Sui transaction to update it.

## Requirements

- Node.js `>=18.15.0`
- npm
- Sui wallet secret key with enough gas

## Setup

Using VS Code:

1. Open VS Code terminal, run `npm i`
2. Run `cp .env.example .env`
3. Open `.env`, provide necessary information
4. Run `npm start`
5. Done

Using terminal on macOS/Linux:

1. Browse to this repo:

   ```sh
   cd [pyth-usdy-updater_location]
   ```

2. Install dependencies:

   ```sh
   npm i
   ```

3. Create local env file:

   ```sh
   cp .env.example .env
   ```

4. Edit `.env`, provide necessary information.

5. Start updater:

   ```sh
   npm start
   ```

Using terminal on Windows:

1. Browse to this repo:

   ```powershell
   cd [pyth-usdy-updater_location]
   ```

2. Install dependencies:

   ```powershell
   npm i
   ```

3. Create local env file:

   PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

   Command Prompt:

   ```bat
   copy .env.example .env
   ```

4. Edit `.env`, provide necessary information.

5. Start updater:

   ```powershell
   npm start
   ```

## Environment

Required variable:

- `SECRET_KEY`: Sui wallet secret key used to sign updater transaction

## Scripts

- `npm start`: run updater

## Output

Successful run prints:

```txt
success: [transaction_digest]
```

## Troubleshooting

- Invalid or missing `SECRET_KEY`: check `.env`
- Transaction failed: make sure wallet has enough SUI for gas
- Network/request error: retry, or check Pyth/Sui RPC connectivity
