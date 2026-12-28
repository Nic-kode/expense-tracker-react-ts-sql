
PRAGMA foreign_keys = ON;

BEGIN TRANSACTION;

-- Categories
CREATE TABLE IF NOT EXISTS categories (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
    icon TEXT,
    color TEXT,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    UNIQUE (name, type)
);

-- Recurring transactions
CREATE TABLE IF NOT EXISTS recurrent_transactions (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    amount INTEGER NOT NULL CHECK (amount > 0),
    type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
    category_id INTEGER,
    frequency TEXT NOT NULL CHECK (
    frequency IN (
        'daily',
        'weekly',
        'monthly',
        'quarterly',
        'yearly'
    )
    ),
    start_date TEXT NOT NULL,
    end_date TEXT,
    next_payment TEXT NOT NULL,
    last_payment TEXT,
    is_active INTEGER NOT NULL DEFAULT 1
        CHECK (is_active IN (0, 1)),
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id)
        ON DELETE SET NULL
);

-- Transactions
CREATE TABLE IF NOT EXISTS transactions (
    id INTEGER PRIMARY KEY,
    name TEXT NOT NULL,
    description TEXT,
    amount INTEGER NOT NULL CHECK (amount > 0),
    type TEXT NOT NULL CHECK (type IN ('income', 'expense')),
    category_id INTEGER,
    date TEXT NOT NULL DEFAULT (DATE('now')),
    recurrent_transaction_id INTEGER,
    created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id)
        ON DELETE SET NULL,
    FOREIGN KEY (recurrent_transaction_id)
        REFERENCES recurrent_transactions(id)
        ON DELETE SET NULL
    UNIQUE (recurrent_transaction_id, date)
);


-- Triggers
CREATE TRIGGER IF NOT EXISTS update_transaction_timestamp
AFTER UPDATE ON transactions
FOR EACH ROW
BEGIN
    UPDATE transactions
    SET updated_at = CURRENT_TIMESTAMP
    WHERE id = OLD.id;
END;

-- Indexes
CREATE INDEX IF NOT EXISTS idx_transactions_date
ON transactions(date);

CREATE INDEX IF NOT EXISTS idx_transactions_type
ON transactions(type);

CREATE INDEX IF NOT EXISTS idx_transactions_category
ON transactions(category_id);

CREATE INDEX IF NOT EXISTS idx_recurrent_next_payment
ON recurrent_transactions(next_payment);

CREATE INDEX IF NOT EXISTS idx_transactions_recurrent
ON transactions(recurrent_transaction_id);

COMMIT;

