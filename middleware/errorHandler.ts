export default async (req, res) => {
  const {
    code = 500,
    success = false,
    error = 'SERVER_ERR',
    data = null,
  } = res['Response'] || {};

  if (data?.pipe) return res;

  return res.status(code).send({ success, error, data });
};
