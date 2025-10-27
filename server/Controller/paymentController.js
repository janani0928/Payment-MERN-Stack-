const Stripe = require("stripe");
const Product = require("../model/product");

const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

// POST /api/payment/checkout
exports.createCheckoutSession = async (req, res) => {
  try {
    const { cartItems } = req.body; // Array: [{ productId, quantity }]

    // fetch product details from DB
    const line_items = await Promise.all(
      cartItems.map(async (item) => {
        const product = await Product.findById(item.productId);
        if (!product) throw new Error("product not found");

        return {
          price_data: {
            currency: "usd",
            product_data: {
              name: product.name,
              description: product.description,
            },
            unit_amount: product.price * 100, // Stripe expects amount in cents
          },
          quantity: item.quantity,
        };
      })
    );

    // create stripe checkout session
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items,
      mode: "payment",
      success_url: "http://localhost:5173/success",
      cancel_url: "http://localhost:5173/cancel",
    });

    // ✅ Return full URL instead of sessionId
    res.status(200).json({ url: session.url });

  } catch (err) {
    console.error("stripe error", err.message);
    res.status(500).json({ error: "payment session creation failed" });
  }
};
