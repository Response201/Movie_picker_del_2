const fetchData = async (url, setError, method = "GET", body = null) => {
  setError("");

  try {
    const options = {
      method,
      headers: {
        "Content-Type": "application/json"
      }
    };

    if (body !== null && method !== "GET") {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(url, options);

    if (!response.ok) {
      setError("Kunde inte hämta data.");
      return null;
    }

    const data = await response.json();
    return data;

  } catch (error) {
    setError("Något gick fel.");
    return null;
  }
};

export default fetchData;