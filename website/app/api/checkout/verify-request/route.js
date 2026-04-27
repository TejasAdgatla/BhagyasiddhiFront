export async function POST(req) {
  try {
    const body = await req.json();
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:3001";

    const res = await fetch(`${backendUrl}/v1/payments/request-upi-verification`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await res.json();
    return Response.json(data, { status: res.status });
  } catch (err) {
    console.error("Verification proxy error:", err);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
