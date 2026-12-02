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
    pgm.createTable('sale_gas', {
        sale_gas_id: {
            type: 'uuid',
            primaryKey: true,
            default: pgm.func('gen_random_uuid()'),
        },
        sale_id: {
            type: 'uuid',
            notNull: true,
            references: 'sales(sale_id)',
            onDelete: 'CASCADE',
            onUpdate: 'CASCADE',
        },
        gas_product_unit_id: {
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
        product_name_snapshot: {
            type: 'varchar(150)',
            notNull: true,
        },
        unit_name_snapshot: {
            type: 'varchar(100)',
            notNull: true,
        },
        quantity: {
            type: 'numeric(14, 3)',
            notNull: true,
            check: 'quantity > 0',
        },
        unit_price: {
            type: 'numeric(14, 2)',
            notNull: true,
            check: 'unit_price >= 0',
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
        is_exchange: {
            type: 'boolean',
            notNull: true,
            default: true,
        },
        deposit_applied: {
            type: 'numeric(14, 2)',
            notNull: true,
            default: 0,
            check: 'deposit_applied >= 0',
        },
        exchange_fee: {
            type: 'numeric(14, 2)',
            notNull: true,
            default: 0,
            check: 'exchange_fee >= 0',
        },
        created_at: {
            type: 'timestamptz',
            notNull: true,
            default: pgm.func('now()'),
        },
    });
    pgm.createIndex('sale_gas', 'sale_id', { name: 'idx_sale_gas_sale' });
    pgm.createIndex('sale_gas', 'cylinder_type_id', { name: 'idx_sale_gas_cylinder_type' });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropIndex('sale_gas', 'cylinder_type_id', { name: 'idx_sale_gas_cylinder_type' });
    pgm.dropIndex('sale_gas', 'sale_id', { name: 'idx_sale_gas_sale' });
    pgm.dropTable('sale_gas');
};
