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
    pgm.createTable('dealer_cylinder_exchanges', {
        dealer_cylinder_exchange_id: {
            type: 'uuid',
            primaryKey: true,
            default: pgm.func('gen_random_uuid()'),
        },
        supplier_id: {
            type: 'uuid',
            notNull: true,
            references: 'suppliers(supplier_id)',
            onDelete: 'RESTRICT',
            onUpdate: 'CASCADE',
        },
        exchange_date: {
            type: 'timestamptz',
            notNull: true,
            default: pgm.func('now()'),
        },
        status: {
            type: 'exchange_status',
            notNull: true,
            default: 'draft',
        },
        total_exchange_fee: {
            type: 'numeric(14, 2)',
            notNull: true,
            default: 0,
            check: 'total_exchange_fee >= 0',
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
    pgm.createIndex('dealer_cylinder_exchanges', 'supplier_id', { name: 'idx_dealer_exchanges_supplier' });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropIndex('dealer_cylinder_exchanges', 'supplier_id', { name: 'idx_dealer_exchanges_supplier' });
    pgm.dropTable('dealer_cylinder_exchanges');
};
