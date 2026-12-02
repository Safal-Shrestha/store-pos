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
    pgm.createTable('customer_cylinder_deposit_transactions', {
        deposit_transaction_id: {
            type: 'uuid',
            primaryKey: true,
            default: pgm.func('gen_random_uuid()'),
        },
        deposit_id: {
            type: 'uuid',
            notNull: true,
            references: 'customer_cylinder_deposits(customer_cylinder_deposit_id)',
            onDelete: 'CASCADE',
            onUpdate: 'CASCADE',
        },
        transaction_type: {
            type: 'cylinder_deposit_transaction_type',
            notNull: true,
        },
        quantity: {
            type: 'numeric(14, 3)',
            notNull: true,
            check: 'quantity > 0',
        },
        amount: {
            type: 'numeric(14, 2)',
            notNull: true,
            check: 'amount > 0',
        },
        cash_transaction_id: {
            type: 'uuid',
            references: 'cash_transactions(cash_transaction_id)',
            onDelete: 'SET NULL',
            onUpdate: 'CASCADE',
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
    pgm.createIndex('customer_cylinder_deposit_transactions', 'deposit_id', { name: 'idx_deposit_transactions_deposit' });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropIndex('customer_cylinder_deposit_transactions', 'deposit_id', { name: 'idx_deposit_transactions_deposit' });
    pgm.dropTable('customer_cylinder_deposit_transactions');
};
