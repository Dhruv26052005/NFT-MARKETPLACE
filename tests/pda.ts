import { PublicKey } from "@solana/web3.js";
import { SUBMITTED_PROGRAM_ID } from "./constants";

const MARKETPLACE_PROGRAM_ID = SUBMITTED_PROGRAM_ID;

export function getMarketplacePda(name: string) {
  return PublicKey.findProgramAddressSync(
    [Buffer.from("marketplace"), Buffer.from(name)],
    MARKETPLACE_PROGRAM_ID,
  )[0];
}

export function getListingPda(marketplacePda: PublicKey, mint: PublicKey) {
  return PublicKey.findProgramAddressSync(
    [Buffer.from("listing"), marketplacePda.toBuffer(), mint.toBuffer()],
    MARKETPLACE_PROGRAM_ID,
  )[0];
}
