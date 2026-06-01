pub mod constants;
pub mod error;
pub mod instructions;
pub mod state;

use anchor_lang::prelude::*;

pub use constants::*;
pub use error::MarketplaceError;
pub use instructions::*;
pub use state::*;

declare_id!("3ZP2ry4cDRCCbH6V5eXmguDDoSubtYfAfTp3m86q1KCU");

#[program]
pub mod marketplace {
    use super::*;

    pub fn initialize(ctx: Context<Initialize>, name: String) -> Result<()> {
        require!(
            name.len() <= NAME_MAX_LEN,
            MarketplaceError::NameExceededMaxLength
        );

        Initialize::handler(ctx, name)
    }

    pub fn list(ctx: Context<List>, price: u64) -> Result<()> {
        List::handler(ctx, price)
    }

    pub fn delist(ctx: Context<Delist>) -> Result<()> {
        Delist::handler(ctx)
    }

    pub fn purchase(ctx: Context<Purchase>) -> Result<()> {
        Purchase::handler(ctx)
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn program_id_matches_submission() {
        assert_eq!(
            id().to_string(),
            "3ZP2ry4cDRCCbH6V5eXmguDDoSubtYfAfTp3m86q1KCU"
        );
    }

    #[test]
    fn name_max_len_constant_is_32() {
        assert_eq!(NAME_MAX_LEN, 32);
    }

    #[test]
    fn listing_account_space_matches_init_space() {
        assert_eq!(Listing::INIT_SPACE, 105);
    }

    #[test]
    fn marketplace_min_space_includes_discriminator_and_fixed_fields() {
        assert_eq!(Marketplace::MIN_SPACE, 45);
    }

    #[test]
    fn seed_derivations_are_deterministic() {
        let program_id = id();
        let name = "Marketplace A";
        let (marketplace_pda, _) =
            Pubkey::find_program_address(&[MARKETPLACE_SEED, name.as_bytes()], &program_id);
        let mint = Pubkey::new_unique();
        let (listing_pda, _) = Pubkey::find_program_address(
            &[LISTING_SEED, marketplace_pda.as_ref(), mint.as_ref()],
            &program_id,
        );

        assert_ne!(marketplace_pda, listing_pda);
        assert_ne!(marketplace_pda, program_id);
        assert_ne!(listing_pda, mint);
    }
}
