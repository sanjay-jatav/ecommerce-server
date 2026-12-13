const prisma = require('../lib/prisma');

const getCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const cartItems = await prisma.cartItem.findMany({
      where: { userId },
      include: { product: true },
      orderBy: { createdAt: 'desc' }
    });

    const total = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

    res.json({ cartItems, total });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching cart', error: error.message });
  }
};

const addToCart = async (req, res) => {
  try {
    const userId = req.user.id;
    const { productId, quantity = 1 } = req.body;

    if (!productId) {
      return res.status(400).json({ message: 'productId is required' });
    }

    const existingCartItem = await prisma.cartItem.findUnique({
      where: { userId_productId: { userId, productId } }
    });

    if (existingCartItem) {
      const updated = await prisma.cartItem.update({
        where: { id: existingCartItem.id },
        data: { quantity: existingCartItem.quantity + quantity },
        include: { product: true }
      });
      return res.json({ message: 'Cart updated', cartItem: updated });
    }

    const cartItem = await prisma.cartItem.create({
      data: { userId, productId, quantity },
      include: { product: true }
    });

    res.status(201).json({ message: 'Added to cart', cartItem });
  } catch (error) {
    res.status(500).json({ message: 'Error adding to cart', error: error.message });
  }
};

const updateCartQuantity = async (req, res) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;
    const { quantity } = req.body;

    if (quantity <= 0) {
      await prisma.cartItem.delete({ where: { id } });
      return res.json({ message: 'Item removed from cart' });
    }

    const updated = await prisma.cartItem.update({
      where: { id },
      data: { quantity },
      include: { product: true }
    });

    res.json({ message: 'Cart updated', cartItem: updated });
  } catch (error) {
    res.status(500).json({ message: 'Error updating cart item', error: error.message });
  }
};

const removeFromCart = async (req, res) => {
  try {
    const { id } = req.params;
    await prisma.cartItem.delete({ where: { id } });
    res.json({ message: 'Item removed from cart' });
  } catch (error) {
    res.status(500).json({ message: 'Error removing cart item', error: error.message });
  }
};

module.exports = { getCart, addToCart, updateCartQuantity, removeFromCart };
