export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  if (req.headers['x-demo-key'] !== process.env.DEMO_KEY) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const { token_value } = req.body || {};
  if (!token_value) {
    return res.status(400).json({ error: 'token_value required' });
  }

  try {
    const response = await fetch(process.env.PROTECTO_UNMASK_URL, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.PROTECTO_TOKEN}`,
      },
      body: JSON.stringify({ unmask: [{ token_value }] }),
    });

    const data = await response.json();
    console.log("Unmask API called");
    res.status(200).json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}
