
import Order from "../models/Order.js";
import Product from "../models/Product.js";
import Address from "../models/Address.js";

// Create COD Order
export const createOrder = async (req, res) => {
  const updatedProducts = [];

  try {
    const { addressId, items, paymentMethod } = req.body;

    // 1. Validate request
    if (!addressId || !items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Address and cart items are required",
      });
    }

    // 2. For now, only COD is enabled
    if (paymentMethod !== "COD") {
      return res.status(400).json({
        success: false,
        message: "Only COD is currently available",
      });
    }

    // 3. Check whether address belongs to logged-in user
    const address = await Address.findOne({
      _id: addressId,
      user: req.user.id,
    });

    if (!address) {
      return res.status(404).json({
        success: false,
        message: "Shipping address not found",
      });
    }

    // 4. Validate and combine duplicate products
    const quantities = new Map();

    for (const item of items) {
      const quantity = Number(item.quantity);

      if (
        !item.product ||
        !Number.isInteger(quantity) ||
        quantity <= 0
      ) {
        return res.status(400).json({
          success: false,
          message: "Invalid product or quantity",
        });
      }

      const id = String(item.product);

      quantities.set(
        id,
        (quantities.get(id) || 0) + quantity
      );
    }

    // 5. Fetch products and calculate total from database
    const orderItems = [];
    let totalAmount = 0;

    for (const [productId, quantity] of quantities) {
      const product = await Product.findById(productId);

      if (!product) {
        return res.status(404).json({
          success: false,
          message: "A product was not found",
        });
      }

      if (product.stock < quantity) {
        return res.status(400).json({
          success: false,
          message: `${product.name} does not have enough stock`,
        });
      }

      orderItems.push({
        product: product._id,
        name: product.name,
        price: product.price,
        quantity,
        image: product.images?.[0]?.url || "",
      });

      totalAmount += product.price * quantity;
    }

    // 6. Reduce stock safely
    for (const item of orderItems) {
      const updatedProduct = await Product.findOneAndUpdate(
        {
          _id: item.product,
          stock: { $gte: item.quantity },
        },
        {
          $inc: { stock: -item.quantity },
        },
        { returnDocument: "after" }
      );

      if (!updatedProduct) {
        throw new Error(
          `Stock changed for ${item.name}. Please try again.`
        );
      }

      updatedProducts.push(item);
    }

    // 7. Create order
    const order = await Order.create({
      user: req.user.id,
      items: orderItems,
      shippingAddress: {
        fullName: address.fullName,
        phone: address.phone,
        email: address.email,
        street: address.street,
        city: address.city,
        state: address.state,
        pincode: address.pincode,
      },
      totalAmount,
      paymentMethod: "COD",
      paymentStatus: "PENDING",
      orderStatus: "PLACED",
    });

    // 8. Send response
    return res.status(201).json({
      success: true,
      message: "Order placed successfully",
      order,
    });
  } catch (error) {
    // Restore stock if order creation fails
    for (const item of updatedProducts) {
      await Product.updateOne(
        { _id: item.product },
        { $inc: { stock: item.quantity } }
      );
    }

    console.error("Create Order Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Unable to place order",
    });
  }
};
