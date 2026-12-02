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
    pgm.createTable('stock_adjustment_items', {
        stock_adjustment_item_id: {
            type: 'uuid',
            primaryKey: true,
            default: pgm.func('gen_random_uuid()'),
        },
        stock_adjustment_id: {
            type: 'uuid',
            notNull: true,
            references: 'stock_adjustments(stock_adjustment_id)',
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
        quantity_delta: {
            type: 'numeric(20, 6)',
            notNull: true,
            check: 'quantity_delta <> 0',
        },
        unit_cost: {
            type: 'numeric(14, 4)',
            check: 'unit_cost IS NULL OR unit_cost >= 0',
        },
        notes: {
            type: 'text',
        },
    });
    pgm.createIndex('stock_adjustment_items', 'stock_adjustment_id', { name: 'idx_adjustment_items_adjustment' });
    pgm.createTable('cylinder_stock_adjustment_items', {
        cylinder_adjustment_item_id: {
            type: 'uuid',
            primaryKey: true,
            default: pgm.func('gen_random_uuid()'),
        },
        stock_adjustment_id: {
            type: 'uuid',
            notNull: true,
            references: 'stock_adjustments(stock_adjustment_id)',
            onDelete: 'CASCADE',
            onUpdate: 'CASCADE',
        },
        cylinder_type_id: {
            type: 'uuid',
            notNull: true,
            references: 'cylinder_types(cylinder_type_id)',
            onDelete: 'RESTRICT',
            onUpdate: 'CASCADE',
        },
        cylinder_status: {
            type: 'cylinder_status_types',
            notNull: true,
        },
        quantity_delta: {
            type: 'numeric(14, 3)',
            notNull: true,
            check: 'quantity_delta <> 0',
        },
        notes: {
            type: 'text',
        },
    });
    pgm.createIndex('cylinder_stock_adjustment_items', 'stock_adjustment_id', { name: 'idx_cyl_adjustment_items_adj' });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropIndex('cylinder_stock_adjustment_items', 'stock_adjustment_id', { name: 'idx_cyl_adjustment_items_adj' });
    pgm.dropTable('cylinder_stock_adjustment_items');
    pgm.dropIndex('stock_adjustment_items', 'stock_adjustment_id', { name: 'idx_adjustment_items_adjustment' });
    pgm.dropTable('stock_adjustment_items');
};
