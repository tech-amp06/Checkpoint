import { Router } from 'express'
import getAllProducts from '../services/getAllProducts.js';
import addProduct from '../services/addProduct.js';
import deleteProduct from '../services/deleteProduct.js';
import updateProduct from '../services/updateProduct.js';

const router = Router()

router.get('/get-all-products', async (req, res) => {
  return getAllProducts(req, res);
});

router.post('/add-product', async (req, res) => {
  return addProduct(req, res);
});

router.delete('/delete-product/:id', async (req, res) => {
  return deleteProduct(req, res);
});

router.put('/update-product/:id', async (req, res) => {
  return updateProduct(req, res);
});

export default router;