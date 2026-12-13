import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import userModel from "../model/user.model.js";

passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: process.env.GOOGLE_CALLBACK_URL,
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails?.[0]?.value;
        const verified =
          profile.emails?.[0]?.verified ?? profile._json?.email_verified;

        if (!email) return done(null, false);

        // 1. Pehle googleId se dhundo
        let user = await userModel.findOne({ googleId: profile.id });
        if (user) return done(null, user);

        // 2. Email se dhundo (account linking, sirf verified email pe)
        user = await userModel.findOne({ email });
        if (user) {
          if (!verified) return done(null, false);
          user.googleId = profile.id;
          await user.save();
          return done(null, user);
        }

        // 3. Naya user banao (password nahi)
        user = await userModel.create({
          name: profile.displayName,
          email,
          googleId: profile.id,
        });
        return done(null, user);
      } catch (err) {
        return done(err);
      }
    }
  )
);