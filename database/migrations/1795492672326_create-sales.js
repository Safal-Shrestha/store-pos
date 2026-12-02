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
    pgm.createTable('sales', {
        sale_id: {
            type: 'uuid',
            primaryKey: true,
            default: pgm.func('gen_random_uuid()'),
        },
        customer_id: {
            type: 'uuid',
            references: 'customers(customer_id)',
            onDelete: 'SET NULL',
            onUpdate: 'CASCADE',
        },
        gas_queue_id: {
            type: 'uuid',
            references: 'gas_queue(gas_queue_id)',
            onDelete: 'SET NULL',
            onUpdate: 'CASCADE',
        },
        sale_date: {
            type: 'timestamptz',
            notNull: true,
            default: pgm.func('now()'),
        },
        subtotal: {
            type: 'numeric(14, 2)',
            notNull: true,
            check: 'subtotal >= 0',
        },
        discount_amount: {
            type: 'numeric(14, 2)',
            notNull: true,
            default: 0,
            check: 'discount_amount >= 0',
        },
        tax_amount: {
            type: 'numeric(14, 2)',
            notNull: true,
            default: 0,
            check: 'tax_amount >= 0',
        },
        deposit_total: {
            type: 'numeric(14, 2)',
            notNull: true,
            default: 0,
            check: 'deposit_total >= 0',
        },
        exchange_fee_total: {
            type: 'numeric(14, 2)',
            notNull: true,
            default: 0,
            check: 'exchange_fee_total >= 0',
        },
        total_amount: {
            type: 'numeric(14, 2)',
            notNull: true,
            check: 'total_amount >= 0',
        },
        status: {
            type: 'sale_status',
            notNull: true,
            default: 'completed',
        },
        notes: {
            type: 'text',
        },
        created_by: {
            type: 'uuid',
            references: 'users(user_id)',
            onDelete: 'SET NULL',
            onUpdate: 'CASCADE',
        },
        created_at: {
            type: 'timestamptz',
            notNull: true,
            default: pgm.func('now()'),
        },
    });
    pgm.createIndex('sales', 'customer_id', { name: 'idx_sales_customer' });
    pgm.createIndex('sales', [{ name: 'sale_date', sort: 'DESC' }], { name: 'idx_sales_date' });
    pgm.createIndex('sales', 'gas_queue_id', {
        name: 'unique_sales_gas_queue',
        unique: true,
        where: 'gas_queue_id IS NOT NULL',
    });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropIndex('sales', 'gas_queue_id', {
        name: 'unique_sales_gas_queue'
    });
    pgm.dropIndex('sales', [{ name: 'sale_date', sort: 'DESC' }], { name: 'idx_sales_date' });
    pgm.dropIndex('sales', 'customer_id', { name: 'idx_sales_customer' });
    pgm.dropTable('sales');
};