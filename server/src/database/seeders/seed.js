import prisma from '../../config/database.js';

async function seed() {
  try {
    console.log('🌱 Starting database seeding...');
    
    // Test database connection
    await prisma.$connect();
    console.log('✅ Database connection established');

    // Create a sample tenant
    const tenant = await prisma.tenant.create({
      data: {
        name: 'Demo Company',
        subdomain: 'demo',
        plan: 'professional',
      },
    });

    console.log('✅ Created tenant:', tenant.name);

    // Create a sample user
    const user = await prisma.user.create({
      data: {
        tenantId: tenant.id,
        email: 'admin@demo.com',
        password: '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', // password
        firstName: 'Admin',
        lastName: 'User',
        role: 'admin',
      },
    });

    console.log('✅ Created user:', user.email);

    // Create a sample warehouse
    const warehouse = await prisma.warehouse.create({
      data: {
        tenantId: tenant.id,
        name: 'Main Warehouse',
        address: '123 Business St',
        city: 'Business City',
        country: 'USA',
      },
    });

    console.log('✅ Created warehouse:', warehouse.name);

    // Create sample products
    const products = await Promise.all([
      prisma.product.create({
        data: {
          tenantId: tenant.id,
          sku: 'PROD-001',
          name: 'Sample Product 1',
          description: 'A sample product for testing',
          category: 'Electronics',
          price: 99.99,
          costPrice: 50.00,
          minStockLevel: 10,
        },
      }),
      prisma.product.create({
        data: {
          tenantId: tenant.id,
          sku: 'PROD-002',
          name: 'Sample Product 2',
          description: 'Another sample product',
          category: 'Accessories',
          price: 29.99,
          costPrice: 15.00,
          minStockLevel: 5,
        },
      }),
    ]);

    console.log('✅ Created products:', products.length);

    // Create stock levels
    await Promise.all(
      products.map(product =>
        prisma.stockLevel.create({
          data: {
            productId: product.id,
            warehouseId: warehouse.id,
            quantity: 100,
          },
        })
      )
    );

    console.log('✅ Created stock levels');

    // Create a sample customer
    const customer = await prisma.customer.create({
      data: {
        tenantId: tenant.id,
        name: 'Sample Customer',
        email: 'customer@example.com',
        phone: '+1234567890',
        address: '456 Customer Ave',
        city: 'Customer City',
        country: 'USA',
      },
    });

    console.log('✅ Created customer:', customer.name);

    console.log('🎉 Database seeding completed successfully!');
    console.log('\n📋 Demo Account:');
    console.log('Email: admin@demo.com');
    console.log('Password: password');
    console.log('Tenant: demo');

  } catch (error) {
    console.error('❌ Error seeding database:');
    console.error('Error message:', error.message);
    console.error('Error code:', error.code);
    console.error('Full error:', error);
    throw error;
  } finally {
    await prisma.$disconnect();
  }
}

// Run seeding if called directly
const isMainModule = import.meta.url === `file://${process.argv[1]}` || 
                     import.meta.url.endsWith(process.argv[1]) ||
                     process.argv[1].includes('seed.js');

if (isMainModule) {
  console.log('🚀 Running seeder script directly...');
  seed()
    .then(() => {
      console.log('✅ Seeding completed successfully');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Seeding failed:', error);
      process.exit(1);
    });
}

export default seed;
