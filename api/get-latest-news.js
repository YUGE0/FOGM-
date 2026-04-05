import axios from "axios";

const s3Url =
  "https://fastone-netlify2.s3.eu-north-1.amazonaws.com/latest-tweets.json";

export default async function handler(req, res) {
  try {
    const response = await axios.get(s3Url);
    return res.status(200).json(response.data);
  } catch (error) {
    console.error("Error fetching tweets from S3:", error);
    return res.status(500).json({ error: "Failed to fetch tweets" });
  }
}
