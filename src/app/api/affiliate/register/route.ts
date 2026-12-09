import { NextRequest, NextResponse } from 'next/server';

const WP_BASE = (process.env.NEXT_PUBLIC_WP_BASE_URL || 'https://dashboard.kshithija.in').replace(/\/+$/, '');
const HEADLESS_SECRET =
  process.env.HEADLESS_VERIFY_SECRET ||
  process.env.NEXT_PUBLIC_HEADLESS_VERIFY_SECRET ||
  '19827fe00484d444da19911adf8110ec30dc2d4e51cfe55f47a22c02d8d18d71';

function decodeHtmlEntities(str: string): string {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#039;/g, "'")
    .replace(/&#39;/g, "'")
    .trim();
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const firstName = String(body.firstName || '').trim();
    const lastName = String(body.lastName || '').trim();
    const email = String(body.email || '').trim();
    const username = String(body.username || '').trim();
    const password = String(body.password || '');
    const passwordConfirm = String(body.passwordConfirm ?? password);

    if (!firstName || !lastName || !email || !username || !password) {
      return NextResponse.json(
        { success: false, message: 'Please fill in all required fields.' },
        { status: 400 }
      );
    }

    if (password.length < 8) {
      return NextResponse.json(
        { success: false, message: 'Password must be at least 8 characters long.' },
        { status: 400 }
      );
    }

    if (password !== passwordConfirm) {
      return NextResponse.json(
        { success: false, message: 'Passwords do not match.' },
        { status: 400 }
      );
    }

    const authHeader = req.headers.get('authorization');

    // 1. Try headless REST endpoint first in case the WordPress plugin adds it later
    try {
      const restHeaders: Record<string, string> = {
        'Content-Type': 'application/json',
        'X-Headless-Secret': HEADLESS_SECRET,
      };
      if (authHeader) restHeaders['Authorization'] = authHeader;

      const restRes = await fetch(`${WP_BASE}/wp-json/headless/v1/auth/register-affiliate`, {
        method: 'POST',
        headers: restHeaders,
        body: JSON.stringify({ firstName, lastName, email, username, password }),
        cache: 'no-store',
      });

      const restData = await restRes.json().catch(() => null);
      if (restRes.ok && restData?.success) {
        return NextResponse.json(restData, { status: 200 });
      }

      // If it's a real validation/business error (not a missing 404 route), return it directly
      if (restRes.status !== 404 && restData?.code !== 'rest_no_route' && restData?.message) {
        return NextResponse.json(
          { success: false, message: restData.message },
          { status: restRes.status >= 400 ? restRes.status : 400 }
        );
      }
    } catch {
      // Fall through to WordPress admin-post.php fallback
    }

    // 2. Fallback: fetch nonce from WordPress /affiliate-registration/ & submit wrnxt_affiliate_register
    const regPageRes = await fetch(`${WP_BASE}/affiliate-registration/`, {
      method: 'GET',
      cache: 'no-store',
      headers: {
        'User-Agent': 'Mozilla/5.0 (compatible; KshithijaHeadlessProxy/1.0)',
      },
    });

    if (!regPageRes.ok) {
      return NextResponse.json(
        { success: false, message: 'Unable to reach registration service. Please try again shortly.' },
        { status: 502 }
      );
    }

    const setCookies =
      typeof regPageRes.headers.getSetCookie === 'function' ? regPageRes.headers.getSetCookie() : [];
    const cookieHeader = setCookies.map((c) => c.split(';')[0]).join('; ');
    const regHtml = await regPageRes.text();
    const nonceMatch =
      regHtml.match(/name=["']wrnxt_aff_nonce["'][^>]*value=["']([^"']+)["']/i) ||
      regHtml.match(/value=["']([^"']+)["'][^>]*name=["']wrnxt_aff_nonce["']/i);

    if (!nonceMatch?.[1]) {
      return NextResponse.json(
        { success: false, message: 'Could not initialize registration security token. Please try again.' },
        { status: 502 }
      );
    }

    const formBody = new URLSearchParams({
      action: 'wrnxt_affiliate_register',
      wrnxt_aff_nonce: nonceMatch[1],
      _wp_http_referer: '/affiliate-registration/',
      first_name: firstName,
      last_name: lastName,
      email,
      username,
      password,
      password_confirm: passwordConfirm,
    });

    const postRes = await fetch(`${WP_BASE}/wp-admin/admin-post.php`, {
      method: 'POST',
      redirect: 'manual',
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent': 'Mozilla/5.0 (compatible; KshithijaHeadlessProxy/1.0)',
        Referer: `${WP_BASE}/affiliate-registration/`,
        Origin: WP_BASE,
        ...(cookieHeader ? { Cookie: cookieHeader } : {}),
      },
      body: formBody.toString(),
    });

    const location = postRes.headers.get('location') || '';
    if (location) {
      const redirectUrl = new URL(location, WP_BASE);
      const statusParam = redirectUrl.searchParams.get('wrnxt_aff_status');
      const msgParam = redirectUrl.searchParams.get('wrnxt_aff_message');

      if (statusParam === 'error') {
        return NextResponse.json(
          {
            success: false,
            message: decodeHtmlEntities(msgParam || 'Registration failed. Please check your information.'),
          },
          { status: 400 }
        );
      }
    } else if (postRes.status >= 400) {
      const errText = await postRes.text().catch(() => '');
      const titleMsg = errText.match(/<div class="wp-die-message">([\s\S]*?)<\/div>/i)?.[1]?.replace(/<[^>]*>/g, '').trim();
      return NextResponse.json(
        {
          success: false,
          message: decodeHtmlEntities(titleMsg || 'Registration request was rejected by WordPress.'),
        },
        { status: 400 }
      );
    }

    // 3. Sign in via headless/v1/auth/login so the frontend receives a valid Bearer token & user payload
    const loginRes = await fetch(`${WP_BASE}/wp-json/headless/v1/auth/login`, {
      method: 'POST',
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
        'X-Headless-Secret': HEADLESS_SECRET,
      },
      body: JSON.stringify({
        username,
        password,
        rememberme: true,
      }),
    });

    const loginData = await loginRes.json().catch(() => null);
    if (loginRes.ok && loginData?.success && loginData?.token) {
      return NextResponse.json(
        {
          success: true,
          message: 'Registration successful!',
          token: loginData.token,
          user: loginData.user,
        },
        { status: 200 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        requiresLogin: true,
        message: 'Registration successful! Please sign in with your new partner credentials.',
      },
      { status: 200 }
    );
  } catch (err) {
    return NextResponse.json(
      {
        success: false,
        message: (err as Error).message || 'Unexpected error during registration. Please try again.',
      },
      { status: 500 }
    );
  }
}
