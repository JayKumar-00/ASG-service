// import {
//   CanActivate,
//   ExecutionContext,
//   ForbiddenException,
//   Injectable,
// } from '@nestjs/common';
// import { Reflector } from '@nestjs/core';
// import { PERMISSIONS_KEY } from '../decorators/permissions.decorator';
// import { Permission } from '../permissions/permissions.enum';

// @Injectable()
// export class PermissionsGuard implements CanActivate {
//   constructor(private reflector: Reflector) {}

//   //   canActivate(context: ExecutionContext): boolean {
//   //     const requiredPermissions = this.reflector.getAllAndOverride<Permission[]>(
//   //       PERMISSIONS_KEY,
//   //       [context.getHandler(), context.getClass()],
//   //     );

//   //     if (!requiredPermissions) return true;

//   //     const { user } = context.switchToHttp().getRequest();

//   //     const hasPermission = requiredPermissions.every((p) =>
//   //       user.permissions?.includes(p),
//   //     );

//   //     if (!hasPermission) {
//   //       throw new ForbiddenException('Insufficient permissions');
//   //     }

//   //     return true;
//   //   }
//   canActivate(context: ExecutionContext): boolean {
//     const requiredPermissions = this.reflector.getAllAndOverride<Permission[]>(
//       PERMISSIONS_KEY,
//       [context.getHandler(), context.getClass()],
//     );

//     if (!requiredPermissions) return true;

//     const { user } = context.switchToHttp().getRequest();

//     // 🔥 ADMIN bypass
//     if (user.role === 'ADMIN') {
//       return true;
//     }

//     const hasPermission = requiredPermissions.every((p) =>
//       user.permissions?.includes(p),
//     );

//     if (!hasPermission) {
//       throw new ForbiddenException('Insufficient permissions');
//     }

//     return true;
//   }
// }

import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { PERMISSIONS_KEY } from '../decorators/permissions.decorator';
import { Permission } from '../permissions/permissions.enum';
import { ROLE_PERMISSIONS } from '../permissions/role-permissions';

@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredPermissions = this.reflector.getAllAndOverride<Permission[]>(
      PERMISSIONS_KEY,
      [context.getHandler(), context.getClass()],
    );

    // No permissions required → allow
    if (!requiredPermissions || requiredPermissions.length === 0) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    if (!user) {
      throw new UnauthorizedException('User not authenticated');
    }

    // 🔥 ADMIN full access
    if (user.role === ROLE_PERMISSIONS.ADMIN) {
      return true;
    }

    if (!Array.isArray(user.permissions)) {
      throw new ForbiddenException('Permissions not assigned');
    }

    const hasPermission = requiredPermissions.every((permission) =>
      user.permissions.includes(permission),
    );

    if (!hasPermission) {
      throw new ForbiddenException('Insufficient permissions');
    }

    return true;
  }
}
