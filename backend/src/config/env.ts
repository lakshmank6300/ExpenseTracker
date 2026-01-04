import dotenv from "dotenv"

dotenv.config();

export const ENV = {
    PORT : process.env.PORT || 5000,
    MONGO_URI: process.env.MONGO_URI || "",
    SECRET_KEY: process.env.SECRET_KEY || "Secret Key",
    JWT_EXPIRES_IN: process.env.JWT_EXPIRES_IN || '7d'
}