import errorHandler from './errorHandler';

export const checkToken = async (req, res, next) => {
  try {
    next();
  } catch (errorCache) {
    res['Response'] = errorCache;
    return errorHandler(req, res);
  }
};
