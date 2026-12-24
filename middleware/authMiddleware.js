
const authMiddleware = (req, res, next) => {
    console.log("AUTH MIDDLEWARE CALLED");
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Basic ")) {
        return res.status(401).json({
            message: "Authentication required"
        });
    }

    const credentials = Buffer.from(
        authHeader.split(" ")[1],
        "base64"
    ).toString("utf8");

    const [username, password] = credentials.split(":");

    if (
        username !== process.env.AUTH_USERNAME ||
        password !== process.env.AUTH_PASSWORD
    ) {
        return res.status(401).json({
            message: "Invalid credentials"
        });
    }

    next();
};

module.exports = authMiddleware;
