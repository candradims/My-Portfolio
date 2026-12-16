import { PROFILE } from '@/data/profile';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

export async function sendContactMessage({ name, email, message, honey = '' }) {
  const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY?.trim();

  if (!accessKey || accessKey === 'your_web3forms_access_key_here') {
    throw new Error(
      `Contact form is waiting for VITE_WEB3FORMS_ACCESS_KEY in .env. Please email ${PROFILE.email} directly.`,
    );
  }

  const response = await fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      access_key: accessKey,
      subject: `Portfolio Inquiry from ${name.trim()}`,
      from_name: 'Portfolio Contact Form',
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      botcheck: Boolean(honey),
    }),
  });

  const data = await response.json().catch(() => null);

  if (!response.ok || !data?.success) {
    throw new Error(
      data?.message || `Unable to send your message right now. Please email ${PROFILE.email} directly.`,
    );
  }

  return data;
}
