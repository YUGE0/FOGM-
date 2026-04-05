export default async function handler(req, res) {
  try {
    const baseUrl = `https://${req.headers.host}`;

    // 1️⃣ Fetch Twitter data & save to S3
    await fetch(`${baseUrl}/api/update-tweets`);

    // 2️⃣ Fetch from S3 (latest tweets)
    await fetch(`${baseUrl}/api/get-latest-news`);

    return res.status(200).json({
      message: "Daily cron executed successfully",
    });
  } catch (error) {
    console.error("Cron failed:", error);
    return res.status(500).json({ error: "Cron execution failed" });
  }
}
