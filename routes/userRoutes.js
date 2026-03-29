const express =
require("express");

const router =
express.Router();

router.get(
    "/",
    (req, res) => {

        res.json({
            message:
            "User route working"
        });

    }
);

router.get(
    "/error",
    (req, res) => {

        throw new Error(
            "Test error"
        );

    }
);

module.exports =
router;