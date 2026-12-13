import { Router } from "express";
import { registerUser ,loginUser,getMeController,logoutController} from "../controller/auth.controller.js";
const authRouter=Router();
import {validateUserRegister, validateLoginUser} from "../validation/auth.validation.js";
import authUser from "../middleware/auth.middleware.js";
import passport from "passport";
import { googleCallbackController } from "../controller/auth.controller.js";

/**
 * @route POST /api/auth/register
 * @desc Register a new user
 */
authRouter.post("/register",validateUserRegister,registerUser);

/**
 * @routes POST /api/auth/login
 * @desc Login a user
 */
authRouter.post("/login",validateLoginUser,loginUser);

/**
 * @routes POST /api/auth/getMe
 * @desc To get user details
 */
authRouter.get("/getMe",authUser,getMeController);

/**
 * @routes POST /api/auth/logout
 * @desc to logout user
 */
authRouter.post("/logout",authUser,logoutController)


/**
 * @route GET /api/auth/google
 * @desc Start Google login
 */
authRouter.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"], session: false })
);

/**
 * @route GET /api/auth/google/callback
 * @desc Google redirects here after login
 */
authRouter.get(
  "/google/callback",
  passport.authenticate("google", {
    session: false,
    failureRedirect: `${process.env.CLIENT_URL}/login`,
  }),
  googleCallbackController
);
export default authRouter;