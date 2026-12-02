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
    pgm.createTable('purchase_return_items', {
        purchase_return_item_id: {
            type: 'uuid',
            primaryKey: true,
            default: pgm.func('gen_random_uuid()'),
        },
        purchase_return_id: {
            type: 'uuid',
            notNull: true,
            references: 'purchase_returns(purchase_return_id)',
            onDelete: 'CASCADE',
            onUpdate: 'CASCADE',
        },
        purchase_item_id: {
            type: 'uuid',
            notNull: true,
            references: 'purchase_items(purchase_item_id)',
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
        refund_amount: {
            type: 'numeric(14, 2)',
            notNull: true,
            check: 'refund_amount >= 0',
        },
    });
    pgm.createIndex('purchase_return_items', 'purchase_return_id', { name: 'idx_purchase_return_items_return' });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropIndex('purchase_return_items', 'purchase_return_id', { name: 'idx_purchase_return_items_return' });
    pgm.dropTable('purchase_return_items');
};
