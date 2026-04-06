import db from '../postgres/db.js';

const addProduct = async (req, res) => {
  const { 
		name,
		brand,
		category,
		price,
		discount_percent,
		image_url,
		description
  } = req.body;

  try {
    const productId = await db.query('SELECT MAX(id) FROM public.products');

    const result = await db.query(
      'INSERT INTO public.products (id, name, brand, category, price, discount_percent, image_url, description) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *',
      [productId.rows[0].max + 1, name, brand, category, price, discount_percent, image_url, description]
    );
    return res.status(201).json({ message: 'Product added successfully', productId: result.rows[0].id });
  } catch (error) {
    console.error('Error adding product:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}

export default addProduct;