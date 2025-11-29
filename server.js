require("dotenv").config();
const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const session = require("express-session");
const passport = require("passport");
const GitHubStrategy = require("passport-github2").Strategy;
const { connectToDatabase } = require("./data/database");

const app = express();

// Middleware
app.use(bodyParser.json());
app.use(cors());

// Session
app.use(session({
    secret: process.env.SESSION_SECRET || "secret",
    resave: false,
    saveUninitialized: true
}));

// Initialize Passport
app.use(passport.initialize());
app.use(passport.session());

// Passport GitHub Strategy
passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID,
    clientSecret: process.env.GITHUB_CLIENT_SECRET,
    callbackURL: process.env.CALLBACK_URL
}, (accessToken, refreshToken, profile, done) => {
    return done(null, profile);
}));

// Serialize/Deserialize user
passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((user, done) => done(null, user));

// Routes
app.use("/", require("./routes"));
app.get("/", (req, res) => {
    if (req.user) {
        res.send(`Logged in as ${req.user.username || req.user.displayName || "unknown"}`);
    } else {
        res.send("Not logged in");
    }
});

// GitHub OAuth login route
app.get("/github",
    passport.authenticate("github", { scope: ["user:email"] })
);

// GitHub OAuth callback route
app.get("/github/callback",
    passport.authenticate("github", { failureRedirect: "/" }),
    (req, res) => {
        // User is authenticated and session is set
        res.redirect("/");
    }
);

// Logout route
app.get("/logout", (req, res, next) => {
    req.logout(err => {
        if (err) return next(err);
        res.redirect("/");
    });
});

// Start server
const port = process.env.PORT || 3000;
connectToDatabase().then(() => {
    app.listen(port, () => {
        console.log(`Database is listening and node running on ${port}`);
    });
});
