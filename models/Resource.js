const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  const Resource = sequelize.define('Resource', {
    title: DataTypes.STRING,
    category: DataTypes.STRING,
    link: DataTypes.STRING
  }, {
    timestamps: true,
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  });
  return Resource;
};
