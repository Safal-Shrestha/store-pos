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
    pgm.createTable('expense_payments', {
        expense_payment_id: {
            type: 'uuid',
            primaryKey: true,
            default: pgm.func('gen_random_uuid()'),
        },
        expense_id: {
            type: 'uuid',
            notNull: true,
            references: 'expenses(expense_id)',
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
    pgm.createIndex('expense_payments', 'expense_id', { name: 'idx_expense_payments_expense' });
    pgm.createIndex('expense_payments', 'cash_account_id', { name: 'idx_expense_payments_account' });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropIndex('expense_payments', 'cash_account_id', { name: 'idx_expense_payments_account' });
    pgm.dropIndex('expense_payments', 'expense_id', { name: 'idx_expense_payments_expense' });
    pgm.dropTable('expense_payments');
};
