import { sql } from '../../db';
import type { RUser, User } from '../../types';
import bcrypt from 'bcrypt';

class AuthService {
   async createUser(user: RUser & { password: string }) {
      // User data=> database=>return
      const { name, email, age, role, password } = user;

      const hash = await bcrypt.hash(password, 10);

      const result = await sql`
      
         INSERT INTO users(name,email,passwordHash, age, role)

         VALUES (${name}, ${email}, ${hash}, ${age},  COALESCE(${role},'user'))

         RETURNING id, name, age, role
      `;
      console.log('create res', result);
      return result;
   }

   async validateUser(email: string, password: string) {
      const res = await sql`
         SELECT * FROM users WHERE email= ${email}
      
      `;

      if (!res.length) {
         return null;
      }

      
      
      const { passwordHash,...user } = res[0] as User;

      const isPasswordValid = await bcrypt.compare(password, passwordHash);

      return isPasswordValid ? user : null;
   }
}

export default new AuthService();
