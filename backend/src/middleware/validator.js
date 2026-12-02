export const validateRegister = (req, res, next) => {
  const { name, email, password } = req.body;

  if (!name || typeof name !== 'string' || name.trim().length === 0) {
    return res.status(400).json({ success: false, message: 'Client name is required.' });
  }

  if (!email || !/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
    return res.status(400).json({ success: false, message: 'A valid email address is required.' });
  }

  if (!password || password.length < 6) {
    return res.status(400).json({ success: false, message: 'Password must be at least 6 characters long.' });
  }

  next();
};

export const validateLogin = (req, res, next) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({
      success: false,
      message: 'Please provide both email and passkey code.',
    });
  }

  next();
};

export const validateProduct = (req, res, next) => {
  const { name, slug, price, category, olfactoryFamily, keyNotes, description, image } = req.body;

  if (!name || !slug || price === undefined || !category || !olfactoryFamily || !keyNotes || !description || !image) {
    return res.status(400).json({
      success: false,
      message: 'Please provide all mandatory fields: name, slug, price, category, olfactoryFamily, keyNotes, description, image.',
    });
  }

  if (typeof price !== 'number' || price < 0) {
    return res.status(400).json({
      success: false,
      message: 'Price must be a valid non-negative number.',
    });
  }

  next();
};

