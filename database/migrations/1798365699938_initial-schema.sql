-- Up Migration
CREATE TABLE users(
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    role TEXT NOT NULL CHECK ( role IN ('customer', 'owner') )
);

CREATE TABLE services(
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name TEXT NOT NULL,
    price INTEGER NOT NULL CHECK ( price >= 0 ),
    duration INTERVAL NOT NULL CHECK (duration > INTERVAL '0')
);

CREATE TABLE appointments(
    id INTEGER GENERATED ALWAYS AS IDENTITY PRIMARY KEY,    
    user_id INTEGER NOT NULL REFERENCES users(id),
    start_time TIMESTAMPTZ NOT NULL,
    booked_duration INTERVAL NOT NULL CHECK (
        booked_duration > INTERVAL '0'
    )
);

CREATE TABLE appointments_services(
    appointment_id INTEGER NOT NULL REFERENCES appointments(id),
    service_id INTEGER NOT NULL REFERENCES services(id),
    booked_price INTEGER NOT NULL CHECK (booked_price > 0),
    booked_name TEXT NOT NULL,
    booked_duration INTERVAL NOT NULL CHECK (
        booked_duration > INTERVAL '0'
    ),

    PRIMARY KEY (appointment_id, service_id)
);

-- Down Migration
DROP TABLE appointments_services;
DROP TABLE appointments;
DROP TABLE users;
DROP TABLE services;