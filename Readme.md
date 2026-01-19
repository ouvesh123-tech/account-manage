# 🏦 Online Bank Mini System

## 📌 Project Description
The **Online Bank Mini System** is a simple web-based application developed using **HTML, CSS, and JavaScript**.  
It simulates basic banking operations such as creating accounts, depositing money, withdrawing money, and transferring funds between accounts with proper validation.

This project is created for **BTech students** as a mini project to understand client-side logic, validation, and user interface design.

---

## 🎯 Objectives
- To implement basic banking functionalities
- To apply validation rules for transactions
- To design a clean and user-friendly interface
- To understand JavaScript-based data handling without database

---

## 🛠️ Technology Stack
- **HTML5** – Page structure  
- **CSS3** – Styling and layout  
- **JavaScript** – Business logic and validations  

> ⚠️ **Note:**  
> This project does **not use a database**.  
> All data is stored temporarily in JavaScript arrays and will be lost when the page is refreshed.

---

## ⚙️ Features

### 1️⃣ Create Account
- Create a new bank account
- Fields:
  - Account Number
  - Account Holder Name
  - Initial Balance
  - KYC Status

### 2️⃣ Deposit Money
- Deposit money into an existing account
- Validates positive amount and account existence

### 3️⃣ Withdraw Money
- Withdraw money from an account
- Ensures sufficient balance

### 4️⃣ Transfer Money
- Transfer money from one account to another
- Conditions:
  - Sender must be KYC verified
  - Sender must have sufficient balance
  - Both accounts must exist

### 5️⃣ Account Listing
- Displays all created accounts in a table
- Shows account number, name, balance, and KYC status

### 6️⃣ Output Panel
- Displays success and error messages for all operations

---

## 🧠 Validation Rules
- Duplicate account numbers are not allowed
- Negative or zero transaction amounts are rejected
- Insufficient balance checks are implemented
- KYC verification is mandatory for money transfer

---

## ▶️ How to Run the Project
1. Download or clone the repository
2. Open the `index.html` file in any web browser
3. Start using the banking features

---

## 📂 Project Structure