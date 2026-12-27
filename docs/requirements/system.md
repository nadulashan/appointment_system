# System Requirements

## 1. Booking Integrity

- The system must prevent two appointments from occupying
  overlapping time periods.
- Availability must account for the entire duration of a service.
- A booking must not overlap working-hour restrictions,
  breaks, holidays, or unavailable periods.

## 2. Appointment Statuses

An appointment can have the following statuses:

- Pending
- Confirmed
- Completed
- Cancelled
- No-show

## 3. Notifications

- Notification failures must not undo a successfully created booking.

| Event | Customer | Owner |
|-------|----------|-------|
| New Booking | Confirmation | New booking Notification|
| Booking Cancelled | Cancellation notice | Cancellation notice|
| Re-scheduled | Updated Details | Updated Details|
| Appointment Approching | Reminder | Notice |


## 4. Security

- Customer accounts must only access their own appointment data.
- Owner functionality must be restricted to the owner.
- Passwords, authentication tokens, and sensitive information
  must be handled securely.

## 5. Time

- The business operates in the Asia/Colombo timezone.
- Appointment times must be displayed using the business timezone.