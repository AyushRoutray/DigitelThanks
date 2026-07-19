import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = Number(process.env.PORT || 3001);

app.use(express.json());

app.get('/api/account', (_req, res) => {
  res.json({
    id: 'account-1',
    accountNumber: '1234567890',
    balance: '125000.00',
    accountType: 'Savings',
  });
});

app.get('/api/service-status', (_req, res) => {
  res.json({ id: 'status-1', count: 4, status: 'All services active', actionDue: false });
});

app.get('/api/products', (_req, res) => {
  res.json([
    { id: 'wifi', name: 'Fiber Wi-Fi', description: 'Fast home internet', price: '1999.00', discount: '1200.00', category: 'connections', icon: 'wifi', badge: 'Popular', badgeColor: 'warning' },
    { id: 'phone', name: 'Postpaid Plan', description: 'Flexible mobile plan', price: '499.00', discount: '100.00', category: 'connections', icon: 'phone', badge: 'New', badgeColor: 'primary' },
    { id: 'sim', name: 'SIM Upgrade', description: 'Instant SIM replacement', price: '99.00', discount: '0.00', category: 'connections', icon: 'sim', badge: 'Offer', badgeColor: 'success' },
    { id: 'credit-card', name: 'Credit Card', description: 'Manage finances', price: '0.00', discount: '0.00', category: 'finance', icon: 'credit-card', badge: 'Best', badgeColor: 'primary' },
    { id: 'briefcase', name: 'DigiTel Finance', description: 'Loans and EMI', price: '0.00', discount: '0.00', category: 'finance', icon: 'briefcase', badge: 'Fast', badgeColor: 'warning' },
  ]);
});

app.get('/api/cashback-offers', (_req, res) => {
  res.json([{ id: 'cashback-1', title: 'Refer & Earn', fromAmount: '100.00', toAmount: '500.00', icon: '💰', bgColor: 'bg-gradient-to-r from-red-500 to-red-600' }]);
});

app.get('/api/emi-card', (_req, res) => {
  res.json({ id: 'emi-card', title: 'EMI Card', description: 'Enjoy 0% EMI on select purchases', icon: 'credit-card' });
});

app.get('/api/rewards', (_req, res) => {
  res.json([{ id: 'reward-1', code: 'WELCOME10', title: 'Welcome Bonus', amount: '100.00', description: 'Bonus cashback', icon: '🎁' }]);
});

app.get('/api/services', (_req, res) => {
  res.json([
    { id: 'service-1', name: 'Money Transfer', description: 'Quick transfers', icon: 'rupee', category: 'payments', isActive: true },
    { id: 'service-2', name: 'Bill Pay', description: 'Utility bills', icon: 'history', category: 'payments', isActive: true },
    { id: 'service-3', name: 'Loan EMI', description: 'EMI payments', icon: 'building', category: 'finance', isActive: true },
    { id: 'service-4', name: 'Secure Pay', description: 'Protected payments', icon: 'shield', category: 'security', isActive: true },
  ]);
});

app.use(express.static(path.join(__dirname, '..', 'dist', 'public')));
app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, '..', 'dist', 'public', 'index.html'));
});

app.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
