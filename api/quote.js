export default async function handler(req, res) {
    try {
      const apiKey = process.env.GEMINI_API_KEY;
  
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [
              {
                parts: [
                  {
                    text: "Generate a short inspirational quote about hope, courage or strength. Return only the quote without author name."
                  }
                ]
              }
            ]
          })
        }
      );
  
      const data = await response.json();
      const text =
        data?.candidates?.[0]?.content?.parts?.[0]?.text ||
        "Stay strong. You are braver than you think.";
  
      res.status(200).json({ quote: text });
  
    } catch (err) {
      res.status(500).json({ quote: "Error fetching quote." });
    }
  }
  