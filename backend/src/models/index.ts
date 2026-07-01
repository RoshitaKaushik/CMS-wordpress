import { Tenant } from './tenant.model';
import { User } from './user.model';
import { Role } from './role.model';
import { UserTenantRole } from './user-tenant-role.model';
import { ContentType } from './content-type.model';
import { ContentItem } from './content-item.model';
import { Media } from './media.model';
import { Form } from './form.model';
import { FormSubmission } from './form-submission.model';
import { Page } from './page.model';
import { Theme } from './theme.model';

// Setup Relationships
User.belongsToMany(Tenant, { through: UserTenantRole, foreignKey: 'userId', otherKey: 'tenantId' });
Tenant.belongsToMany(User, { through: UserTenantRole, foreignKey: 'tenantId', otherKey: 'userId' });

User.belongsToMany(Role, { through: UserTenantRole, foreignKey: 'userId', otherKey: 'roleId' });
Role.belongsToMany(User, { through: UserTenantRole, foreignKey: 'roleId', otherKey: 'userId' });

Tenant.belongsToMany(Role, { through: UserTenantRole, foreignKey: 'tenantId', otherKey: 'roleId' });
Role.belongsToMany(Tenant, { through: UserTenantRole, foreignKey: 'roleId', otherKey: 'tenantId' });

Tenant.hasMany(ContentType, { foreignKey: 'tenantId' });
ContentType.belongsTo(Tenant, { foreignKey: 'tenantId' });

ContentType.hasMany(ContentItem, { foreignKey: 'contentTypeId' });
ContentItem.belongsTo(ContentType, { foreignKey: 'contentTypeId' });

Tenant.hasMany(Media, { foreignKey: 'tenantId' });
Media.belongsTo(Tenant, { foreignKey: 'tenantId' });

Tenant.hasMany(Form, { foreignKey: 'tenantId' });
Form.belongsTo(Tenant, { foreignKey: 'tenantId' });

Form.hasMany(FormSubmission, { foreignKey: 'formId' });
FormSubmission.belongsTo(Form, { foreignKey: 'formId' });

Tenant.hasMany(Page, { foreignKey: 'tenantId' });
Page.belongsTo(Tenant, { foreignKey: 'tenantId' });

Tenant.hasMany(Theme, { foreignKey: 'tenantId' });
Theme.belongsTo(Tenant, { foreignKey: 'tenantId' });

export { Tenant, User, Role, UserTenantRole, ContentType, ContentItem, Media, Form, FormSubmission, Page, Theme };
