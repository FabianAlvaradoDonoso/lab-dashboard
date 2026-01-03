import { betterAuth } from 'better-auth'
import { nextCookies } from 'better-auth/next-js'
import { Pool } from 'pg'

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

export const auth = betterAuth({
  database: pool,
  trustedOrigins: [process.env.BETTER_AUTH_URL!],
  secret: process.env.BETTER_AUTH_SECRET,
  emailAndPassword: {
    enabled: true,
    async sendResetPassword(user, url) {
      console.log('Reset password email:', user, url)
    },
  },
  user: {
    additionalFields: {
      username: {
        type: 'string',
        required: false,
      },
    },
  },
  plugins: [nextCookies()],
})
