import Shop from '../models/Shop.js';
import Product from '../models/Product.js';

// @desc    Global search for shops and products
// @route   GET /api/search
// @access  Public
export const globalSearch = async (req, res) => {
  try {
    const { q, lat, lng, distance, city, category } = req.query;
    
    let shopQuery = {};
    let productQuery = {};

    // 1. Text Search (if q is provided and not 'all')
    if (q && q !== 'all') {
      const searchQuery = { $regex: q, $options: 'i' };
      shopQuery.$or = [
        { name: searchQuery },
        { category: searchQuery },
        { description: searchQuery }
      ];
      productQuery.$or = [
        { name: searchQuery },
        { category: searchQuery },
        { description: searchQuery }
      ];
    }

    // 2. City Filter
    if (city) {
      shopQuery.city = { $regex: city, $options: 'i' };
    }

    // 3. Category Filter
    if (category) {
      shopQuery.category = category;
      productQuery.category = category;
    }

    // 4. Geo Search (for shops)
    if (lat && lng) {
      const maxDistance = distance ? parseInt(distance) * 1000 : 5000;
      shopQuery.location = {
        $near: {
          $geometry: { type: 'Point', coordinates: [parseFloat(lng), parseFloat(lat)] },
          $maxDistance: maxDistance
        }
      };
    }

    // Execute Shop Search
    const shops = await Shop.find(shopQuery).limit(20);

    // Execute Product Search
    const products = await Product.find(productQuery).populate('shop', 'name location address').limit(20);

    res.json({
      success: true,
      data: {
        shops,
        products
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
