// minimal_check.js
import 'dotenv/config';
const url = "https://api.openai.com/v1/models"; // swap if different provider
const r = await fetch(url, {
  headers: { Authorization: `Bearer ${process.env.API_KEY}` }
});
console.log("STATUS:", r.status);
console.log(await r.text());

