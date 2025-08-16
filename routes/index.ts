import express from 'express';

import middleware from '../middleware/index';

import patient from './patients';

const mainRouter = express.Router();

const tokenPass = [];

const routeMap = {
  '/patient': patient,
};

const proceedNestedRoute = (routes, routeMapKey) => {
  const router = express.Router();
  if (Array.isArray(routes)) {
    for (let i = 0; i < routes.length; i++) {
      const {
        method,
        path,
        controller,
        beforeAction = [],
        afterAction = [],
      } = routes[i];

      const fullPath =
        routeMapKey === '/' ? `${path}` : `${routeMapKey}${path}`;

      if (!tokenPass.includes(fullPath)) {
        beforeAction.unshift(middleware.checkToken);
      }

      afterAction.push(...[middleware.errorHandler]);

      router[method](path, ...beforeAction, controller, ...afterAction);
    }
  }

  return router;
};

const proceedRouteMap = (routes, router) => {
  if (!routes || !router) {
    return;
  }

  Object.keys(routes).forEach((key) => {
    const nestedRouter = proceedNestedRoute(routes[key], key);
    router.use(key, nestedRouter);
  });
};

proceedRouteMap(routeMap, mainRouter);

mainRouter.get('/', function (req, res) {
  res.send('Hi, This is My Jubo Service');
});

export default mainRouter;
