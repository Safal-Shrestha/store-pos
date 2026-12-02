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
    pgm.createTable('purchase_gas', {
        purchase_gas_id: {
            type: 'uuid',
            primaryKey: true,
            default: pgm.func('gen_random_uuid()'),
        },
        purchase_id: {
            type: 'uuid',
            notNull: true,
            references: 'purchases(purchase_id)',
            onDelete: 'CASCADE',
            onUpdate: 'CASCADE',
        },
        product_unit_id: {
            type: 'uuid',
            notNull: true,
            references: 'product_units(product_unit_id)',
            onDelete: 'RESTRICT',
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
        unit_cost: {
            type: 'numeric(14, 4)',
            notNull: true,
            check: 'unit_cost >= 0',
        },
        discount_amount: {
            type: 'numeric(14, 2)',
            notNull: true,
            default: 0,
            check: 'discount_amount >= 0',
        },
        line_total: {
            type: 'numeric(14, 2)',
            notNull: true,
            check: 'line_total >= 0',
        },
        cylinders_received: {
            type: 'boolean',
            notNull: true,
            default: true,
        },
        created_at: {
            type: 'timestamptz',
            notNull: true,
            default: pgm.func('now()'),
        },
    });
    pgm.createIndex('purchase_gas', 'purchase_id', { name: 'idx_purchase_gas_purchase' });
    pgm.createIndex('purchase_gas', 'cylinder_type_id', { name: 'idx_purchase_gas_cylinder_type' });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    
    pgm.dropIndex('purchase_gas', 'cylinder_type_id', { name: 'idx_purchase_gas_cylinder_type' });
    pgm.dropIndex('purchase_gas', 'purchase_id', { name: 'idx_purchase_gas_purchase' });
    pgm.dropTable('purchase_gas');
};
