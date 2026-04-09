export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  if (req.headers['x-demo-key'] !== process.env.DEMO_KEY) {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  const { texts } = req.body || {};
  if (!texts || !Array.isArray(texts)) {
    return res.status(400).json({ error: 'Invalid input' });
  }

  try {
    const response = await fetch(process.env.PROTECTO_MASK_URL, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.PROTECTO_TOKEN}`,
      },
      body: JSON.stringify({ mask: texts.map(v => ({ value: v })) }),
    });

    const data = await response.json();
    console.log("Mask API called", texts.length);
    res.status(200).json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
}
