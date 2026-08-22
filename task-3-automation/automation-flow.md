lowchart TD
    A[User Form Submit Karta Hai] --> B[Webhook Trigger: Make/n8n]
    B --> C{Data Validation}
    
    C -- Sahi Data --> D[CRM Mein Save: Airtable/GHL]
    C -- Galat Data --> Err[Admin Alert: Error Log]
    
    D --> E[Tag Attachment: Meta-Ad-Lead]
    E --> F[Team Notification: Slack & SMS]
    
    E --> G[Auto Messaging]
    G --> G1[Instant SMS: Booking Link]
    G --> G2[Instant Confirmation Email]
    
    G1 & G2 --> H{Book Kar Liya?}
    
    H -- Haan --> I[Calendar Invite Sent + Cancel Follow-ups]
    H -- Nahi 24 Hrs Tak --> J[Auto Reminder SMS & Email]
    J --> K{Book Kiya?}
    K -- Nahi 48 Hrs Tak --> L[Receptionist Ko Direct Call Ka Task]