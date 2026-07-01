import { Sequelize } from 'sequelize';

export const sequelize = new Sequelize(
  process.env.DB_NAME || 'cms_enterprise',
  process.env.DB_USER || 'root',
  null,
  {
    host: process.env.DB_HOST || 'localhost',
    dialect: 'mysql',
    logging: false, // Disable logging for cleaner console
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000,
    },
  }
);

export const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected successfully.');
    
    // Auto-sync is enabled for local development. 
    await sequelize.sync({ alter: true }); 

    // Seed mock tenant for local testing
    const { Tenant } = require('../models');
    await Tenant.findOrCreate({
      where: { id: '00000000-0000-0000-0000-000000000001' },
      defaults: {
        name: 'Mock Tenant',
        domain: 'localhost',
        isActive: true
      }
    });
    
  } catch (error) {
    console.error('❌ Database connection failed:', error);
    process.exit(1);
  }
};
