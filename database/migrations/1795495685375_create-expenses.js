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
    pgm.createTable('expense_categories', {
        expense_category_id: {
            type: 'uuid',
            primaryKey: true,
            default: pgm.func('gen_random_uuid()'),
        },
        name: {
            type: 'varchar(100)',
            notNull: true,
            unique: true,
        },
        description: {
            type: 'text',
        },
        is_active: {
            type: 'boolean',
            notNull: true,
            default: true,
        },
        created_at: {
            type: 'timestamptz',
            notNull: true,
            default: pgm.func('now()'),
        },
    });
    pgm.createTable('expenses', {
        expense_id: {
            type: 'uuid',
            primaryKey: true,
            default: pgm.func('gen_random_uuid()'),
        },
        category_id: {
            type: 'uuid',
            notNull: true,
            references: 'expense_categories(expense_category_id)',
            onDelete: 'RESTRICT',
            onUpdate: 'CASCADE',
        },
        expense_date: {
            type: 'timestamptz',
            notNull: true,
            default: pgm.func('now()'),
        },
        amount: {
            type: 'numeric(14, 2)',
            notNull: true,
            check: 'amount > 0',
        },
        title: {
            type: 'varchar(150)',
            notNull: true,
        },
        description: {
            type: 'text',
        },
        status: {
            type: 'expense_status',
            notNull: true,
            default: 'paid',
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
    pgm.createIndex('expenses', 'category_id', { name: 'idx_expenses_category' });
    pgm.createIndex('expenses', [{ name: 'expense_date', sort: 'DESC' }], { name: 'idx_expenses_date' });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropIndex('expenses', [{ name: 'expense_date', sort: 'DESC' }], { name: 'idx_expenses_date' });
    pgm.dropIndex('expenses', 'category_id', { name: 'idx_expenses_category' });
    pgm.dropTable('expenses');
    pgm.dropTable('expense_categories');
};
