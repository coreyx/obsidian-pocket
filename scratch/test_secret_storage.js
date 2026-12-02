// Regression checks for moving the Pocket API key into Obsidian secret storage.
// Run with: node scratch/test_secret_storage.js
// Uses a synthetic key and never prints it.
import { build } from "esbuild";
import assert from "node:assert/strict";

const bundle = await build({
	entryPoints: ["src/utils/secrets.ts"],
	bundle: true,
	format: "esm",
	write: false,
	logLevel: "silent",
});
const code = bundle.outputFiles[0].text;
const { migrateLegacyApiKey, readApiKey, MIGRATED_API_KEY_SECRET_ID, MISSING_API_KEY_MESSAGE } = await import(
	"data:text/javascript;base64," + Buffer.from(code).toString("base64")
);

const FAKE_KEY = "fake-test-key-0000";
const makeStore = (initial = {}) => {
	const data = new Map(Object.entries(initial));
	return { data, getSecret: (id) => data.get(id) ?? null, setSecret: (id, v) => void data.set(id, v) };
};

let failed = 0;
const check = (name, fn) => {
	try {
		fn();
		console.log(`PASS ${name}`);
	} catch (e) {
		failed++;
		console.log(`FAIL ${name}: ${e.message.split("\n")[0].replaceAll(FAKE_KEY, "<key>")}`);
	}
};

check("migration moves a plain key into the store and removes it from saved data", () => {
	const store = makeStore();
	const settings = { apiKey: `  ${FAKE_KEY} `, baseFolder: "Pocket" };
	assert.equal(migrateLegacyApiKey(settings, store), true);
	assert.equal(settings.apiKeySecretName, MIGRATED_API_KEY_SECRET_ID);
	assert.equal(store.getSecret(MIGRATED_API_KEY_SECRET_ID), FAKE_KEY);
	assert.ok(!("apiKey" in settings));
	assert.ok(!JSON.stringify({ settings }).includes(FAKE_KEY), "serialized data still contains the key");
	assert.equal(settings.baseFolder, "Pocket");
});

check("an existing secret id is left alone and the legacy key is dropped", () => {
	const store = makeStore({ mine: "existing-value" });
	const settings = { apiKey: FAKE_KEY, apiKeySecretName: "mine" };
	assert.equal(migrateLegacyApiKey(settings, store), true);
	assert.equal(settings.apiKeySecretName, "mine");
	assert.equal(store.getSecret("mine"), "existing-value");
	assert.equal(store.data.size, 1);
	assert.ok(!("apiKey" in settings));
});

check("a different secret already at the default id is not overwritten", () => {
	const store = makeStore({ [MIGRATED_API_KEY_SECRET_ID]: "someone-elses-value" });
	const settings = { apiKey: FAKE_KEY };
	migrateLegacyApiKey(settings, store);
	assert.equal(store.getSecret(MIGRATED_API_KEY_SECRET_ID), "someone-elses-value");
	assert.notEqual(settings.apiKeySecretName, MIGRATED_API_KEY_SECRET_ID);
	assert.equal(store.getSecret(settings.apiKeySecretName), FAKE_KEY);
});

check("an empty legacy key is dropped without creating a secret", () => {
	const store = makeStore();
	const settings = { apiKey: "   " };
	assert.equal(migrateLegacyApiKey(settings, store), true);
	assert.ok(!("apiKey" in settings));
	assert.equal(settings.apiKeySecretName, undefined);
	assert.equal(store.data.size, 0);
});

check("settings without a legacy key need no save", () => {
	const store = makeStore();
	assert.equal(migrateLegacyApiKey({ apiKeySecretName: "x" }, store), false);
});

check("migration is idempotent", () => {
	const store = makeStore();
	const settings = { apiKey: FAKE_KEY };
	migrateLegacyApiKey(settings, store);
	assert.equal(migrateLegacyApiKey(settings, store), false);
});

check("readApiKey returns the trimmed secret value", () => {
	assert.equal(readApiKey(makeStore({ k: ` ${FAKE_KEY}\n` }), "k"), FAKE_KEY);
});

check("readApiKey returns empty for no id, unknown id, or empty secret", () => {
	const store = makeStore({ blank: "  " });
	assert.equal(readApiKey(store, ""), "");
	assert.equal(readApiKey(store, "missing"), "");
	assert.equal(readApiKey(store, "blank"), "");
});

check("missing-secret message tells the user to set their API key", () => {
	assert.match(MISSING_API_KEY_MESSAGE, /Set your Pocket API key/);
});

console.log(failed ? `${failed} check(s) failed` : "All checks passed");
process.exit(failed ? 1 : 0);
