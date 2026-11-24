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
    pgm.createTable('owner_consumption_items', {
        owner_consumption_item_id: {
            type: 'uuid',
            primaryKey: true,
            default: pgm.func('gen_random_uuid()'),
        },
        owner_consumption_id: {
            type: 'uuid',
            notNull: true,
            references: 'owner_consumptions(owner_consumption_id)',
            onDelete: 'CASCADE',
            onUpdate: 'CASCADE',
        },
        product_unit_id: {
            type: 'uuid',
            references: 'product_units(product_unit_id)',
            onDelete: 'RESTRICT',
            onUpdate: 'CASCADE',
        },
        cylinder_type_id: {
            type: 'uuid',
            references: 'cylinder_types(cylinder_type_id)',
            onDelete: 'RESTRICT',
            onUpdate: 'CASCADE',
        },
        quantity: {
            type: 'numeric(20, 6)',
            notNull: true,
            check: 'quantity > 0',
        },
        notes: {
            type: 'text',
        },
    });
    pgm.addConstraint('owner_consumption_items', 'chk_owner_item_target', {
        check: '(product_unit_id IS NOT NULL AND cylinder_type_id IS NULL) OR (product_unit_id IS NULL AND cylinder_type_id IS NOT NULL)',
    });
    pgm.createIndex('owner_consumption_items', 'owner_consumption_id', { name: 'idx_owner_consumption_items_parent' });
};

/**
 * @param pgm {import('node-pg-migrate').MigrationBuilder}
 * @param run {() => void | undefined}
 * @returns {Promise<void> | void}
 */
export const down = (pgm) => {
    pgm.dropIndex('owner_consumption_items', 'owner_consumption_id', { name: 'idx_owner_consumption_items_parent' });
    pgm.dropConstraint('owner_consumption_items', 'chk_owner_item_target');
    pgm.dropTable('owner_consumption_items');
};
