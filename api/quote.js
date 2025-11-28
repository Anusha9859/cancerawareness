// api/quote.js
// Serverless function for Vercel that fetches a real-time quote
// from a public API (quotable.io) and returns it to the browser.

module.exports = async (req, res) => {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Access-Control-Allow-Origin", "*");

  try {
    // Call public quotes API (server-side, so no CORS issue)
    const apiRes = await fetch(
      "https://api.quotable.io/random?tags=inspirational|wisdom|life"
    );

    if (!apiRes.ok) {
      throw new Error("Quote API error");
    }

    const data = await apiRes.json();

    const text =
      data.content || "Stay strong. You are braver than you think.";
    const author = data.author || "";

    // Return JSON to your front-end
    res.status(200).json({ quote: text, author: author });
  } catch (err) {
    console.error("Error in /api/quote:", err);
    res.status(500).json({
      quote:
        "We couldn't load a quote right now. Take a deep breath—you've already come this far.",
      author: ""
    });
  }
};
