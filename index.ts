import {
	SuiPriceServiceConnection,
	SuiPythClient,
} from "@pythnetwork/pyth-sui-js";
import { SuiKit, SuiTxBlock } from "@scallop-io/sui-kit";
import { config } from "dotenv";
config();

const main = async () => {
	const suiKit = new SuiKit({
		secretKey: process.env.SECRET_KEY as string,
	});

	const priceIds = [
		"e3d1723999820435ebab53003a542ff26847720692af92523eea613a9a28d500", // Price feed for USDY
	];
	try {
		const pythClient = new SuiPythClient(
			suiKit.client,
			"0x1f9310238ee9298fb703c3419030b35b22bb1cc37113e3bb5007c99aec79e5b8",
			"0xaeab97f96cf9877fee2883315d459552b2b921edc16d7ceac6eab944dd88919c",
		);
		const endpoint = "https://hermes.pyth.network";
		const pythConnection = new SuiPriceServiceConnection(endpoint, {
			priceFeedRequestConfig: {
				binary: true,
			},
		});

		const priceUpdateData =
			await pythConnection.getPriceFeedsUpdateData(priceIds);

		const tx = new SuiTxBlock();
		tx.setSender(suiKit.currentAddress);

		await pythClient.updatePriceFeeds(tx.txBlock, priceUpdateData, priceIds);

		const { digest, effects } = await suiKit.signAndSendTxn(tx);
		console.log(`${effects?.status.status}: ${digest}`);
	} catch (e) {
		console.error(e);
	} finally {
		process.exit(0);
	}
};

main();
