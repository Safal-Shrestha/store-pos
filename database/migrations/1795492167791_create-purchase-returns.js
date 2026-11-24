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
    pgm.createTable('purchase_returns', {
        purchase_return_id: {
            type: 'uuid',
            primaryKey: true,
            default: pgm.func('gen_random_uuid()'),
        },
        purchase_id: {
            type: 'uuid',
            notNull: true,
            references: 'purchases(purchase_id)',
            onDelete: 'RESTRICT',
            onUpdate: 'CASCADE',
        },
        return_date: {
            type: 'timestamptz',
            notNull: true,
            default: pgm.func('now()'),
        },
        total_refund_amount: {
            type: 'numeric(14, 2)',
            notNull: true,
            default: 0,
            check: 'total_refund_amount >= 0',
        },
        status: {
            type: 'return_status',
            notNull: true,
            default: 'draft',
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
    pgm.createIndex('purchase_returns', 'purchase_id', { name: 'idx_purchase_returns_purchase' });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropIndex('purchase_returns', 'purchase_id', { name: 'idx_purchase_returns_purchase' });
    pgm.dropTable('purchase_returns');
};
