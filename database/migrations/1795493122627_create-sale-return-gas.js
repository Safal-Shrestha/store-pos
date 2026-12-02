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
    pgm.createTable('sale_return_gas', {
        sale_return_gas_id: {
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
        sale_gas_id: {
            type: 'uuid',
            notNull: true,
            references: 'sale_gas(sale_gas_id)',
            onDelete: 'RESTRICT',
            onUpdate: 'CASCADE',
        },
        quantity: {
            type: 'numeric(14, 3)',
            notNull: true,
            check: 'quantity > 0',
        },
        inspection_status: {
            type: 'gas_inspection_status',
            notNull: true,
            default: 'pending',
        },
        restock_quantity: {
            type: 'numeric(14, 3)',
            notNull: true,
            default: 0,
            check: 'restock_quantity >= 0',
        },
        refund_amount: {
            type: 'numeric(14, 2)',
            notNull: true,
            default: 0,
            check: 'refund_amount >= 0',
        },
        inspection_notes: {
            type: 'text',
        },
    });
    pgm.addConstraint('sale_return_gas', 'chk_sale_return_gas_restock_lte_qty', {
        check: 'restock_quantity <= quantity',
    });
    pgm.createIndex('sale_return_gas', 'sale_return_id', { name: 'idx_sale_return_gas_return' });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropIndex('sale_return_gas', 'sale_return_id', { name: 'idx_sale_return_gas_return' });
    pgm.dropConstraint('sale_return_gas', 'chk_sale_return_gas_restock_lte_qty');
    pgm.dropTable('sale_return_gas');
};
