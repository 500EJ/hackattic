import problemData from "../utils/problemData.js";
import submit from "../utils/submit.js";
import { Buffer } from "node:buffer";
const { createHash, createHmac, pbkdf2Sync, scryptSync } = await import(
  "node:crypto"
);

function hash(password, salt, rounds, alg, N, r, p) {
  const sha256 = createHash("sha256").update(password).digest("hex");
  const hmac = createHmac("sha256", salt).update(password).digest("hex");
  const pbkdf2 = pbkdf2Sync(password, salt, rounds, 32, alg).toString("hex");
  const scryptOptions = { N, r, p, maxmem: 180 * N * r };
  const scrypt = scryptSync(password, salt, 32, scryptOptions).toString("hex");
  return { sha256, hmac, pbkdf2, scrypt };
}

const {
  password,
  salt: encodedSalt,
  pbkdf2: { rounds, hash: alg },
  scrypt: { N, r, p }
} = await problemData("password_hashing");
const salt = Buffer.from(encodedSalt, "base64");
submit("password_hashing", hash(password, salt, rounds, alg, N, r, p));
