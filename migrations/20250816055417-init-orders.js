module.exports = {
  async up(db, client) {
    const orders = db.collection('orders');
    const count = await orders.countDocuments();
    if (count === 0) {
      await orders.insertMany([
        {
          patientId: '1',
          message: '超過120請施打8u',
          createdByUser: 'louis',
          updatedByUser: 'louis',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          patientId: '2',
          message: '超過120請施打7u',
          createdByUser: 'louis',
          updatedByUser: 'louis',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          patientId: '3',
          message: '超過120請施打6u',
          createdByUser: 'louis',
          updatedByUser: 'louis',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          patientId: '4',
          message: '超過120請施打5u',
          createdByUser: 'louis',
          updatedByUser: 'louis',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          patientId: '5',
          message: '超過120請施打4u',
          createdByUser: 'louis',
          updatedByUser: 'louis',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ]);
      console.log('Default orders inserted');
    }
  },

  async down(db, client) {
    await db.collection('orders').deleteMany({
      createdByUser: 'louis',
    });
    console.log('Default orders removed');
  },
};
