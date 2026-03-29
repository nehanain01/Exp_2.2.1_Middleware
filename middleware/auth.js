const auth = (req, res, next) => {

    const token =
        req.headers["authorization"];

    if (!token) {

        return res.status(401).json({
            message: "Unauthorized"
        });

    }

    if (token !== "mytoken") {

        return res.status(403).json({
            message: "Invalid token"
        });

    }

    next();

};

module.exports = auth;