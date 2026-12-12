import type { Handler } from '@netlify/functions';
import {
  clearSessionCookie,
  createSessionCookie,
  isAuthConfigured,
  jsonResponse,
  parseJsonBody,
  verifyAdminPassword,
  verifySessionRequest,
} from './_lib/auth';

interface LoginBody {
  password?: string;
}

export const handler: Handler = async (event) => {
  const method = event.httpMethod.toUpperCase();

  if (method === 'GET') {
    const status = verifySessionRequest(event.headers);
    return jsonResponse(200, status);
  }

  if (method === 'POST') {
    if (!isAuthConfigured()) {
      return jsonResponse(500, {
        error:
          'Server admin credentials are not configured. Set ADMIN_PASSWORD and ADMIN_SESSION_SECRET in Netlify.',
      });
    }

    const body = parseJsonBody<LoginBody>(event);
    const password = typeof body?.password === 'string' ? body.password : '';

    if (!password) {
      return jsonResponse(400, { error: 'Please enter your owner passcode.' });
    }

    if (!verifyAdminPassword(password)) {
      return jsonResponse(401, { error: 'Incorrect passcode. Please try again.' });
    }

    const cookie = createSessionCookie(event.headers);
    return jsonResponse(200, { authenticated: true }, { 'Set-Cookie': cookie });
  }

  if (method === 'DELETE') {
    const cookie = clearSessionCookie(event.headers);
    return jsonResponse(200, { authenticated: false }, { 'Set-Cookie': cookie });
  }

  return jsonResponse(405, { error: 'Method not allowed.' });
};
