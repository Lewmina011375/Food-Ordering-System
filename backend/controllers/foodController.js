import Food from '../models/Food.js';

// @desc    Get all foods
// @route   GET /api/foods
// @access  Public
const getFoods = async (req, res) => {
  try {
    const category = req.query.category;
    const query = category ? { category } : {};
    
    // Also support search queries
    const search = req.query.search;
    if (search) {
      query.name = { $regex: search, $options: 'i' };
    }

    const foods = await Food.find(query);
    res.json(foods);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get food by ID
// @route   GET /api/foods/:id
// @access  Public
const getFoodById = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);
    if (food) {
      res.json(food);
    } else {
      res.status(404).json({ message: 'Food item not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a new food item
// @route   POST /api/foods
// @access  Private/Admin
const createFood = async (req, res) => {
  const { name, description, price, category } = req.body;
  
  // Get upload path from file if exists, otherwise use fallback
  let image = '/uploads/food-images/default-food.png';
  if (req.file) {
    image = `/uploads/food-images/${req.file.filename}`;
  } else if (req.body.image) {
    image = req.body.image;
  }

  try {
    const food = new Food({
      name,
      description,
      price: Number(price),
      category,
      image,
    });

    const createdFood = await food.save();
    res.status(201).json(createdFood);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Update a food item
// @route   PUT /api/foods/:id
// @access  Private/Admin
const updateFood = async (req, res) => {
  const { name, description, price, category, isAvailable } = req.body;

  try {
    const food = await Food.findById(req.params.id);

    if (food) {
      food.name = name || food.name;
      food.description = description || food.description;
      food.price = price !== undefined ? Number(price) : food.price;
      food.category = category || food.category;
      food.isAvailable = isAvailable !== undefined ? JSON.parse(isAvailable) : food.isAvailable;

      if (req.file) {
        food.image = `/uploads/food-images/${req.file.filename}`;
      } else if (req.body.image) {
        food.image = req.body.image;
      }

      const updatedFood = await food.save();
      res.json(updatedFood);
    } else {
      res.status(404).json({ message: 'Food item not found' });
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// @desc    Delete a food item
// @route   DELETE /api/foods/:id
// @access  Private/Admin
const deleteFood = async (req, res) => {
  try {
    const food = await Food.findById(req.params.id);

    if (food) {
      await Food.deleteOne({ _id: food._id });
      res.json({ message: 'Food item removed' });
    } else {
      res.status(404).json({ message: 'Food item not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export { getFoods, getFoodById, createFood, updateFood, deleteFood };
