import { Router } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import { SigninSchema } from "../../types";
import { sendSigninEmail } from "../../mail";
const router = Router();

router.post("/signup", async (req, res) => {
    const {data, success} = SigninSchema.safeParse(req.body);

    if (!success) {
        res.status(411).json({
            message: "Incorrect inputs"
        })
        return;
    }

    const token = jwt.sign({
        email: data.email,
    }, process.env.EMAIL_JWT_SECRET!)

    if (process.env.NODE_ENV == "production") {
        await sendSigninEmail(req.body.email, token);
    } else {
        console.log(`please visit ${process.env.BACKEND_URL}/api/v1/signin/post?token=${token}`)
    }
    res.json({});
})

router.post("/signin", async (req, res) => {
    const {data, success} = SigninSchema.safeParse(req.body);

    if (!success) {
        res.status(411).json({
            message: "Incorrect inputs"
        })
        return;
    }

    const token = jwt.sign({
        email: data.email,
    }, process.env.EMAIL_JWT_SECRET!)

    if (process.env.NODE_ENV == "production") {
        await sendSigninEmail(req.body.email, token);
    } else {
        console.log(`please visit ${process.env.BACKEND_URL}/api/v1/signin/post?token=${token}`)
    }
    res.json({});
})

router.post("/signin/post", (req, res) => {
    const token = req.query.token as string;

    try {
        const { email } = jwt.verify(token, process.env.AUTH_JWT_SECRET!) as JwtPayload;
        const authToken = jwt.sign({
            email
        }, process.env.AUTH_JWT_SECRET!);
        res.cookie("token", authToken);
        res.json({})
    } catch {
        res.status(500).json({
            message: "Error while decoding jwt"
        })
    }
})

export default router;