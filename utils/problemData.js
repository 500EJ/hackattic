import "dotenv/config";

const TOKEN = process.env.TOKEN;

export default async function problemData(challenge) {
  const response = await fetch(
    "https://hackattic.com/challenges/" +
      challenge +
      "/problem?access_token=" +
      TOKEN
  );

  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}
