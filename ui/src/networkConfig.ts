import { createNetworkConfig } from "@mysten/dapp-kit";
import { getFullnodeUrl } from "@mysten/sui/client";

export const { networkConfig, useNetworkVariable } = createNetworkConfig({
  testnet: {
    url: getFullnodeUrl("testnet"),
    variables: {
      packageId:
        "0xa652557724b2b62bc0fd0992af7d0bff4b36e1814db0873552eca2d70758ad02",
    },
  },
});
