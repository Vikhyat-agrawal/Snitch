import userModel from '../models/user.model.js';
import bcrypt from 'bcrypt';
import { generateAccessToken, generateRefreshToken ,readrefreshToken} from '../utils/auth.util.js';

export const registerUser = async (req, res) => {
    try {
        const {email, name, password} = req.body;
        const isUserAlreadyExists = await userModel.findOne({email});
        if (isUserAlreadyExists) {
            return res.status(400).json({
                message: 'User with this email already exists',
                errors : [
                    {
                        field: 'email',
                        message: 'User with this email already exists'
                    }
                ]
            });
        }


        const hashedPassword = await bcrypt.hash(password, 12);
        const user = await userModel.create({
            email,
            name,
            passwordhash: hashedPassword,
        });

        const accessToken = generateAccessToken({
            userId: user._id,
            role: user.role
        })

        const refreshToken = generateRefreshToken({
            userId: user._id,
            role: user.role
        })

        res.cookie("refreshToken", refreshToken, {
            httpOnly: true
        });

        await userModel.findByIdAndUpdate(user._id, 
            { refreshToken }
        );

        res.status(201).json({
            message: 'User registered successfully',
            user: {
                id: user._id,
                email: user.email,
                name: user.name,
                passwordhash: user.passwordhash,
                role: user.role
            },
            accessToken
        });

    } catch (error) {
        console.error('Error registering user:', error);
        res.status(500).json({message: 'Internal server error'});
    }
}

export const loginUser = async (req, res) => {
    const {email, password} = req.body;
    const user = await userModel.findOne({email});

    if (!user) {
        return res.status(400).json({
            message: 'User with this email does not exist',
        });
    }

    const isPasswordValid = await bcrypt.compare(password, user.passwordhash);

    if (!isPasswordValid) {
        return res.status(400).json({
            message: 'Invalid email or password',
        });
    }

    const accessToken = generateAccessToken({
        userId: user._id,
        role: user.role
    })

    const refreshToken = generateRefreshToken({
        userId: user._id,
        role: user.role
    })

    res.cookie("refreshToken", refreshToken, {
        httpOnly: true
    });

    await userModel.findByIdAndUpdate(user._id, 
        { refreshToken }
    );

    res.status(200).json({
        message: 'User logged in successfully',
        user: {
            id: user._id,
            email: user.email,
            name: user.name,
            passwordhash: user.passwordhash,
            role: user.role
        },
        accessToken
    });
}
export const refreshToken = async (req, res) => {
    const refreshToken = req.cookies.refreshToken;

    if (!refreshToken) {
        return res.status(401).json({ message: 'Refresh token not provided' });
    }
    try{
        const decoded = readrefreshToken(refreshToken);

        const {userId, role} = decoded;

        const user = await userModel.findById(userId);

        if (refreshToken != user.refreshToken){
                await userModel.findByIdAndUpdate(userId,{
                    refreshToken: null
                });
            return res.status(401).json({ message: 'Invalid refresh token' });
        }

        const newAccessToken = generateAccessToken({userId, role});
        const newRefreshToken = generateRefreshToken({userId, role});

        res.cookie("refreshToken", newRefreshToken, {
            httpOnly: true
        });

        await userModel.findByIdAndUpdate(userId, {
            refreshToken: newRefreshToken
        });
        res.status(200).json({
            message: 'Tokens refreshed successfully',
            accessToken: newAccessToken
        });

    }catch(error){
        console.error('Refresh token validation failed:', error);
        return res.status(401).json({ message: 'Invalid refresh token' });
    }

};

export const getMe = async (req, res) => {

    const {userId, role}= req.user;
    const user = await userModel.findById(userId);

    res.status(200).json({
        message: 'User fetched successfully',
        user: {
            id: user._id,
            email: user.email,
            name: user.name,
            role: user.role
        }
    });
}