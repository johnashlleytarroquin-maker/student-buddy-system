const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  const Session = sequelize.define('Session', {
    assignment_id: DataTypes.INTEGER,
    date: DataTypes.DATEONLY,
    duration: DataTypes.INTEGER,
    summary: DataTypes.TEXT
  }, {
    timestamps: true,
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  });
  return Session;
};
