import * as functions from "firebase-functions";
import * as admin from "firebase-admin";
import { MercadoPagoConfig, Preference, Payment } from "mercadopago";

admin.initializeApp();

const client = new MercadoPagoConfig({ 
  accessToken: functions.config().mercadopago.access_token 
});

/**
 * Creates a Mercado Pago preference for the checkout
 */
export const createPreference = functions.https.onCall(async (data, context) => {
  // Check auth
  if (!context.auth) {
    throw new functions.https.HttpsError("unauthenticated", "User must be logged in.");
  }

  const { items, orderId } = data;

  try {
    const preference = new Preference(client);
    
    const response = await preference.create({
      body: {
        items: items.map((item: any) => ({
          id: item.id,
          title: `${item.name} - ${item.selectedSize}`,
          unit_price: item.price,
          quantity: item.quantity,
          currency_id: "ARS", // Adjust as needed
        })),
        external_reference: orderId,
        back_urls: {
          success: `${data.baseUrl}/checkout/success`,
          failure: `${data.baseUrl}/checkout/failure`,
          pending: `${data.baseUrl}/checkout/pending`,
        },
        auto_return: "approved",
        notification_url: `${functions.config().app.webhook_url}/paymentWebhook`,
      }
    });

    return { preferenceId: response.id };
  } catch (error) {
    console.error("Mercado Pago Preference Error:", error);
    throw new functions.https.HttpsError("internal", "Failed to create payment preference.");
  }
});

/**
 * Webhook to listen for Mercado Pago payment updates
 */
export const paymentWebhook = functions.https.onRequest(async (req, res) => {
  const { query } = req;
  const topic = query.topic || query.type;

  if (topic === "payment") {
    const paymentId = query.id || query["data.id"];
    
    try {
      const payment = new Payment(client);
      const paymentData = await payment.get({ id: String(paymentId) });
      
      const orderId = paymentData.external_reference;
      const status = paymentData.status;

      if (orderId) {
        let orderStatus = "pending";
        if (status === "approved") orderStatus = "paid";
        if (status === "rejected") orderStatus = "cancelled";

        await admin.firestore().collection("orders").doc(orderId).update({
          status: orderStatus,
          paymentId: paymentId,
          updatedAt: admin.firestore.FieldValue.serverTimestamp(),
        });
      }
    } catch (error) {
      console.error("Webhook Error:", error);
      res.status(500).send("Webhook Error");
      return;
    }
  }

  res.status(200).send("OK");
});

