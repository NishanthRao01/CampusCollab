export const successResponse = (res, { status = 200, message = 'Success', data = {} }) =>
  res.status(status).json({ message, data });

export const paginatedResponse = (res, { status = 200, message = 'Success', data = [], meta = {} }) =>
  res.status(status).json({ message, data, meta });

