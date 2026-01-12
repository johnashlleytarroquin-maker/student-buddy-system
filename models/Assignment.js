const { DataTypes } = require('sequelize');
module.exports = (sequelize) => {
  const Assignment = sequelize.define('Assignment', {
    mentee_id: DataTypes.INTEGER,
    mentor_id: DataTypes.INTEGER,
    status: DataTypes.ENUM('Pending', 'Active', 'Completed')
  }, {
    timestamps: true,
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  });
  return Assignment;
};
