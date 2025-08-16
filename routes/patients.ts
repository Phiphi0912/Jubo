import * as patients from '../business-logic/patients';

export default [
  {
    method: 'get',
    path: '/list',
    controller: async (req, res, next) => {
      res['Response'] = await patients.getPatientsList(req.query);
      next();
    },
  },
  {
    method: 'get',
    path: '/:id',
    controller: async (req, res, next) => {
      res['Response'] = await patients.getPatientById(req.params.id);
      next();
    },
  },
  {
    method: 'post',
    path: '/',
    controller: async (req, res, next) => {
      res['Response'] = await patients.createOrder(req.body);
      next();
    },
  },
  {
    method: 'patch',
    path: '/:orderId',
    controller: async (req, res, next) => {
      res['Response'] = await patients.updateOrder(req.params.orderId, req.body);
      next();
    },
  }
];
