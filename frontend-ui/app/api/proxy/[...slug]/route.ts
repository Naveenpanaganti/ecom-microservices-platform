import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/app/api/auth/[...nextauth]/route';

const GATEWAY_URL = process.env.GATEWAY_URL || 'http://localhost:9000';

async function handleRequest(req: NextRequest): Promise<NextResponse> {
  const session = await getServerSession(authOptions);

  // Build upstream URL
  const path = req.nextUrl.pathname.replace('/api/proxy', '');
  const search = req.nextUrl.search;
  const url = `${GATEWAY_URL}${path}${search}`;

  // Build headers — forward everything except host
  const headers: Record<string, string> = {};
  req.headers.forEach((value, key) => {
    if (key.toLowerCase() === 'host') return;
    headers[key] = value;
  });

  // Attach JWT if session exists
  if (session?.accessToken) {
    headers['Authorization'] = `Bearer ${session.accessToken}`;
  }

  // Read body for non-GET/HEAD methods
  let body: string | undefined;
  if (!['GET', 'HEAD'].includes(req.method)) {
    try {
      body = await req.text();
    } catch {
      body = undefined;
    }
  }

  try {
    const upstream = await fetch(url, {
      method: req.method,
      headers,
      body,
      // Don't follow redirects automatically
      redirect: 'manual',
    });

    const responseBody = await upstream.text();

    const responseHeaders = new Headers();
    // Forward content-type
    const ct = upstream.headers.get('content-type');
    if (ct) responseHeaders.set('content-type', ct);

    return new NextResponse(responseBody, {
      status: upstream.status,
      headers: responseHeaders,
    });
  } catch (err) {
    console.error('[Proxy Error]', err);
    return NextResponse.json(
      { error: 'Upstream service unavailable. Make sure the API Gateway is running on port 9000.' },
      { status: 503 }
    );
  }
}

export async function GET(req: NextRequest)    { return handleRequest(req); }
export async function POST(req: NextRequest)   { return handleRequest(req); }
export async function PUT(req: NextRequest)    { return handleRequest(req); }
export async function DELETE(req: NextRequest) { return handleRequest(req); }
export async function PATCH(req: NextRequest)  { return handleRequest(req); }
