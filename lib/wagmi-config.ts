import { createConfig, http } from "wagmi";
import { base } from "wagmi/chains";
import { baseAccount, coinbaseWallet, injected, walletConnect } from "@/src/lib/wagmi-connectors";
import { BASE_BUILDER_DATA_SUFFIX } from "@/src/lib/base-app";

const projectId =
  process.env.NEXT_PUBLIC_REOWN_PROJECT_ID ||
  process.env.NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID;

const walletConnectMetadata = {
  name: "AXIS",
  description: "AXIS founder membership and submission flows on Base.",
  url: "https://axis.show",
  icons: ["https://api.grove.storage/ec27890d92136b54872d89604db0b969279064bd6d0efb47ec39d39c3f2932bb"],
};

export function getConfig() {
  return createConfig({
    chains: [base],
    dataSuffix: BASE_BUILDER_DATA_SUFFIX,
    multiInjectedProviderDiscovery: true,
    connectors: [
      injected({
        shimDisconnect: true,
      }),
      baseAccount({
        appName: "AXIS",
      }),
      coinbaseWallet({
        appName: "AXIS",
        preference: { options: "smartWalletOnly" },
      }),
      ...(projectId
        ? [
            walletConnect({
              projectId,
              metadata: walletConnectMetadata,
              showQrModal: true,
            }),
          ]
        : []),
    ],
    ssr: true,
    transports: {
      [base.id]: http(),
    },
  });
}
