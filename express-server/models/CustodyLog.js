module.exports = (sequelize, DataTypes) => {
  const CustodyLog = sequelize.define('CustodyLog', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    evidenceId: { type: DataTypes.INTEGER, allowNull: false },
    fromUser: DataTypes.STRING,
    toUser: DataTypes.STRING,
    purpose: DataTypes.TEXT,
    timestamp: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
    digitalSignature: DataTypes.STRING // optional digital sig hash or file ref
  });

  CustodyLog.associate = (models) => {
    CustodyLog.belongsTo(models.Evidence, { foreignKey: 'evidenceId' });
  };

  return CustodyLog;
};
