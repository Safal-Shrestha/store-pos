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
     pgm.createTable('sale_items', {
        sale_item_id: {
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
        product_unit_id: {
            type: 'uuid',
            notNull: true,
            references: 'product_units(product_unit_id)',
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
            type: 'numeric(20, 6)',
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
        created_at: {
            type: 'timestamptz',
            notNull: true,
            default: pgm.func('now()'),
        },
    });
    pgm.createIndex('sale_items', 'sale_id', { name: 'idx_sale_items_sale' });
    pgm.createIndex('sale_items', 'product_unit_id', { name: 'idx_sale_items_unit' });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropIndex('sale_items', 'product_unit_id', { name: 'idx_sale_items_unit' });
    pgm.dropIndex('sale_items', 'sale_id', { name: 'idx_sale_items_sale' });
    pgm.dropTable('sale_items');
};
