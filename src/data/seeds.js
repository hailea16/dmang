// src/data/seeds.js
import { v4 as uuidv4 } from "uuid";

export const usersSeed = [
  { id: uuidv4(), name: "John Doe", email: "john@example.com", role: "Admin", lastActive: "2024-01-15" },
  { id: uuidv4(), name: "Jane Smith", email: "jane@example.com", role: "User", lastActive: "2024-01-14" },
  { id: uuidv4(), name: "Bob Johnson", email: "bob@example.com", role: "Manager", lastActive: "2024-01-13" },
];

export const inventorySeed = [
  { id: uuidv4(), sku: "SKU001", name: "Laptop", qty: 15, price: 999 },
  { id: uuidv4(), sku: "SKU002", name: "Mouse", qty: 50, price: 25 },
  { id: uuidv4(), sku: "SKU003", name: "Keyboard", qty: 30, price: 75 },
  { id: uuidv4(), sku: "SKU004", name: "TV", qty: 8, price: 799 },
  { id: uuidv4(), sku: "SKU005", name: "Acer Laptop", qty: 12, price: 899 },
];

export const messagesSeed = [
  { id: uuidv4(), from: "Support", text: "Welcome to the admin panel!", time: "10:30 AM" },
  { id: uuidv4(), from: "System", text: "Your dashboard has been updated", time: "11:15 AM" },
];

export const calendarSeed = [
  { id: uuidv4(), title: "Team Meeting", start: new Date(2024, 0, 15, 10, 0), end: new Date(2024, 0, 15, 11, 0) },
  { id: uuidv4(), title: "Product Launch", start: new Date(2024, 0, 20, 14, 0), end: new Date(2024, 0, 20, 16, 0) },
];

export const kpiData = {
  users: "1,234",
  orders: "543",
  revenue: 45250,
  inventory: "2,143",
};