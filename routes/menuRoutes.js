const express = require('express');
const router = express.Router();
const Category = require('../models/Category');
const SubCategory = require('../models/SubCategory');
const Item = require('../models/Item');

router.post('/category', async (req, res) => {
  try {
    const category = new Category(req.body);
    await category.save();
    res.status(201).json(category);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/category', async (req, res) => {
  try {
    const categories = await Category.find();
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/category/find', async (req, res) => {
  try {
    const { id, name } = req.query;
    let query = {};
    if (id) query._id = id;
    else if (name) query.name = name;
    
    const category = await Category.findOne(query);
    if (!category) return res.status(404).json({ message: 'Category not found' });
    res.json(category);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.put('/category/:id', async (req, res) => {
  try {
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(category);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/subcategory', async (req, res) => {
  try {
    if (req.body.taxApplicability === undefined || req.body.tax === undefined) {
        const parentCategory = await Category.findById(req.body.categoryId);
        if (!parentCategory) return res.status(404).json({error: "Parent category not found"});
        
        if (req.body.taxApplicability === undefined) req.body.taxApplicability = parentCategory.taxApplicability;
        if (req.body.tax === undefined) req.body.tax = parentCategory.tax;
    }

    const subCategory = new SubCategory(req.body);
    await subCategory.save();
    res.status(201).json(subCategory);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/subcategory', async (req, res) => {
  try {
    const subCategories = await SubCategory.find();
    res.json(subCategories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/subcategory/category/:categoryId', async (req, res) => {
  try {
    const subCategories = await SubCategory.find({ categoryId: req.params.categoryId });
    res.json(subCategories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/subcategory/find', async (req, res) => {
    try {
      const { id, name } = req.query;
      let query = {};
      if (id) query._id = id;
      else if (name) query.name = name;
      
      const subCategory = await SubCategory.findOne(query);
      if (!subCategory) return res.status(404).json({ message: 'Sub-Category not found' });
      res.json(subCategory);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

router.put('/subcategory/:id', async (req, res) => {
  try {
    const subCategory = await SubCategory.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(subCategory);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post('/item', async (req, res) => {
  try {
    const item = new Item(req.body);
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.get('/item', async (req, res) => {
  try {
    const items = await Item.find();
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});
router.get('/item/category/:categoryId', async (req, res) => {
  try {
    const items = await Item.find({ categoryId: req.params.categoryId });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/item/subcategory/:subCategoryId', async (req, res) => {
  try {
    const items = await Item.find({ subCategoryId: req.params.subCategoryId });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

router.get('/item/find', async (req, res) => {
    try {
      const { id, name } = req.query;
      let query = {};
      if (id) query._id = id;
      else if (name) query.name = { $regex: new RegExp(name, "i") }; 
      
      const item = await Item.findOne(query);
      if (!item) return res.status(404).json({ message: 'Item not found' });
      res.json(item);
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  });

router.put('/item/:id', async (req, res) => {
  try {
    if(req.body.baseAmount && req.body.discount !== undefined) {
         req.body.totalAmount = req.body.baseAmount - req.body.discount;
    }
    const item = await Item.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(item);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});
router.get('/search', async (req, res) => {
  try {
    const { name } = req.query;
    const items = await Item.find({ name: { $regex: new RegExp(name, "i") } });
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;