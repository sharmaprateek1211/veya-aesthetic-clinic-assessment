# Veya Aesthetic Clinic — Lead Follow-up Automation

## Overview

This automation handles a new lead from the Meta landing page through
lead capture, CRM storage, team notification, automated follow-up,
consultation booking, and failure handling.

The workflow is designed to keep the follow-up process fast, organised,
and low-pressure for potential patients.

---

## Automation Flow

```mermaid
flowchart TD

    A["Meta Landing Page<br/>Free Skin Confidence Consultation"] 
    --> B["Webhook Trigger<br/>Make / n8n"]

    B --> C{"Validate Lead Data"}

    C -- "Valid" --> D["Create / Update Lead<br/>Airtable / HubSpot"]
    C -- "Invalid" --> E["Log Error<br/>Notify Admin"]

    D --> F["Apply Lead Tags<br/>Meta • Skin Consultation"]

    F --> G["Notify Clinic Team<br/>Slack / Email"]

    F --> H["Automated Confirmation<br/>Email / WhatsApp"]

    H --> I["Send Consultation<br/>Booking Link"]

    I --> J{"Consultation Booked?"}

    J -- "Yes" --> K["Update CRM Status<br/>Booked"]

    K --> L["Send Appointment Reminder"]

    L --> M["Consultation Completed<br/>Update Lead Outcome"]

    J -- "No — 24 hrs" --> N["Gentle Follow-up<br/>Email / WhatsApp"]

    N --> O{"Booked After Follow-up?"}

    O -- "Yes" --> K

    O -- "No — 48 hrs" --> P["Create Receptionist Task<br/>Personal Follow-up"]

    P --> Q["Update Lead Status<br/>Contacted / Nurture"]

    B -. "System Error" .-> R["Retry Automation"]

    R -. "Still Failing" .-> E