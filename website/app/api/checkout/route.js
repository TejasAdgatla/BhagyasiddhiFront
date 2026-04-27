export async function POST(req) {
  try {
    const { item_id, item_type, user_id } = await req.json();

    // Validate input
    if (!item_id || !item_type || !user_id) {
      return Response.json({ error: "Missing required fields" }, { status: 400 });
    }

    if (!["course", "product"].includes(item_type)) {
      return Response.json({ error: "Invalid item type" }, { status: 400 });
    }

    // Forward to backend
    const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:3001";
    const res = await fetch(`${backendUrl}/v1/payments/create-order`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        // NOTE: In production, the user JWT token would come from the
        // website's own auth session cookie and be passed here
        Authorization: req.headers.get("Authorization") || "",
      },
      body: JSON.stringify({ item_id, item_type, user_id }),
    });

    const data = await res.json();

    if (!res.ok) {
      return Response.json({ 
        error: data.error || "Payment init failed",
        details: data.details || "",
        code: data.code || "INIT_ERR"
      }, { status: res.status });
    }

    return Response.json(data);
  } catch (err) {
    console.error("Checkout API error:", err);
    return Response.json({ error: "Internal server error" }, { status: 500 });
  }
}
