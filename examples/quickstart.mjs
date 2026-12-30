// Quickstart: list accounts from a connected Stripe account.
// Run with DESKLINE_API_KEY set and an end user ID:
//   DESKLINE_API_KEY=... node examples/quickstart.mjs cons_...
import pkg from "../dist/index.js";
const Deskline = pkg.default;

const client = new Deskline();
const api = client.forConsumer(process.argv[2]);
for await (const record of await api.accounts.list({ limit: 50 })) {
  console.log(record.id);
}
