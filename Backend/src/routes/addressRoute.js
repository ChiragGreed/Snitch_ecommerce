import express from 'express';
import { addAddress, getAddressById, getMyAddresses, removeAddress, updateAddress } from '../controllers/addressController.js';
import { verifyToken } from '../middlewares/authMiddleware.js';

const addressRouter = express.Router();

addressRouter.post('/myAddress', verifyToken, addAddress);

addressRouter.get('/myAddress', verifyToken, getMyAddresses);

addressRouter.put('/:addressId', verifyToken, updateAddress);

addressRouter.delete('/:addressId', verifyToken, removeAddress);

addressRouter.get('/:addressId', verifyToken, getAddressById);

export default addressRouter;
