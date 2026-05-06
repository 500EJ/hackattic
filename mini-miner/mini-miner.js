import problemData from "../utils/problemData.js";
import submit from "../utils/submit.js";
const { createHash } = await import("node:crypto");

function checkHash(hash, difficulty) {
  const byteDifficulty = Math.ceil(difficulty / 8);
  for (let i = 0; i < byteDifficulty; i++) {
    if (i !== byteDifficulty - 1) {
      if (hash[i] !== 0) return false;
    } else if (hash[i] > Math.pow(2, 8 * (1 + i) - difficulty) - 1) {
      return false;
    }
  }
  return true;
}

function mine(block, difficulty) {
  block.nonce = 0;
  let hash = createHash("sha256")
    .update(JSON.stringify(block, ["data", "nonce"]))
    .digest();
  for (; !checkHash(hash, difficulty); block.nonce++) {
    hash = createHash("sha256")
      .update(JSON.stringify(block, ["data", "nonce"]))
      .digest();
  }
  return block.nonce - 1;
}

const { block, difficulty } = await problemData("mini_miner");
submit("mini_miner", { nonce: mine(block, difficulty) });
