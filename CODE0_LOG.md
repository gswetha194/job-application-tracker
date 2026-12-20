# Code0 Activity Log

## Project
Job Application Tracker

## Date
20 December 2026

## Purpose
Record Code0 interactions, instructions, generated outputs, observations, and issues encountered during development.

## Activity Log

### Session 1 – Initial Setup

- Created a public GitHub repository.
- Initialized the repository with README.md and Node .gitignore.
- Set up MongoDB Atlas (in progress).

### Further Activities

(To be updated throughout development.)

## Backend Implementation and API Testing

### Backend implementation
- Created MongoDB connection using Mongoose.
- Set up Express server with CORS and JSON middleware.
- Created Application model with required fields and validation.
- Implemented CRUD operations: Create, Read, Update and Delete.
- Added status filtering, case-insensitive search and application statistics.
- Added validation for required fields, application status and job URL.
- Handled invalid application IDs and unknown API routes.

### API Testing
- Tool used: Thunder Client (VS Code extension).
- Base URL: `http://localhost:5000/api/applications`
- Total test cases: 16

| Test | Description | Result |
|---|---|---|
| 1 | Create valid application | Passed |
| 2 | Missing company validation | Passed |
| 3 | Invalid status validation | Passed |
| 4 | Invalid URL validation | Passed |
| 5 | Create second application | Passed |
| 6 | Retrieve all applications | Passed |
| 7 | Filter by status | Passed |
| 8 | Search by company name | Passed |
| 9 | Application statistics | Passed |
| 10 | Retrieve application by ID | Passed |
| 11 | Invalid application ID | Passed |
| 12 | Update application | Passed |
| 13 | Invalid status during update | Passed |
| 14 | Delete application | Passed |
| 15 | Verify deleted application | Passed |
| 16 | Unknown API route | Passed |

### Database verification
- Verified MongoDB Atlas Browse Collections.
- Confirmed Amazon application was present.
- Confirmed deleted Google application was no longer present.

### Issues and fixes
- Resolved MongoDB authentication failure by correcting database credentials.
- Added job URL validation to the Application model.
- Corrected PUT request configuration during testing.

### Outcome
All 16 API test cases passed. CRUD operations, validation, filtering, search, statistics and error handling were verified. MongoDB persistence was also checked using Atlas.