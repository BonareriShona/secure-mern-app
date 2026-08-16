let pastries = [
  { id: 'p1', name: 'Croissant', category: 'Viennoiserie', price: 35.00, calories: 280, inStock: true },
  { id: 'p2', name: 'Chocolate Muffin', category: 'Muffin', price: 28.50, calories: 340, inStock: true },
  { id: 'p3', name: 'Eclair', category: 'French Pastry', price: 42.00, calories: 300, inStock: false }
];

function getAllPastries(req, res) {
  res.status(200).json(pastries);
}

function getPastryById(req, res) {
  const pastry = pastries.find(function (p) {
    return p.id === req.params.id;
  });

  if (!pastry) {
    return res.status(404).json({ error: 'Pastry not found' });
  }

  res.status(200).json(pastry);
}

function addPastry(req, res) {
  const id = req.body.id;
  const name = req.body.name;
  const category = req.body.category;
  const price = req.body.price;
  const calories = req.body.calories;
  const inStock = req.body.inStock;

  const newPastry = {
    id: id,
    name: name,
    category: category,
    price: price,
    calories: calories,
    inStock: inStock
  };

  pastries.push(newPastry);

  res.status(201).json({
    message: 'Pastry added successfully',
    data: newPastry
  });
}

module.exports.getAllPastries = getAllPastries;
module.exports.getPastryById = getPastryById;
module.exports.addPastry = addPastry;