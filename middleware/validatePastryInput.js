function validatePastryInput(req, res, next) {
  const id = req.body.id;
  const name = req.body.name;
  const category = req.body.category;
  const price = req.body.price;
  const calories = req.body.calories;
  const inStock = req.body.inStock;

  if (!id || !name || !category || price === undefined || calories === undefined || inStock === undefined) {
    return res.status(400).json({ error: 'All fields (id, name, category, price, calories, inStock) are required' });
  }

  if (typeof name !== 'string' || name.length > 50) {
    return res.status(400).json({ error: 'Name must be a string under 50 characters' });
  }

  if (typeof price !== 'number' || price < 0) {
    return res.status(400).json({ error: 'Price must be a positive number' });
  }

  if (typeof calories !== 'number' || calories < 0) {
    return res.status(400).json({ error: 'Calories must be a positive number' });
  }

  if (typeof inStock !== 'boolean') {
    return res.status(400).json({ error: 'inStock must be true or false' });
  }

  next();
}

module.exports = validatePastryInput;