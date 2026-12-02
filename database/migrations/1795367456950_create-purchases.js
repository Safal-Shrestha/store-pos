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
    pgm.createTable('purchases', {
        purchase_id: {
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
        invoice_number: {
            type: 'varchar(100)',
        },
        purchase_date: {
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
        total_amount: {
            type: 'numeric(14, 2)',
            notNull: true,
            check: 'total_amount >= 0',
        },
        status: {
            type: 'purchase_status',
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
        updated_at: {
            type: 'timestamptz',
            notNull: true,
            default: pgm.func('now()'),
        },
    });
    pgm.createIndex('purchases', 'supplier_id', { name: 'idx_purchases_supplier' });
    pgm.createIndex('purchases', [{ name: 'purchase_date', sort: 'DESC' }], { name: 'idx_purchases_date' });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropIndex('purchases', [{ name: 'purchase_date', sort: 'DESC' }], { name: 'idx_purchases_date' });
    pgm.dropIndex('purchases', 'supplier_id', { name: 'idx_purchases_supplier' });
    pgm.dropTable('purchases');
};
