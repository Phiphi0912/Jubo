module.exports = {
  async up(db, client) {
    const patients = db.collection('patients');
    const count = await patients.countDocuments();
    if (count === 0) {
      await patients.insertMany([
        { name: '小民', createdByUser: '1', updatedByUser: '1' },
        { name: '小華', createdByUser: '1', updatedByUser: '1' },
        { name: '小建', createdByUser: '1', updatedByUser: '1' },
        { name: '小A', createdByUser: '1', updatedByUser: '1' },
        { name: '小B', createdByUser: '1', updatedByUser: '1' },
      ]);
      console.log('Default patients inserted');
    }
  },

  async down(db, client) {
    await db.collection('patients').deleteMany({
      createdByUser: { $in: ['1'] },
    });
    console.log('Default patients removed');
  },
};
