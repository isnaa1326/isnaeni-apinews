export default async function handler(req, res) {
  const { category = 'general', q = '' } = req.query;
  const API_KEY = '851bdcb35c914ef78c3eb1b139d71a4e';
  const BASE = 'https://newsapi.org/v2';
  const url = q
    ? `${BASE}/everything?q=${encodeURIComponent(q)}&language=en&apiKey=${API_KEY}`
    : `${BASE}/top-headlines?country=us&category=${category}&apiKey=${API_KEY}`;

  try {
    const response = await fetch(url);
    const data = await response.json();
    res.status(200).json(data);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching news', error: error.message });
  }
}
