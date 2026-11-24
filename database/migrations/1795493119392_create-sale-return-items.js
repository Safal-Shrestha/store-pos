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
    pgm.createTable('sale_return_items', {
        sale_return_item_id: {
            type: 'uuid',
            primaryKey: true,
            default: pgm.func('gen_random_uuid()'),
        },
        sale_return_id: {
            type: 'uuid',
            notNull: true,
            references: 'sale_returns(sale_return_id)',
            onDelete: 'CASCADE',
            onUpdate: 'CASCADE',
        },
        sale_item_id: {
            type: 'uuid',
            notNull: true,
            references: 'sale_items(sale_item_id)',
            onDelete: 'RESTRICT',
            onUpdate: 'CASCADE',
        },
        quantity_returned: {
            type: 'numeric(20, 6)',
            notNull: true,
            check: 'quantity_returned > 0',
        },
        quantity_restocked: {
            type: 'numeric(20, 6)',
            notNull: true,
            default: 0,
            check: 'quantity_restocked >= 0',
        },
        unit_price: {
            type: 'numeric(14, 2)',
            notNull: true,
            check: 'unit_price >= 0',
        },
        refund_amount: {
            type: 'numeric(14, 2)',
            notNull: true,
            check: 'refund_amount >= 0',
        },
    });
    pgm.addConstraint('sale_return_items', 'chk_sale_return_restock_lte_returned', {
        check: 'quantity_restocked <= quantity_returned',
    });
    pgm.createIndex('sale_return_items', 'sale_return_id', { name: 'idx_sale_return_items_return' });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropIndex('sale_return_items', 'sale_return_id', { name: 'idx_sale_return_items_return' });
    pgm.dropConstraint('sale_return_items', 'chk_sale_return_restock_lte_returned');
    pgm.dropTable('sale_return_items');
};
