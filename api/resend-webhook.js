export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { type, data } = req.body;
  const id = data?.email_id ?? 'unknown';
  const ts = data?.created_at ?? new Date().toISOString();

  switch (type) {
    case 'email.delivered':
      console.log(`[delivered] email ${id} delivered at ${ts}`);
      break;
    case 'email.opened':
      console.log(`[opened]    email ${id} opened at ${ts}`);
      break;
    case 'email.clicked':
      console.log(`[clicked]   email ${id} link clicked at ${ts} — url: ${data?.click?.link ?? 'unknown'}`);
      break;
    case 'email.bounced':
      console.log(`[bounced]   email ${id} bounced at ${ts} — reason: ${data?.bounce?.message ?? 'unknown'}`);
      break;
    default:
      console.log(`[unknown]   event type "${type}" received for email ${id} at ${ts}`);
  }

  return res.status(200).json({ received: true });
}
