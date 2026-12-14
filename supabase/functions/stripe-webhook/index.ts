import Stripe from "npm:stripe@17";
import { createClient } from "npm:@supabase/supabase-js@2";

const stripe = new Stripe(Deno.env.get("STRIPE_SECRET_KEY")!, {
  httpClient: Stripe.createFetchHttpClient(),
});
const cryptoProvider = Stripe.createSubtleCryptoProvider();
const webhookSecret = Deno.env.get("STRIPE_WEBHOOK_SECRET")!;
const supabase = createClient(
  Deno.env.get("SUPABASE_URL")!,
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
  { auth: { persistSession: false } },
);

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

const text = (body: string, status: number) => new Response(body, { status });

Deno.serve(async (req) => {
  const signature = req.headers.get("stripe-signature");
  if (!signature) return text("missing signature", 400);

  let event: Stripe.Event;
  try {
    event = await stripe.webhooks.constructEventAsync(
      await req.text(),
      signature,
      webhookSecret,
      undefined,
      cryptoProvider,
    );
  } catch {
    return text("bad signature", 400);
  }

  if (event.type !== "checkout.session.completed") return text("ignored", 200);

  const session = event.data.object as Stripe.Checkout.Session;
  if (session.payment_status !== "paid") return text("not paid", 200);

  const userId = session.client_reference_id;
  if (!userId || !UUID_RE.test(userId)) {
    console.error("invalid client_reference_id", session.id);
    return text("invalid client_reference_id", 200);
  }

  let tier: string | undefined;
  try {
    if (session.payment_link) {
      const linkId = typeof session.payment_link === "string"
        ? session.payment_link
        : session.payment_link.id;
      const link = await stripe.paymentLinks.retrieve(linkId);
      tier = link.metadata?.tier;
    }
  } catch (err) {
    console.error("payment link lookup failed", err);
    return text("payment link lookup failed", 500);
  }
  tier ??= session.metadata?.tier;
  if (!tier) {
    console.error("no tier metadata", session.id);
    return text("no tier", 200);
  }

  const season = new Date().getUTCFullYear();
  const { error } = await supabase.from("memberships").upsert(
    {
      user_id: userId,
      tier,
      season,
      paid_until: `${season}-12-31`,
      amount_cents: session.amount_total,
      source: "stripe",
      stripe_session_id: session.id,
    },
    { onConflict: "stripe_session_id", ignoreDuplicates: true },
  );
  if (error) {
    console.error("membership insert failed", error);
    return text("db error", 500);
  }
  return text("ok", 200);
});
