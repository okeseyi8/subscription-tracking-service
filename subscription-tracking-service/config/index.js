import { config } from "dotenv";
// import { config } from "";

config({
    path: `./.env.${process.env.NODE_ENV || "development"}`,
})

export const {PORT, NODE_ENV} = process.env;