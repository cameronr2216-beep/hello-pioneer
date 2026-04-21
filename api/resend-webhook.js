export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { type, data } = req.body;

  console.log('Resend webhook received:', {
    event_type: type,
    email_id:   data?.email_id,
    timestamp:  data?.created_at,
  });

  return res.status(200).json({ received: true });
}
