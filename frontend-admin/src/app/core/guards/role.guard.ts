import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';

// In a real application, you'd get this from an AuthService that decodes the JWT
const getCurrentUserRole = () => 'admin'; 

export const roleGuard = (allowedRoles: string[]): CanActivateFn => {
  return (route, state) => {
    const router = inject(Router);
    const userRole = getCurrentUserRole();
    
    if (allowedRoles.includes(userRole)) {
      return true;
    }
    
    // Redirect to dashboard or unauthorized page if they don't have access
    return router.parseUrl('/dashboard');
  };
};
