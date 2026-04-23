import Shop from '../models/Shop.js';
import User from '../models/User.js';

// @desc    Create a new shop
// @route   POST /api/shops
// @access  Private/ShopOwner
export const createShop = async (req, res) => {
  try {
    const { name, address, city, category, description, openingHours, coordinates } = req.body;

    const shop = await Shop.create({
      name,
      owner: req.user.id,
      address,
      city,
      category,
      description,
      openingHours,
      location: {
        type: 'Point',
        coordinates: coordinates // [longitude, latitude]
      }
    });

    res.status(201).json({ success: true, data: shop });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all shops (with filters)
// @route   GET /api/shops
// @access  Public
export const getShops = async (req, res) => {
  try {
    let query = {};
    
    // Filtering by category
    if (req.query.category) {
      query.category = req.query.category;
    }

    // Filtering by city
    if (req.query.city) {
      query.city = { $regex: req.query.city, $options: 'i' };
    }

    // Nearby search (optional)
    if (req.query.lat && req.query.lng) {
      const lat = parseFloat(req.query.lat);
      const lng = parseFloat(req.query.lng);
      const maxDistance = req.query.distance ? parseInt(req.query.distance) * 1000 : 5000; // default 5km

      query.location = {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [lng, lat]
          },
          $maxDistance: maxDistance
        }
      };
    }

    const shops = await Shop.find(query).populate('owner', 'name email');
    res.json({ success: true, count: shops.length, data: shops });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single shop
// @route   GET /api/shops/:id
// @access  Public
export const getShop = async (req, res) => {
  try {
    const shop = await Shop.findById(req.params.id).populate('owner', 'name email');
    if (!shop) {
      return res.status(404).json({ success: false, message: 'Shop not found' });
    }
    
    // Increment views
    shop.views += 1;
    await shop.save();

    res.json({ success: true, data: shop });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update shop
// @route   PUT /api/shops/:id
// @access  Private/Owner
export const updateShop = async (req, res) => {
  try {
    let shop = await Shop.findById(req.params.id);
    if (!shop) {
      return res.status(404).json({ success: false, message: 'Shop not found' });
    }

    // Make sure user is shop owner
    if (shop.owner.toString() !== req.user.id) {
      return res.status(401).json({ success: false, message: 'Not authorized' });
    }

    shop = await Shop.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true
    });

    res.json({ success: true, data: shop });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Delete shop
// @route   DELETE /api/shops/:id
// @access  Private/Owner
export const deleteShop = async (req, res) => {
  try {
    const shop = await Shop.findById(req.params.id);
    if (!shop) {
      return res.status(404).json({ success: false, message: 'Shop not found' });
    }

    if (shop.owner.toString() !== req.user.id) {
      return res.status(401).json({ success: false, message: 'Not authorized' });
    }

    await shop.deleteOne();
    res.json({ success: true, message: 'Shop deleted' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
