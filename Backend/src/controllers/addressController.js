import mongoose from 'mongoose';
import addressModel from '../models/addressModel.js';
import userModel from '../models/userModel.js';



export const addAddress = async (req, res) => {
    try {
        const user = await userModel.findById(req.user);

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        if (!req.body.address || typeof req.body.address !== 'object' || Array.isArray(req.body.address)) {
            return res.status(400).json({
                success: false,
                message: 'Address details are required'
            });
        }

        const address = await addressModel.create({ address: req.body.address });

        user.address.push(address._id);
        await user.save();

        return res.status(201).json({
            success: true,
            message: 'Address added successfully',
            address
        });
    } catch (error) {
        if (error.name === 'ValidationError' || error.name === 'CastError') {
            return res.status(400).json({
                success: false,
                message: 'Invalid address details',
                error: error.message
            });
        }

        console.error('Add address error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to add address'
        });
    }
};

export const getMyAddresses = async (req, res) => {
    try {
        const user = await userModel.findById(req.user).select('address');

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        const addresses = await addressModel.find({
            _id: { $in: user.address }
        });

        return res.status(200).json({
            success: true,
            addresses
        });
    } catch (error) {
        console.error('Get user addresses error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch addresses'
        });
    }
};

export const getAddressById = async (req, res) => {
    try {
        const { addressId } = req.params;

        if (!mongoose.Types.ObjectId.isValid(addressId)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid address ID'
            });
        }

        const user = await userModel.findById(req.user).select('address');

        if (!user) {
            return res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        const belongsToUser = user.address.some(
            id => id.toString() === addressId.toLowerCase()
        );

        if (!belongsToUser) {
            return res.status(404).json({
                success: false,
                message: 'Address not found'
            });
        }

        const address = await addressModel.findById(addressId);

        if (!address) {
            return res.status(404).json({
                success: false,
                message: 'Address not found'
            });
        }

        return res.status(200).json({
            success: true,
            address
        });
    } catch (error) {
        console.error('Get address error:', error);

        return res.status(500).json({
            success: false,
            message: 'Failed to fetch address'
        });
    }
};
