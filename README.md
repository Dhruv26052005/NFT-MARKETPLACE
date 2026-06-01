# NFT Marketplace
A decentralized NFT marketplace built on Solana using Anchor and Metaplex Core.

This project allows users to securely list, buy, and manage NFTs using PDA-based escrow architecture.
---
# Features
* Initialize Marketplace
* List NFT
* Buy NFT
* Delist NFT
* PDA-based Escrow
* Marketplace Fee Collection
* Modular Anchor Architecture
* Anchor Tests Included
---
# Tech Stack
* Solana
* Rust
* Anchor
* Metaplex Core
* SPL Token Program
* TypeScript
----
# Project Structure

```txt
nft-marketplace/
├── Anchor.toml
├── Cargo.toml
├── package.json
├── tsconfig.json
├── README.md
│
├── programs/
│   └── nft-marketplace/
│       ├── Cargo.toml
│       └── src/
│           ├── lib.rs
│           │
│           ├── instructions/
│           │   ├── mod.rs
│           │   ├── initialize.rs
│           │   ├── list.rs
│           │   ├── buy.rs
│           │   └── delist.rs
│           │
│           ├── state/
│           │   ├── mod.rs
│           │   ├── marketplace.rs
│           │   └── listing.rs
│           │
│           ├── constants.rs
│           └── errors.rs
│
├── tests/
│   └── nft-marketplace.ts
│
├── target/
├── migrations/
└── node_modules/
```

# Marketplace Flow

### Initialize

Creates marketplace PDA and treasury account.

### List NFT

Transfers NFT ownership to Listing PDA.

### Buy NFT

Transfers payment to seller and NFT to buyer.

### Delist NFT

Returns NFT ownership back to seller.

---

# PDA Accounts

### Marketplace PDA

Stores marketplace configuration and fees.

### Listing PDA

Stores seller, asset, and listing details.

---

# Build & Test

## Install

```bash
npm install
```

## Build

```bash
anchor build
```

## Test

```bash
anchor test
```

---

# Security

* PDA signer validation
* Escrow-based NFT custody
* Ownership verification
* Secure account constraints

---

# Challenges

* PDA signer seeds
* CPI calls
* Escrow ownership logic
* Account validation

---

# Future Improvements

* SPL token payments
* Offer system
* NFT royalties
* Frontend integration

---

# Test Results

Add screenshots of successful:

```bash
anchor test
```

---

# Author

Dhruv Patel
