// Multi-tenant middleware to isolate data by organization
export const tenantContext = async (req, res, next) => {
  try {
    // Extract tenant ID from authenticated user
    const tenantId = req.user?.tenantId;

    if (!tenantId) {
      return res.status(400).json({ error: 'Tenant context not found' });
    }

    // Attach tenant ID to request for use in controllers
    req.tenantId = tenantId;
    next();
  } catch (error) {
    return res.status(500).json({ error: 'Error setting tenant context' });
  }
};

