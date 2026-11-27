import express from 'express';
import { addAddress, getAddressById, getMyAddresses } from '../controllers/addressController.js';
import { verifyToken } from '../middlewares/authMiddleware.js';

const addressRouter = express.Router();

addressRouter.post('/myAddress', verifyToken, addAddress);
addressRouter.get('/myAddress', verifyToken, getMyAddresses);
addressRouter.get('/:addressId', verifyToken, getAddressById);

export default addressRouter;
