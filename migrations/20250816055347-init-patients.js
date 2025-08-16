module.exports = {
  async up(db, client) {
    const patients = db.collection('patients');
    const count = await patients.countDocuments();
    if (count === 0) {
      await patients.insertMany([
        {
          id: '1',
          name: '小民',
          createdByUser: 'louis',
          updatedByUser: 'louis',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '2',
          name: '小華',
          createdByUser: 'louis',
          updatedByUser: 'louis',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '3',
          name: '小建',
          createdByUser: 'louis',
          updatedByUser: 'louis',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '4',
          name: '小A',
          createdByUser: 'louis',
          updatedByUser: 'louis',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          id: '5',
          name: '小B',
          createdByUser: 'louis',
          updatedByUser: 'louis',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ]);
      console.log('Default patients inserted');
    }
  },

  async down(db, client) {
    await db.collection('patients').deleteMany({
      createdByUser: 'louis',
    });
    console.log('Default patients removed');
  },
};
