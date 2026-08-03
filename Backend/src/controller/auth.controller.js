import userModel from "../models/auth.model.js";
import jwt from "jsonwebtoken";

const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    const isAlreadyRegistered = await userModel.findOne({
      $or: [
        { email: email },
        // { username: username }
      ],
    });

    if (isAlreadyRegistered) {
      return res.status(400).json({
        message: ` alreayd registered with this ${username}, try to login`,
      });
    }

    const user = await userModel.create({
      username: username,
      email: email,
      password: password,
    });

    res.status(201).json({
      message: " user registered successfully",
      user,
    });
  } catch (error) {
    console.log(error);
  }
};

const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await userModel.findOne({
      email,
    });

    if (!user) {
      return res.status(400).json({
        message: "user not registered",
      });
    }

    if (user.password !== password) {
      return res.status(400).json({
        message: "invalid password, try again !",
      });
    }

    // token generate to cookie
    const token = jwt.sign({ email }, process.env.JWT_SECRET_KEY, {
      expiresIn: "2d",
    });
    // Set Cookie
    res.cookie("token", token, {
      httpOnly: true, // JS se access nahi ho sakta
      secure: false, // production me true
      sameSite: "strict",
      maxAge: 24 * 60 * 60 * 1000,
    });

    // console.log(token);
    // res.status(200).json({
    //   message: "user login successfully ",
    // });
  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "server error !",
    });
  }
};

export { registerUser, loginUser };
