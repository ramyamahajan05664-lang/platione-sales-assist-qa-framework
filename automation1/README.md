# Platione Sales Assist QA Automation Framework

## Project Overview

This project is a Playwright-based QA Automation Framework designed for Platione Sales Assist.

## Features

- Test Data Management
- API Testing
- UI Testing
- Database Seeding
- Reusable Utilities

## Folder Structure

src/
├── api/
├── ui/
├── data/
├── utils/
└── assertions/

config/
sql/

## Architecture

Tests
↓
Page Objects / API Clients
↓
Utilities
↓
Data Factories
↓
Application

## Test Data Management

Factories:
- ContactFactory
- LeadFactory

## API Seeder

- Create Contact
- Create Action
- Create Interaction
- Delete Test Data

## UI Automation

Pages:
- LoginPage
- DashboardPage
- ContactPage

Components:
- Header

## Environment Management

- QA
- Staging
- Production-like

## Future Improvements

- CI/CD
- Allure Reports
- Docker
- Parallel Execution
