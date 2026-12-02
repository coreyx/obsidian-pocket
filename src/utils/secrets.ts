/**
 * Helpers for keeping the Pocket API key in Obsidian's secret storage instead
 * of the plugin's `data.json`, which users may commit to version control.
 *
 * This module deliberately has no runtime dependency on `obsidian` so the
 * migration and lookup logic can be unit-tested with a fake store.
 */

/** Secret id used when migrating a key that was previously stored in `data.json`. */
export const MIGRATED_API_KEY_SECRET_ID = "pocket-sync-api-key";

/** Fallback id used when {@link MIGRATED_API_KEY_SECRET_ID} already holds a different value. */
const MIGRATED_API_KEY_FALLBACK_SECRET_ID = "pocket-sync-api-key-migrated";

/** Shown when sync or a connection test runs without a usable API key secret. */
export const MISSING_API_KEY_MESSAGE =
	"Set your Pocket API key in the Pocket Sync settings (Authentication and privacy) before running sync.";

/** The subset of Obsidian's `SecretStorage` this plugin relies on. */
export interface SecretStoreLike {
	getSecret(id: string): string | null;
	setSecret(id: string, secret: string): void;
}

/**
 * Moves a plaintext `apiKey` out of freshly loaded settings and into secret storage.
 *
 * Mutates `settings`: the legacy `apiKey` field is always removed, and
 * `apiKeySecretName` is set when a key was migrated. An existing secret id is
 * never overwritten, and an existing secret that already holds a different
 * value is never clobbered.
 *
 * @param settings Raw settings object as loaded from `data.json`.
 * @param store Secret storage to write the key into.
 * @returns True when `settings` changed and should be saved so the key leaves `data.json`.
 */
export function migrateLegacyApiKey(settings: Record<string, unknown>, store: SecretStoreLike): boolean {
	if (!("apiKey" in settings)) {
		return false;
	}

	const legacyKey = typeof settings.apiKey === "string" ? settings.apiKey.trim() : "";
	delete settings.apiKey;

	const hasSecretId = typeof settings.apiKeySecretName === "string" && settings.apiKeySecretName.trim() !== "";
	if (legacyKey && !hasSecretId) {
		const secretId = chooseMigrationSecretId(legacyKey, store);
		if (store.getSecret(secretId) !== legacyKey) {
			store.setSecret(secretId, legacyKey);
		}
		settings.apiKeySecretName = secretId;
	}

	return true;
}

/**
 * Picks the secret id for a migrated key without overwriting a user's own secret.
 */
function chooseMigrationSecretId(legacyKey: string, store: SecretStoreLike): string {
	const existing = store.getSecret(MIGRATED_API_KEY_SECRET_ID);
	if (existing === null || existing === "" || existing === legacyKey) {
		return MIGRATED_API_KEY_SECRET_ID;
	}
	return MIGRATED_API_KEY_FALLBACK_SECRET_ID;
}

/**
 * Reads the API key from secret storage.
 *
 * @returns The trimmed key, or an empty string when no secret is selected or it has no value.
 */
export function readApiKey(store: Pick<SecretStoreLike, "getSecret">, secretName: string): string {
	const id = secretName.trim();
	if (!id) {
		return "";
	}
	return store.getSecret(id)?.trim() ?? "";
}
