import ratelimit from "../config/upstash.js"

const rateLimiter = async (req, res, next) => {
    try {

        //replace 'my-limit-key' to userId to rate limit each user
        const { success } = await ratelimit.limit("my-limit-key");

        //exceeds rate limit
        if (!success) {
            return res.status(429).json({ message: "Too many requests" });
        }

        //call next function when everything fine
        next();

    } catch (error) {
        console.log("Error in rateLimiter", error)
        next(error)
    }
}

export default rateLimiter