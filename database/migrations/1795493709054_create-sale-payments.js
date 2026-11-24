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
    pgm.createTable('sale_payments', {
        sale_payment_id: {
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
        cash_account_id: {
            type: 'uuid',
            notNull: true,
            references: 'cash_accounts(cash_account_id)',
            onDelete: 'RESTRICT',
            onUpdate: 'CASCADE',
        },
        payment_method: {
            type: 'payment_method_type',
            notNull: true,
        },
        amount: {
            type: 'numeric(14, 2)',
            notNull: true,
            check: 'amount > 0',
        },
        payment_date: {
            type: 'timestamptz',
            notNull: true,
            default: pgm.func('now()'),
        },
        reference_number: {
            type: 'varchar(100)',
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
    pgm.createIndex('sale_payments', 'sale_id', { name: 'idx_sale_payments_sale' });
    pgm.createIndex('sale_payments', 'cash_account_id', { name: 'idx_sale_payments_account' });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropIndex('sale_payments', 'cash_account_id', { name: 'idx_sale_payments_account' });
    pgm.dropIndex('sale_payments', 'sale_id', { name: 'idx_sale_payments_sale' });
    pgm.dropTable('sale_payments');
};
