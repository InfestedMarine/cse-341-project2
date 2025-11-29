const isAuthenticated = (req, res, next) => {
    if (!req.isAuthenticated()) {
        return res.status(401).json({ error: "You do not have access to this resource" });
    }
    next();
}

module.exports = {
    isAuthenticated
};
