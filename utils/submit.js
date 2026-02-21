import dotenv from "dotenv";
dotenv.config({ path: import.meta.dirname + "/../.env", quiet: true });

const TOKEN = process.env.TOKEN;

export default async function submit(challenge, json, playground = false) {
  const response = await fetch(
    "https://hackattic.com/challenges/" +
      challenge +
      "/solve?access_token=" +
      TOKEN +
      (playground ? "&playground=1" : ""),
    { method: "POST", body: JSON.stringify(json) }
  );

  const text = await response.text();
  try {
    return JSON.parse(text);
  } catch {
    return text;
  }
}
