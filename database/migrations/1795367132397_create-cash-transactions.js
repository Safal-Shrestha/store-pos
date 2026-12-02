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
    pgm.createTable('cash_transactions', {
        cash_transaction_id: {
            type: 'uuid',
            primaryKey: true,
            default: pgm.func('gen_random_uuid()'),
        },
        cash_account_id: {
            type: 'uuid',
            notNull: true,
            references: 'cash_accounts(cash_account_id)',
            onDelete: 'RESTRICT',
            onUpdate: 'CASCADE',
        },
        transaction_type: {
            type: 'cash_transaction_type',
            notNull: true,
        },
        amount: {
            type: 'numeric(14, 2)',
            notNull: true,
            check: 'amount > 0',
        },
        reference_type: {
            type: 'varchar(50)',
        },
        reference_id: {
            type: 'uuid',
        },
        transfer_group_id: {
            type: 'uuid',
        },
        description: {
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
    pgm.createIndex('cash_transactions', ['cash_account_id', { name: 'created_at', sort: 'DESC' }], {
        name: 'idx_cash_tx_account_date',
    });
    pgm.createIndex('cash_transactions', ['reference_type', 'reference_id'], {
        name: 'idx_cash_tx_reference',
    });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropIndex('cash_transactions', ['reference_type', 'reference_id'], {
        name: 'idx_cash_tx_reference',
    });
    pgm.dropIndex('cash_transactions', ['cash_account_id', { name: 'created_at', sort: 'DESC' }], {
        name: 'idx_cash_tx_account_date',
    });
    pgm.dropTable('cash_transactions');
};
