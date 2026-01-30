import Stripe from "stripe";
import { stripe } from "~/server/utils/stripe";
import db from "~/utils/db";

export default defineEventHandler(async (event) => {
  const signature = getHeader(event, "Stripe-Signature") as string;
  const body = await readRawBody(event);

  let stripeEvent: Stripe.Event;

  try {
    // Verify the event came from Stripe
    // @ts-ignore
    stripeEvent = stripe.webhooks.constructEvent(
      body,
      signature,
      useRuntimeConfig().stripeWebhookSecret,
    );
  } catch (error) {
    console.log(error);
    throw createError({
      statusCode: 400,
      statusMessage: "Invalid Signature",
    });
  }

  const session = stripeEvent.data.object as Stripe.Checkout.Session;
  const address = session.customer_details?.address;

  // Format the shipping address
  const addressComponents = [
    address?.line1,
    address?.line2,
    address?.city,
    address?.state,
    address?.postal_code,
    address?.country,
  ];

  const addressString = addressComponents.filter((c) => c !== null).join(", ");

  // Handle the successful payment event
  if (stripeEvent.type === "checkout.session.completed") {
    const order = await db.order.update({
      where: {
        id: session?.metadata?.orderId,
      },
      data: {
        isPaid: true,
        address: addressString,
        phone: session?.customer_details?.phone || "",
      },
      include: {
        orderItems: true,
      },
    });

    // Archive the products so they are no longer listed for sale
    const productIds = order.orderItems.map((orderItem) => orderItem.productId);

    await db.product.updateMany({
      where: {
        id: {
          in: [...productIds],
        },
      },
      data: {
        isArchived: true,
      },
    });
  }

  return 200;
});
