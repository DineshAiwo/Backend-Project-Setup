const {User,Roles,devicetoken, Sequelize} = require('../../models')
const{validateEmail,validatePhoneNumber,verificationCode} = require('../../../utills/verificationCode')
const { transporter } = require("../../config/authConfig");
const {
  generateAccessToken,
  refreshAccessToken,
  verifyRefreshToken,
  
} = require("../../../utills/jwtToken");
const {getDbError} = require('../../../utills/errorHandling')
const logIn = async (req, res) => {
    try {
      const { email, password,deviceToken } = req.body;
      // console.log("req.body", req.body);
      let whereCondition;
      if (validateEmail(email)) {
        whereCondition = { email: email };
      } else if (validatePhoneNumber(email)) {
        whereCondition = { phone: email };
      } else {
        return res.status(400).json({
          message:
            "Invalid identifier format. Please enter a valid email or phone number.",
        });
      }
  
      const user = await User.scope("test").findOne({
        include: [
          {
            model: Roles,
            required: false,
            attributes: [],
          },
        ],
        attributes: {
          include: [
            [Sequelize.col("Role.permissions"), "access"],
            [Sequelize.col("Role.name"), "role_name"],
          ],
        },
        where: whereCondition,
      });
  console.log('user',user)
      if (user) {
        if (user.dataValues.status === "1") {
          if (user.validPassword(password)) {
            delete user.dataValues.password;
            delete user.dataValues.verification_code;
            delete user.dataValues.salt;
            // delete user.dataValues.expiry_time;
            delete user.dataValues.status;
  
            if (deviceToken) {
              const token = await devicetoken.findOne({
                where: {
                  user_id: user.dataValues.id,
                  device_token: deviceToken,
                },
              });
              if (!token) {
                const { dataValues } = await devicetoken.create({
                  device_token: deviceToken,
                  user_id: user.dataValues.id,
                });
              }
            }
            if (user.dataValues) {
              res.status(200).json({
                user,
                permissions: user.dataValues.access,
                accessToken: generateAccessToken(user),
                refreshToken: refreshAccessToken(user),
              });
            } else {
              return res.status(400).json({
                message: "The user have no role so does not able to login",
              });
            }
          } else {
            return res
              .status(400)
              .json({ message: "Enter the correct password!" });
          }
        } else if (user.dataValues.status === 3) {
          return res.status(202).json({ message: "Your account is disabled." });
        } else {
          var verification_Code = verificationCode();
          var mailOptions = {
            from: "surya.v@yaacreations.com",
            to: user.dataValues.email,
            subject: " - One Time Password for Login",
            text: `Hi,
           ${verification_Code} is the One Time Password (OTP) for Login`,
          };
          transporter.sendMail(mailOptions, function (error, info) {
            if (error) {
              console.log(error);
            } else {
              console.log("Email sent: " + info.response);
            }
          });
          user.verification_code = verification_Code;
          user.expiry_time = Date.now() + 300000;
          await user.save();
          return res.status(200).json({
            message: "Please verify your account with the recent OTP received.",
          });
         
          res.status(400).json({message:"dhdh"})
        }
      } else {
        return res.status(400).json({
          message:
            "Invalid email/phone number. Please enter a valid email/phone number.",
        });
      }
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: error?.parent?.sqlMessage });
    }
  };

  const userSignup = async (req, res) => {
    try {
      const {
        firstName,
            lastName,
            email,
            password,
            contact,
            address,
            gender_type,
            dob,
            street,
            city,
            state,
            country_code,
            role_id
      } = req.body;
      const { dataValues } = await User.create({
        firstName,
        lastName,
        email,
        password,
        contact,
        address,
        street,
        salt:'',
        city,
        state,
        country_code,
        status:1,
        role_id,
        gender_type,
        dob,
      });
   
      res.json({
        userInfo: dataValues,
        message: "User successfully created",
      });
    } catch (error) {
      console.log(error);
      res.status(500).json(getDbError(error));
    }
  };

  const otpMail = async (req, res) => {
    var verification_Code = verificationCode();
    try {
      console.log("verification_Code", verification_Code);
      const { email, subject_type } = req.body;
      const user = await User.scope("test").findOne({
        where: { email },
      });
      console.log("user", user);
      if (!user) {
        return res.status(400).json({ message: "Email  does not exist" });
      } else {
        var mailOptions = {
          from: "surya.v@yaacreations.com",
          to: email,
          subject:
            subject_type == 1
              ? " - One Time Password for SignUp"
              : subject_type == 2
              ? " - Forgot Password"
              : " OTP",
          text:
            subject_type == 1
              ? `Hi,
  ${verification_Code} is the One Time Password (OTP) for SignUp`
              : subject_type == 2
              ? `Hi,
  This is your One Time Password (OTP) for reset password : ${verification_Code}`
              : `Hi,
  This is your One Time Password (OTP) : ${verification_Code}`,
        };
        transporter.sendMail(mailOptions, function (error, info) {
          if (error) {
            console.log(error);
          } else {
            console.log("Email send:" + info.response);
          }
        });
        user.verification_code = verification_Code;
        user.expiry_time = Date.now() + 300000;
        await user.save();
        res.status(200).json({
          message: "Email send with otp",
          time: 45,
        });
      }
    } catch (error) {
      console.log(error);
      res.status(500).json(getDbError(error));
    }
  };
  const otpVerification = async (req, res) => {
    try {
      const { email, verification_code } = req.body;
      let user = await User.scope("test").findOne({
        where: { email },
      });
      if (user) {
        if (new Date() >= user.dataValues.expiry_time) {
          res.status(400).json({
            message: "Otp is expired",
          });
        } else {
          // const enteredHash = encrypt_verification(verification_code);
  
          if (user.dataValues.verification_code === verification_code) {
            user.status = 1;
            await user.save();
            return res.json({ message: "Done Successfully" });
          } else {
            res.status(400).json({
              message: "Enter the correct OTP",
            });
          }
        }
      } else {
        return res.json({
          message: "Invalid email ID, Please enter the valid email ID.",
        });
      }
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: error?.parent?.sqlMessage });
    }
  };
  const forgotPassword = async (req, res) => {
    try {
      const { email, password } = req.body;
      console.log(req.body, "req.body");
      const user = await User.scope("test").findOne({
        where: { email },
      });
      if (user) {
        user.password = password;
        user.salt = " ";
        console.log(user);
        await user.save();
        console.log("dfg", user);
        return res.status(200).json({
          message: "Done successfully",
        });
      } else {
        res.status(500).json({
          message: "Invalid email ID, Please enter the valid email ID ",
        });
      }
    } catch (error) {
      console.log(error);
      res.status(500).json(getDbError(error));
    }
  };
  
  module.exports = {
    logIn,
    userSignup,
    otpMail,
    otpVerification,
    forgotPassword
  }