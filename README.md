# Buy Me a Coffee dApp ☕

A simple decentralized application (dApp) that allows users to "buy a coffee" (send ETH) to a contract, view contract balance, withdraw funds, and check how much a specific address has funded. Built with Solidity, viem, and a modern frontend stack.

---

## Features

- **Connect Wallet:** Connect your MetaMask wallet to interact with the dApp.
- **Buy Coffee:** Fund the contract with a specified amount of ETH.
- **Get Balance:** View the current ETH balance of the contract.
- **Withdraw:** Withdraw all funds from the contract (owner only).
- **Read Amount Funded:** Check how much a specific address has funded.

---

## Tech Stack

- **Smart Contract:** Solidity (FundMe contract)
- **Frontend:** HTML, CSS, JavaScript (ESM), TypeScript
- **Blockchain Interaction:** [viem](https://viem.sh/) library
- **Local Blockchain:** Anvil/Hardhat (for local development)

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/)
- [MetaMask](https://metamask.io/) browser extension
- [Anvil](https://book.getfoundry.sh/anvil/) or [Hardhat](https://hardhat.org/) for local blockchain

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/Pragyat-Nikunj/Buy-Me-A-Coffee.git
   cd buy-coffee-dapp
   ```

2. **Install dependencies:**
   - For frontend (if using a bundler or package manager):
     ```bash
     npm install
     ```
   - Or simply open `index.html` in your browser for static usage.

3. **Start local blockchain:**
   ```bash
   anvil
   ```
   or
   ```bash
   npx hardhat node
   ```

4. **Deploy the contract:**
   - Use your preferred tool (e.g., Hardhat, Foundry) to deploy the FundMe contract.
   - Update `contractAddress` in `constants-js.js` and `constants-ts.ts` with the deployed address.

---

## Usage

1. **Open `index.html` in your browser.**
2. **Connect your MetaMask wallet.**
3. **Buy a coffee:** Enter an ETH amount and click "Buy Coffee".
4. **Get contract balance:** Click "Get Balance".
5. **Withdraw funds:** Click "Withdraw" (only contract owner).
6. **Check funded amount:** Enter an address and click "Read Amount".

---

## File Structure

```
├── index.html           # Main frontend page
├── style.css            # Styling
├── index-js.js          # JavaScript frontend logic
├── index-ts.ts          # TypeScript frontend logic
├── constants-js.js      # Contract ABI & address (JS)
├── constants-ts.ts      # Contract ABI & address (TS)
├── fundme-anvil.json    # Example local blockchain state
└── README.md            # Project documentation
```

---

## Customization

- **Change contract address:** Update `contractAddress` in `constants-js.js` and `constants-ts.ts`.
- **Update ABI:** Replace the ABI in the constants files if your contract changes.

---

## Acknowledgements

- [viem](https://viem.sh/)
- [MetaMask](https://metamask.io/)
- [Foundry](https://book.getfoundry.sh/)
- [Hardhat](https://hardhat.org/)

