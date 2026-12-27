# Appointment System

A full-stack appointment booking system designed for barbershops. Customers can explore services, book appointments, and manage their bookings, while the owner can manage services, schedules, and appointments.

## Features

### Customer
- Browse available services and prices.
- View available appointment slots.
- Register and authenticate.
- Book appointments.
- View, cancel, and reschedule appointments.
- Receive appointment confirmations and reminders.

### Owner
- Manage services, prices, and durations.
- Manage working hours, breaks, and holidays.
- View and manage appointments.
- Confirm, cancel, and reschedule appointments.
- Manage customer restrictions.

## Tech Stack

- **Frontend:** Next.js, React, TypeScript, Tailwind CSS
- **Backend:** Next.js App Router
- **Database:** PostgreSQL
- **Database Driver:** node-postgres (`pg`)

## Project Structure

```text
appointment_system/
├── docs/
│   ├── requirements/
│   ├── policies/
|   |-- workflows/
│   └── design/
├── public/
├── src/
│   ├── app/
│   ├── components/
│   ├── data/
│   ├── lib/
│   ├── services/
│   └── ...
├── .env.example
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Node.js
- npm
- PostgreSQL

### Installation

```bash
git clone <repository-url>
cd appointment_system
npm install
```

### Environment Variables

Create a `.env.local` file in the project root and configure the required environment variables.

See `.env.example` for the required configuration.

### Database Setup

Database creation, migrations, and seed instructions will be documented here.

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Documentation

Project documentation is maintained in the `docs/` directory.

- Requirements: `docs/requirements/`
- Workflows: `docs/workflows/`
- Database design: `docs/design/database-design.md`
- API design: `docs/design/api-design.md`

## Development Status

Currently under development.

## License

[Choose a license]
