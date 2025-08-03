module.exports = (sequelize, DataTypes) => {
  const Evidence = sequelize.define('Evidence', {
    id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
    name: DataTypes.STRING,
    description: DataTypes.TEXT,
    hash: DataTypes.STRING,
  });
  return Evidence;
};
