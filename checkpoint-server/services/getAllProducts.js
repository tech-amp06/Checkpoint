import db from '../postgres/db.js';

const getAllProducts = async (req, res) => {
  try {
    const result = await db.query('SELECT * FROM public.products');
    return res.status(200).json(result.rows);
  } catch (error) {
    console.error('Error fetching products:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}

export default getAllProducts;