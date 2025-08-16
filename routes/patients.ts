import * as patients from '../business-logic/patients';

export default [
  {
    method: 'get',
    path: 'list',
    controller: async (req, res, next) => {
      res['Response'] = await patients.getPatientsList;
      next();
    },
  },
];
