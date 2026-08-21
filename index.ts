import { SuiPythClient } from "@pythnetwork/pyth-sui-js";
import { SuiKit, SuiTxBlock } from "@scallop-io/sui-kit";
import { config } from "dotenv";
import fs from 'fs';
config();

const indexerUrl = 'https://sdk.api.scallop.io'
const pythStateId =
	"0x03719fae774ddab3cfcaa53bbc046f0cbe21410019b6280811bf3f9f4b05839d";
const wormholeStateId =
	"0xdbca52b9fb4f712e25f61f974586d93ac541bcf8389564f0323bb07215168b5c";

// Pyth price feed ids, from https://sui.apis.scallop.io/addresses/695fcdc084f790c04eb068dc
const priceIdsMap: Record<string, string> = {
	usdc: "eaa020c61cc479712813461ce153894a96a6c00b21ed0cfc2798d1f9a9e9c94a", // USDC
	cetus: "e5b274b2611143df055d6e7cd8d93fe1961716bcd4dca1cad87a83bc1e78c1ef", // CETUS
	wapt: "03ae4db29ed4ae33d323568895aa00337e658e348b37509f5372ae51f0af00d5", // wAPT
	wsol: "ef0d8b6fda2ceba41da15d4095d1da392a0d2f8ed0c6c7bc0f4cfac8c280b56d", // wSOL
	wbtc: "e62df6c8b4a85fe1a67db44dc12de5db330f7ac66b72dc658afedf0f4a415b43", // wBTC
	weth: "ff61491a931112ddf1bd8147cd1b641375f79f5825126d665480874634fd0ace", // wETH
	wusdc: "eaa020c61cc479712813461ce153894a96a6c00b21ed0cfc2798d1f9a9e9c94a", // wUSDC
	wusdt: "2b89b9dc8fdf9f34709a5b106b472f0f39bb6ca9ce04b0fd7f2e971688e2e53b", // wUSDT
	sui: "23d7315113f5b1d3ba7a83604c44b94d79f4fd69af77f804fc7f920a6dc65744", // SUI
	afsui: "23d7315113f5b1d3ba7a83604c44b94d79f4fd69af77f804fc7f920a6dc65744", // afSUI
	hasui: "23d7315113f5b1d3ba7a83604c44b94d79f4fd69af77f804fc7f920a6dc65744", // haSUI
	vsui: "23d7315113f5b1d3ba7a83604c44b94d79f4fd69af77f804fc7f920a6dc65744", // vSUI
	sca: "7e17f0ac105abe9214deb9944c30264f5986bf292869c6bd8e8da3ccd92d79bc", // SCA
	sbeth: "ff61491a931112ddf1bd8147cd1b641375f79f5825126d665480874634fd0ace", // sbETH
	fdusd: "ccdc1a08923e2e4f4b1e6ea89de6acbc5fe1948e9706f5604b8cb50bc1ed3979", // FDUSD
	deep: "29bdd5248234e33bd93d3b81100b5fa32eaa5997843847e2c2cb16d7c6d9f7ff", // DEEP
	sbusdt: "2b89b9dc8fdf9f34709a5b106b472f0f39bb6ca9ce04b0fd7f2e971688e2e53b", // sbUSDT
	sbwbtc: "e62df6c8b4a85fe1a67db44dc12de5db330f7ac66b72dc658afedf0f4a415b43", // sbwBTC
	musd: "2ee09cdb656959379b9262f89de5ff3d4dfed0dd34c072b3e22518496a65249c", // mUSD
	ns: "bb5ff26e47a3a6cc7ec2fce1db996c2a145300edc5acaabe43bf9ff7c5dd5d32", // NS
	usdy: "e3d1723999820435ebab53003a542ff26847720692af92523eea613a9a28d500", // USDY
	wal: "eba0732395fae9dec4bae12e52760b35fc1c5671e2da8b449c9af4efe5d54341", // WAL
	haedal: "e67d98cc1fbd94f569d5ba6c3c3c759eb3ffc5d2b28e64538a53ae13efad8fd1", // HAEDAL
	wwal: "eba0732395fae9dec4bae12e52760b35fc1c5671e2da8b449c9af4efe5d54341", // wWAL
	hawal: "eba0732395fae9dec4bae12e52760b35fc1c5671e2da8b449c9af4efe5d54341", // haWAL
	lofi: "82eebc2c47490ba9c0f9bc35ea9fb57a7e2bbf69b84a04ea2a3525153b8090ea", // LOFI
	xbtc: "e62df6c8b4a85fe1a67db44dc12de5db330f7ac66b72dc658afedf0f4a415b43", // xBTC
	zwbtc: "e62df6c8b4a85fe1a67db44dc12de5db330f7ac66b72dc658afedf0f4a415b43", // zwBTC
	suiusde: "eaa020c61cc479712813461ce153894a96a6c00b21ed0cfc2798d1f9a9e9c94a", // suiUSDe
	usdsui: "eaa020c61cc479712813461ce153894a96a6c00b21ed0cfc2798d1f9a9e9c94a", // USDsui
	xaum: "d7db067954e28f51a96fd50c6d51775094025ced2d60af61ec9803e553471c88", // XAUm
	scasui: "23d7315113f5b1d3ba7a83604c44b94d79f4fd69af77f804fc7f920a6dc65744",
};

const coinName = process.argv[2]?.toLowerCase();
if (!coinName) {
	console.error("usage: pnpm start <coinName>");
	console.error(`available: ${Object.keys(priceIdsMap).join(", ")}`);
	process.exit(1);
}

const priceId = priceIdsMap[coinName];
if (!priceId) {
	console.error(`unknown coin: ${coinName}`);
	console.error(`available: ${Object.keys(priceIdsMap).join(", ")}`);
	process.exit(1);
}

const main = async () => {
	const suiKit = new SuiKit({
		secretKey: process.env.SECRET_KEY as string,
	});

	const priceIds = [priceId];
	try {
		const pythClient = new SuiPythClient(
			suiKit.client,
			pythStateId,
			wormholeStateId,
		);

		const response = await fetch(`${indexerUrl}/api/price/pyth`, {
			headers: { Origin: 'https://app.scallop.io' },
		});
		if (!response.ok) {
			throw new Error(`indexer ${response.status}: ${await response.text()}`);
		}
		const { data } = await response.json();
		const priceUpdateData = [
			Buffer.from(
				data.data[0].replace(/^0x/, ''),
				data.encoding as BufferEncoding
			),
		];

		const tx = new SuiTxBlock();
		tx.setSender(suiKit.currentAddress);

		await pythClient.updatePriceFeeds(tx.txBlock, priceUpdateData, priceIds);

 		await tx.txBlock.prepareForSerialization({ client: suiKit.client});
		fs.writeFileSync('./tx.json', JSON.stringify(tx.getData(), null, 2));
		const res = await suiKit.signAndSendTxn(tx);
		const { digest, status } =
			res.$kind === "Transaction" ? res.Transaction : res.FailedTransaction;
		console.log(`${status.success ? "success" : "failure"}: ${digest}`);
	} catch (e) {
		console.error(e);
	} finally {
		process.exit(0);
	}
};

main();
