import axios from "axios";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

const bucketName = process.env.BUCKET_NAME;
const region = process.env.XZ_AWS_REGION;

const userIds = ["381696140"];
const fileName = "latest-tweets.json";

// ✅ Explicit credentials — no guessing
const s3 = new S3Client({
  region,
  credentials: {
    accessKeyId: process.env.XZ_AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.XZ_AWS_SECRET_ACCESS_KEY,
  },
});

// Fetch tweets safely
const fetchTweets = async (userId) => {
  try {
    const response = await axios.get(
      `https://api.x.com/2/users/${userId}/tweets`,
      {
        headers: {
          Authorization: `Bearer ${process.env.TWITTER_BEARER_TOKEN}`,
        },
        params: {
          max_results: 18,
          "tweet.fields": "created_at",
        },
      },
    );

    if (!Array.isArray(response.data?.data)) return [];

    return response.data.data.map((tweet) => ({
      id: tweet.id,
      text: tweet.text,
      created_at: tweet.created_at,
      user_id: userId,
    }));
  } catch (err) {
    console.error("Twitter fetch failed:", err || err.response?.data);
    return [];
  }
};

export default async function handler(req, res) {
  try {
    const tweetsArray = await Promise.all(userIds.map((id) => fetchTweets(id)));

    const tweets = tweetsArray.flat();

    if (tweets.length === 0) {
      return res.status(200).json({
        message: "No tweets found",
        count: 0,
      });
    }

    // ✅ Upload to S3
    await s3.send(
      new PutObjectCommand({
        Bucket: bucketName,
        Key: fileName,
        Body: JSON.stringify(tweets, null, 2),
        ContentType: "application/json",
      }),
    );

    return res.status(200).json({
      message: "Tweets updated successfully",
      count: tweets.length,
    });
  } catch (error) {
    console.error("Update tweets failed:", error);
    return res.status(500).json({ error: "Failed to update tweets" });
  }
}
