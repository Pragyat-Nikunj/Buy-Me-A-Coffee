import {
  createWalletClient,
  custom,
  createPublicClient,
  parseEther,
  defineChain,
  formatEther,
  type WalletClient,
  type PublicClient,
} from "viem";
import "viem/window";

import { abi, contractAddress } from "./constants-ts";

const connectButton = document.getElementById("connectButton") as HTMLButtonElement;
const fundButton = document.getElementById("fundButton") as HTMLButtonElement;
const ethAmountInput = document.getElementById("ethAmount") as HTMLInputElement;
const balanceButton = document.getElementById("balanceButton") as HTMLButtonElement;
const withdrawButton = document.getElementById("withdrawButton") as HTMLButtonElement;

let walletClient: WalletClient | undefined;
let publicClient: PublicClient | undefined;

async function connect(): Promise<void> {
  if (!window.ethereum) {
    connectButton.innerText = "Please install MetaMask";
    return;
  }

  walletClient = createWalletClient({
    transport: custom(window.ethereum),
  });

  await walletClient.requestAddresses();
  connectButton.innerText = "Connected!";
}

async function fund(): Promise<void> {
  const ethAmount = ethAmountInput.value;

  console.log(`Funding with ${ethAmount}`);

  if (!window.ethereum) {
    connectButton.innerText = "Please install MetaMask";
    return;
  }

  walletClient ??= createWalletClient({ transport: custom(window.ethereum) });

  const [connectedAccount] = await walletClient.requestAddresses();
  const currentChain = await getCurrentChain(walletClient);

  publicClient = createPublicClient({
    transport: custom(window.ethereum),
  });

  const { request } = await publicClient.simulateContract({
    address: contractAddress,
    abi: abi,
    functionName: "fund",
    account: connectedAccount,
    chain: currentChain,
    value: parseEther(ethAmount),
  });

  const hash = await walletClient.writeContract(request);
  console.log(hash);
}

async function getCurrentChain(client: WalletClient) {
  const chainId = await client.getChainId();

  return defineChain({
    id: chainId,
    name: "Custom Chain",
    nativeCurrency: {
      name: "Ether",
      symbol: "ETH",
      decimals: 18,
    },
    rpcUrls: {
      default: {
        http: ["http://localhost:8545"],
      },
    },
  });
}

async function getBalance(): Promise<void> {
  if (!window.ethereum) {
    connectButton.innerText = "Please install MetaMask";
    return;
  }

  publicClient ??= createPublicClient({ transport: custom(window.ethereum) });

  const balance = await publicClient.getBalance({
    address: contractAddress,
  });

  console.log(formatEther(balance));
}

async function withdraw(): Promise<void> {
  console.log("Withdrawing funds...");

  if (!window.ethereum) {
    connectButton.innerText = "Please install MetaMask";
    return;
  }

  walletClient ??= createWalletClient({ transport: custom(window.ethereum) });

  const [connectedAccount] = await walletClient.requestAddresses();
  const currentChain = await getCurrentChain(walletClient);

  publicClient ??= createPublicClient({ transport: custom(window.ethereum) });

  const { request } = await publicClient.simulateContract({
    address: contractAddress,
    abi: abi,
    functionName: "withdraw",
    account: connectedAccount,
    chain: currentChain,
  });

  const hash = await walletClient.writeContract(request);
  console.log(hash);
}

connectButton.onclick = connect;
fundButton.onclick = fund;
balanceButton.onclick = getBalance;
withdrawButton.onclick = withdraw;
