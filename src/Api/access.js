
const API_KEY = process.env.REACT_APP_API_KEY;

const getQuote = async () => {
  try {
    const res = await fetch(
      "https://api.api-ninjas.com/v1/quotes?category=inspirational",
      {
        headers: {
          "X-Api-Key": API_KEY,
        },
      }
    );

    if (!res.ok) {
      throw new Error("Failed to fetch quote");
    }

    const data = await res.json();
    return data[0]; // return the first quote object
  } catch (error) {
    console.error("Error fetching quote:", error);
    return null;
  }
};
