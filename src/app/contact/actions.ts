'use server';

export type ContactField = 'name' | 'email' | 'type' | 'message';
export type ContactState = {
  status: 'idle' | 'error' | 'success';
  errors: Partial<Record<ContactField, string>>;
  values: Record<ContactField, string>;
};

const propertyTypes = ['Home', 'Business', 'Farm / industrial'];
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Validates the contact form on the server (never trust the browser) and returns field errors
 * for the form to show inline. LifeEnergy is a concept site, so a valid message isn't sent
 * anywhere: to make it real, send `values` with an email API (e.g. Resend) or save it to a database
 * where marked below.
 */
export async function sendContactMessage(_prev: ContactState, formData: FormData): Promise<ContactState> {
  const read = (k: string) => String(formData.get(k) ?? '').trim();
  const values = { name: read('name'), email: read('email'), type: read('type'), message: read('message') };

  // Honeypot: a hidden field people never see. Bots that fill it get a fake success.
  if (read('company')) return { status: 'success', errors: {}, values };

  const errors: ContactState['errors'] = {};
  if (values.name.length < 2) errors.name = 'Please tell us your name.';
  if (!emailPattern.test(values.email)) errors.email = 'That email address doesn’t look right.';
  if (!propertyTypes.includes(values.type)) errors.type = 'Please choose a property type.';
  if (values.message.length < 20) errors.message = 'A little more detail helps us quote accurately (20+ characters).';
  else if (values.message.length > 2000) errors.message = 'Please keep your message under 2,000 characters.';

  if (Object.keys(errors).length) return { status: 'error', errors, values };

  // → Send the enquiry here (email API, CRM or database).

  return { status: 'success', errors: {}, values };
}
