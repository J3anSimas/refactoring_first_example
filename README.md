# Theater Billing System Refactoring Example

This project demonstrates various refactoring techniques from Martin Fowler's book "Refactoring: Improving the Design of Existing Code" (2nd Edition). The example processes theater performance billing information, calculating charges and volume credits for different types of plays.

## Refactorings Applied

### 1. Split Phase (Chapter 6)
The code has been split into two main phases:
- Data calculation (`createStatementData.ts`)
- Rendering (`statement.ts`)

This separation allows for better maintainability and the addition of new output formats (plain text and HTML) without modifying the calculation logic.

### 2. Replace Conditional with Polymorphism (Chapter 10)
The original switch statements for calculating amounts and volume credits have been replaced with a polymorphic class hierarchy:
- Base class: `PerformanceCalculator`
- Subclasses: `TragedyCalculator` and `ComedyCalculator`

This makes it easier to add new play types and keeps the calculation logic for each type encapsulated in its own class.

### 3. Extract Function (Chapter 6)
Several functions have been extracted to improve readability and maintainability:
- `enrichPerformance`
- `totalAmount`
- `totalVolumeCredits`
- `playFor`

### 4. Move Function (Chapter 8)
Calculation logic has been moved to appropriate classes, following the principle of keeping data and the functions that operate on that data together.

### 5. Replace Temp with Query (Chapter 6)
Temporary variables have been replaced with query methods, particularly in the calculator classes where `amount` and `volumeCredits` are now getter methods.

## Project Structure

- `src/createStatementData.ts`: Contains the calculation logic and class hierarchy
- `src/statement.ts`: Contains the rendering logic for both plain text and HTML outputs
- `plays.json`: Data file containing play information
- `invoices.json`: Data file containing customer billing information
- `types.d.ts`: TypeScript type definitions

## Running the Project

To install dependencies:
```bash
bun install
```

To run:
```bash
bun start
```

## Benefits of the Refactoring

1. **Extensibility**: New play types can be added by creating new calculator classes
2. **Multiple Formats**: Support for both plain text and HTML output without duplicating calculation logic
3. **Type Safety**: TypeScript types ensure correct data handling
4. **Maintainability**: Clear separation of concerns between calculation and presentation
5. **Encapsulation**: Business rules are encapsulated in specific classes

This example demonstrates how systematic refactoring can transform code from a complex, monolithic function into a well-organized, maintainable, and extensible system.
