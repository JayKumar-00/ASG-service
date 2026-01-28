import { Permission } from './permissions.enum';
import { Role } from 'src/auth/roles/roles.enum';

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  ADMIN: Object.values(Permission),

  OPERATOR: [
    Permission.INWARD_CREATE,
    Permission.OUTWARD_CREATE,
    Permission.INVENTORY_VIEW,
    Permission.LABOUR_CREATE,
  ],

  SUPERVISOR: [
    Permission.INWARD_APPROVE,
    Permission.OUTWARD_APPROVE,
    Permission.INVENTORY_VIEW,
    Permission.INVENTORY_EDIT,
  ],

  ACCOUNTS: [
    Permission.REPORT_VIEW,
    Permission.REPORT_EXPORT,
    Permission.DO_REPORT_VIEW,
    Permission.DO_REPORT_EXPORT,
  ],
};
