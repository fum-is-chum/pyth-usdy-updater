# pyth-usdy-updater

Simple script to update a Pyth price on Sui blockchain.

The script takes a coin name, looks up its Pyth price feed, and sends one Sui transaction to update it.

## Requirements

- Node.js `>=18.15.0`
- pnpm (repo ships a `pnpm-lock.yaml`; `npm` also works)
- Sui wallet secret key with enough gas

## Setup

Using VS Code:

1. Open VS Code terminal, run `pnpm install`
2. Run `cp .env.example .env`
3. Open `.env`, provide necessary information
4. Run `pnpm start <coinName>`, e.g. `pnpm start usdy`
5. Done

Using terminal on macOS/Linux:

1. Browse to this repo:

   ```sh
   cd [pyth-usdy-updater_location]
   ```

2. Install dependencies:

   ```sh
   pnpm install
   ```

3. Create local env file:

   ```sh
   cp .env.example .env
   ```

4. Edit `.env`, provide necessary information.

5. Start updater:

   ```sh
   pnpm start <coinName>
   ```

Using terminal on Windows:

1. Browse to this repo:

   ```powershell
   cd [pyth-usdy-updater_location]
   ```

2. Install dependencies:

   ```powershell
   pnpm install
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
   pnpm start <coinName>
   ```

## Environment

Required variable:

- `SECRET_KEY`: Sui wallet secret key used to sign updater transaction

## Scripts

- `pnpm start <coinName>`: run updater for one coin (via local `ts-node`)
- `pnpm typecheck`: type-check without emitting

## Coins

Pass one coin name as the only argument, e.g. `pnpm start haedal`. Feed ids come from
[Scallop's address registry](https://sui.apis.scallop.io/addresses/695fcdc084f790c04eb068dc):

`usdc`, `cetus`, `wapt`, `wsol`, `wbtc`, `weth`, `wusdc`, `wusdt`, `sui`, `afsui`, `hasui`,
`vsui`, `sca`, `sbeth`, `fdusd`, `deep`, `sbusdt`, `sbwbtc`, `musd`, `ns`, `usdy`, `wal`,
`haedal`, `wwal`, `hawal`, `lofi`, `xbtc`, `zwbtc`, `suiusde`, `usdsui`, `xaum`, `scasui`

`fud` and `blub` are omitted: they have no Pyth feed in the registry.

Running with no argument (or an unknown coin) prints the list and exits.

## Output

Successful run prints:

```txt
success: [transaction_digest]
```

## Troubleshooting

- Missing/unknown coin argument: run `pnpm start` with no argument to list valid names
- Invalid or missing `SECRET_KEY`: check `.env`
- Transaction failed: make sure wallet has enough SUI for gas
- Network/request error: retry, or check Pyth/Sui RPC connectivity
