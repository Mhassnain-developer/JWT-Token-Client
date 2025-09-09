import { useState } from "react";
import axios from "axios";

function ChatBot({ name, id }) {
  const [query, setQuery] = useState("");
  const [answer, setAnswer] = useState("");

  async function ChatBotForm(e) {
    e.preventDefault();
    setAnswer("loading...");

    try {
      const res = await axios.post(
        "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent",
        {
          contents: [
            {
              parts: [
                {
                  text: `User: ${name} (ID: ${id}) ${query}`,
                },
              ],
            },
          ],
        },
   
        {
          headers: {
            "Content-Type": "application/json",
            "X-goog-api-key": "YOUR_API_KEY_HERE",
          },
        }
      );

      setAnswer(res.data.candidates[0].content.parts[0].text);
  
    } catch (err) {
      console.log(err);
      setAnswer("Error fetching response.....");
    }
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      <h2 className="text-2xl font-bold mb-4 bg-amber-500 rounded-s-lg">
        Welcome {name} (ID: {id})
      </h2>

      <form onSubmit={ChatBotForm} className="flex flex-col gap-4">
        <input
          type="text"
          placeholder="Write your query here"
          className="border-2 rounded-md p-2 w-80"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />

        <button
          type="submit"
          className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          Submit
        </button>
      </form>

      <div className="mt-4 p-3 border rounded-md w-80 bg-gray-100">
        {answer}
      </div>
    </div>
  );
}

export default ChatBot;
