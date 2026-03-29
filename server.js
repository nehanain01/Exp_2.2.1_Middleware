const express =
require("express");

const cors =
require("cors");

const logger =
require("./middleware/logger");

const auth =
require("./middleware/auth");

const errorHandler =
require("./middleware/errorHandler");

const userRoutes =
require("./routes/userRoutes");

const app =
express();

app.use(cors());

app.use(express.json());

/* Logging middleware */

app.use(logger);

/* Public route */

app.get(
    "/",
    (req, res) => {

        res.send(
            "Server running"
        );

    }
);

/* Protected route */

app.use(
    "/api/users",
    auth,
    userRoutes
);

/* Error middleware */

app.use(errorHandler);

app.listen(
    3000,
    () => {

        console.log(
            "Server running on port 3000"
        );

    }
);