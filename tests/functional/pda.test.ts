import { describe, expect, test } from "bun:test";
import { PublicKey } from "@solana/web3.js";
import { getListingPda, getMarketplacePda } from "../pda";
import { mintAddress, SUBMITTED_PROGRAM_ID } from "../constants";

describe("pda", () => {
  test("derives marketplace PDA deterministically", () => {
    const name = "Marketplace A";
    const marketplacePda = getMarketplacePda(name);
    const [expected, bump] = PublicKey.findProgramAddressSync(
      [Buffer.from("marketplace"), Buffer.from(name)],
      SUBMITTED_PROGRAM_ID,
    );

    expect(marketplacePda.toBase58()).toEqual(expected.toBase58());
    expect(bump).toBeGreaterThanOrEqual(0);
    expect(bump).toBeLessThanOrEqual(255);
  });

  test("derives listing PDA from marketplace and mint", () => {
    const marketplacePda = getMarketplacePda("Marketplace A");
    const listingPda = getListingPda(marketplacePda, mintAddress);
    const [expected, bump] = PublicKey.findProgramAddressSync(
      [
        Buffer.from("listing"),
        marketplacePda.toBuffer(),
        mintAddress.toBuffer(),
      ],
      SUBMITTED_PROGRAM_ID,
    );

    expect(listingPda.toBase58()).toEqual(expected.toBase58());
    expect(bump).toBeGreaterThanOrEqual(0);
    expect(listingPda).not.toStrictEqual(marketplacePda);
  });
});
