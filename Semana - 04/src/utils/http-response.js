export const ok = (res, data) =>
  res.status(200).json({ success: true, data, timestamp: new Date().toISOString() });

export const created = (res, data) =>
  res.status(201).json({ success: true, data, timestamp: new Date().toISOString() });

export const noContent = (res) =>
  res.status(204).send();

export const paginated = (res, data, page, limit, total) => {
  const totalPages = Math.ceil(total / limit);
  res.status(200).json({
    success: true,
    data,
    meta: {
      pagination: {
        page,
        limit,
        total,
        totalPages,
        hasNext: page < totalPages,
        hasPrev: page > 1,
      },
    },
    timestamp: new Date().toISOString(),
  });
};
