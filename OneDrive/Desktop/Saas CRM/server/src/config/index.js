// src/config/index.js
const path = require('path');
const dotenv = require('dotenv');
const Joi = require('joi');


// Load .env from project root (server/.env)
dotenv.config({ path: path.resolve(process.cwd(), '.env') });


const envSchema = Joi.object({
NODE_ENV: Joi.string().valid('development','production','test').default('development'),
PORT: Joi.number().default(4000),
MONGO_URI: Joi.string().required(),
JWT_SECRET: Joi.string().required(),
JWT_ACCESS_EXPIRES: Joi.string().default('15m'),
JWT_REFRESH_EXPIRES: Joi.string().default('30d'),
FRONTEND_ORIGIN: Joi.string().default('http://localhost:3000'),
STRIPE_SECRET_KEY: Joi.string().allow('', null),
STRIPE_WEBHOOK_SECRET: Joi.string().allow('', null),
DOCKER_IMAGE_NAME: Joi.string().default('saas-crm-server')
}).unknown();


const { value: env, error } = envSchema.validate(process.env);
if (error) {
console.error('Config validation error:', error.message);
throw new Error(`Config validation error: ${error.message}`);
}


module.exports = {
env: env.NODE_ENV,
port: env.PORT,
mongoUri: env.MONGO_URI,
jwt: {
secret: env.JWT_SECRET,
accessExpires: env.JWT_ACCESS_EXPIRES,
refreshExpires: env.JWT_REFRESH_EXPIRES
},
frontendOrigin: env.FRONTEND_ORIGIN,
stripe: {
secretKey: env.STRIPE_SECRET_KEY,
webhookSecret: env.STRIPE_WEBHOOK_SECRET
},
dockerImage: env.DOCKER_IMAGE_NAME
};