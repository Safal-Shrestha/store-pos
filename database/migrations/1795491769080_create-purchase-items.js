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
    pgm.createTable('purchase_items', {
        purchase_item_id: {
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
        quantity: {
            type: 'numeric(20, 6)',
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
        created_at: {
            type: 'timestamptz',
            notNull: true,
            default: pgm.func('now()'),
        },
    });
    pgm.createIndex('purchase_items', 'purchase_id', { name: 'idx_purchase_items_purchase' });
    pgm.createIndex('purchase_items', 'product_unit_id', { name: 'idx_purchase_items_unit' });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropIndex('purchase_items', 'product_unit_id', { name: 'idx_purchase_items_unit' });
    pgm.dropIndex('purchase_items', 'purchase_id', { name: 'idx_purchase_items_purchase' });
    pgm.dropTable('purchase_items');
};
