const { Sequelize, DataTypes } = require('sequelize');

// Create Sequelize instance
const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASS, {
  host: process.env.DB_HOST || 'localhost',
  dialect: 'mysql',
  logging: false
});

// Import models using require() instead of sequelize.import()
const User = require('./User')(sequelize, DataTypes);
const Assignment = require('./Assignment')(sequelize, DataTypes);
const Session = require('./Session')(sequelize, DataTypes);
const Resource = require('./Resource')(sequelize, DataTypes);

// Associations
User.hasMany(Assignment, { as: 'mentees', foreignKey: 'mentee_id' });
User.hasMany(Assignment, { as: 'mentors', foreignKey: 'mentor_id' });
Assignment.hasMany(Session);
Assignment.belongsTo(User, { as: 'mentee', foreignKey: 'mentee_id' });
Assignment.belongsTo(User, { as: 'mentor', foreignKey: 'mentor_id' });

module.exports = { sequelize, User, Assignment, Session, Resource };
