const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting Database Seeding...');

  // Clean existing data
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();

  // Create Categories
  const electronics = await prisma.category.create({
    data: {
      name: 'Electronics',
      slug: 'electronics',
      description: 'Latest gadgets, laptops, smartphones, and audio equipment.',
      image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&q=80'
    }
  });

  const fashion = await prisma.category.create({
    data: {
      name: 'Fashion & Footwear',
      slug: 'fashion-footwear',
      description: 'Trending clothes, shoes, and lifestyle accessories.',
      image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600&q=80'
    }
  });

  const accessories = await prisma.category.create({
    data: {
      name: 'Accessories & Gadgets',
      slug: 'accessories-gadgets',
      description: 'Smart watches, backpacks, and daily tech accessories.',
      image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80'
    }
  });

  console.log('✅ Categories Seeded!');

  // Create Products
  const products = [
    {
      name: 'Wireless Noise-Canceling Headphones',
      description: 'Premium over-ear wireless headphones with active noise cancellation, 30-hour battery life, and crystal clear sound quality.',
      price: 199.99,
      stock: 25,
      categoryId: electronics.id,
      images: ['https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80']
    },
    {
      name: 'Ultra Slim Laptop Pro 15"',
      description: 'High-performance laptop featuring M2 processor, 16GB RAM, 512GB SSD, and Retina display for creators.',
      price: 1299.00,
      stock: 12,
      categoryId: electronics.id,
      images: ['https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=800&q=80']
    },
    {
      name: 'Smart Fitness Watch Series X',
      description: 'Track your workouts, heart rate, sleep quality, and GPS route with this water-resistant smartwatch.',
      price: 149.50,
      stock: 40,
      categoryId: accessories.id,
      images: ['https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80']
    },
    {
      name: 'Classic White Leather Sneakers',
      description: 'Minimalist leather sneakers designed for maximum everyday comfort and timeless street style.',
      price: 89.99,
      stock: 50,
      categoryId: fashion.id,
      images: ['https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80']
    },
    {
      name: 'Waterproof Travel Backpack',
      description: 'Durable 30L travel backpack with padded laptop compartment, USB charging port, and ergonomic shoulder straps.',
      price: 59.99,
      stock: 35,
      categoryId: accessories.id,
      images: ['https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80']
    },
    {
      name: '4K Ultra HD Action Camera',
      description: 'Capture waterproof adventures in 4K 60fps with image stabilization and dual screens.',
      price: 249.00,
      stock: 18,
      categoryId: electronics.id,
      images: ['https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=800&q=80']
    },
    {
      name: 'Urban Denim Jacket',
      description: '100% premium cotton denim jacket with slim fit cut and stylish washed finish.',
      price: 74.99,
      stock: 30,
      categoryId: fashion.id,
      images: ['https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800&q=80']
    },
    {
      name: 'Mechanical Gaming Keyboard',
      description: 'RGB backlit mechanical keyboard with tactile blue switches and customizable macro keys.',
      price: 84.99,
      stock: 22,
      categoryId: electronics.id,
      images: ['https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=80']
    }
  ];

  for (const prod of products) {
    await prisma.product.create({ data: prod });
  }

  console.log('✅ Products Seeded!');
  console.log('🎉 Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
