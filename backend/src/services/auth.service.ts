import * as bcrypt from 'bcrypt';
import * as jwt from 'jsonwebtoken';
import { User, Tenant, Role, UserTenantRole } from '../models';

export class AuthService {
  private readonly jwtSecret = process.env.JWT_SECRET || 'super-secret-key';
  
  public async login(email: string, password: string, tenantId: string) {
    const user = await User.findOne({ where: { email } });
    
    if (!user) {
      throw new Error('Invalid email or password');
    }
    
    const isValidPassword = await bcrypt.compare(password, user.passwordHash);
    
    if (!isValidPassword) {
      throw new Error('Invalid email or password');
    }
    
    // Check if user belongs to this tenant and get role
    const userTenantRole = await UserTenantRole.findOne({
      where: { userId: user.id, tenantId }
    });
    
    if (!userTenantRole) {
      throw new Error('User does not have access to this tenant');
    }
    
    const role = await Role.findByPk(userTenantRole.roleId);
    
    const token = jwt.sign(
      { 
        userId: user.id, 
        email: user.email, 
        tenantId,
        role: role?.name,
        permissions: role?.permissions
      }, 
      this.jwtSecret, 
      { expiresIn: '1d' }
    );
    
    return {
      token,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: role?.name
      }
    };
  }
}
