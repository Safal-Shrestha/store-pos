/**
 * @type {import('node-pg-migrate').ColumnDefinitions | undefined}
 */
export const shorthands = undefined;

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const up = (pgm) => {
    pgm.createTable('customer_cylinder_deposits', {
        customer_cylinder_deposit_id: {
            type: 'uuid',
            primaryKey: true,
            default: pgm.func('gen_random_uuid()'),
        },
        customer_id: {
            type: 'uuid',
            notNull: true,
            references: 'customers(customer_id)',
            onDelete: 'RESTRICT',
            onUpdate: 'CASCADE',
        },
        sale_gas_id: {
            type: 'uuid',
            references: 'sale_gas(sale_gas_id)',
            onDelete: 'SET NULL',
            onUpdate: 'CASCADE',
        },
        cylinder_type_id: {
            type: 'uuid',
            notNull: true,
            references: 'cylinder_types(cylinder_type_id)',
            onDelete: 'RESTRICT',
            onUpdate: 'CASCADE',
        },
        quantity: {
            type: 'numeric(14, 3)',
            notNull: true,
            check: 'quantity > 0',
        },
        deposit_per_cylinder: {
            type: 'numeric(14, 2)',
            notNull: true,
            check: 'deposit_per_cylinder > 0',
        },
        total_deposit: {
            type: 'numeric(14, 2)',
            notNull: true,
            check: 'total_deposit > 0',
        },
        created_at: {
            type: 'timestamptz',
            notNull: true,
            default: pgm.func('now()'),
        },
    });
    pgm.createIndex('customer_cylinder_deposits', 'customer_id', { name: 'idx_cylinder_deposits_customer' });
    pgm.createIndex('customer_cylinder_deposits', 'cylinder_type_id', { name: 'idx_cylinder_deposits_type' });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropIndex('customer_cylinder_deposits', 'cylinder_type_id', { name: 'idx_cylinder_deposits_type' });
    pgm.dropIndex('customer_cylinder_deposits', 'customer_id', { name: 'idx_cylinder_deposits_customer' });
    pgm.dropTable('customer_cylinder_deposits');
};
