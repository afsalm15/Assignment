import UserDetails, { IUser } from "../models/userModel";
const bcrypt = require('bcrypt');
// import bcrypt from "bcrypt";

// ------------------ GET ALL USERS ------------------
const getAllUserData = async (): Promise<any> => {
    try {
        // exclude password field
        const users = await UserDetails.find({}, { password: 0 });
        if (users.length > 0) return users;
        else throw "No Users Found!";
    } catch (error) {
        throw error;
    }
};

// ------------------ GET USER BY ID ------------------
const getUserDataById = async (data: any): Promise<any> => {
    try {
        const userId = data?.id;
        const userData = await UserDetails.findById(userId);
        if (!userData) throw "User not found!";
        return userData;
    } catch (error) {
        throw error;
    }
};

// ------------------ CREATE USER ------------------
const createUserData = async (data: IUser): Promise<any> => {
    try {
        const userExists = await UserDetails.findOne({ email: data?.email });
        if (userExists) throw "Email id is already taken!";
        const hashedPassword: string = await hashPassword(data.password)
        data.password = hashedPassword
        const userResp = await UserDetails.create(data);
        const updatedData = await UserDetails.findOne({ email: data?.email }, { password: 0 });
        return {
            status: "Created Successfully",
            id: userResp._id, // mongoose uses _id
            data: updatedData
        };
    } catch (error) {
        throw error;
    }
};

// ------------------ UPDATE USER ------------------
const updateUserData = async (data: IUser): Promise<any> => {
    try {
        const userId = data?.id;
        const user = await UserDetails.findById(userId);
        if (!user) throw "User does not exist!";

        // check if email already exists for another user
        const emailChecking = await UserDetails.findOne({
            email: data?.email,
            _id: { $ne: userId }, // $ne = not equal (like Op.ne in Sequelize)
        });
        if (emailChecking) throw "Email Id already exists!";

        Object.assign(user, data);
        const userResp = await user.save();

        return {
            status: "Updated Successfully",
            id: userResp._id,
        };
    } catch (error) {
        throw error;
    }
};

const hashPassword = async (password: any) => {
    try {
        const saltRound = Number(process.env.SALT_ROUNDS);
        const hash = await bcrypt.hash(password, saltRound);
        return hash;
    } catch (error) {
        console.log("Error occured in password hashing!", error)
        throw error;
    }
}

const loginUserData = async (data: any): Promise<any> => {
    console.log(data, 'ssssssssssss')
    try {

        let userDetails: any = await UserDetails.findOne({

            email: data?.email

        })
        console.log('userDetails', userDetails)
        if (!userDetails) throw 'User not found!';
        if (typeof data.password !== 'string') throw new Error('Password is required and must be a string.');

        let matchPassword: boolean = await comparePassword(data.password, userDetails.password);

        if (matchPassword) {
            // const token = jwt.sign({ username: userDetails.first_name, email: userDetails.email }, JWT_SECRET, { expiresIn: '1h' });
            return {
                status: "Login Successfull",
                id: userDetails.id,
                // token
            };
        } else throw 'Login Failed';

    } catch (error) {
        throw error;
    }
};

const comparePassword = async (password: string, hash: string) => {
    try {
        return await bcrypt.compare(password, hash);
    } catch (error) {
        console.log("Error occured in comparePassword!", error)
        throw error;
    }
}


export { getAllUserData, createUserData, updateUserData, getUserDataById, loginUserData };
