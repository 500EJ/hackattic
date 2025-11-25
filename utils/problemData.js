import "dotenv/config";

const TOKEN = process.env.TOKEN;

export default async function problemData(challenge) {
  const response = await fetch(
    "https://hackattic.com/challenges/" +
      challenge +
      "/problem?access_token=" +
      TOKEN
  );
  return await response.json();
}
