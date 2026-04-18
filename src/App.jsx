import { useMemo, useState } from 'react';

const loanData = {
  borrowerName: 'User',
  amountTaken: 15000,
  loanAppName: 'QuickCash Loan',
  paymentLink: 'https://payments.example.com/loan/foreclose?loanId=TB-1001',
  loanId: 'TB-1001'
};

function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(amount);
}

function App() {
  const [view, setView] = useState('home');
  const [paid, setPaid] = useState(false);

  const qrImage = useMemo(() => {
    const encoded = encodeURIComponent(loanData.paymentLink);
    return `https://api.qrserver.com/v1/create-qr-code/?size=220x220&data=${encoded}`;
  }, []);

  if (paid) {
    return (
      <main className="container success-screen">
        <h1>Loan foreclosed ✅</h1>
        <p>Your payment for {loanData.loanId} has been received.</p>
        <button className="button secondary" onClick={() => setPaid(false)}>
          Back to home
        </button>
      </main>
    );
  }

  if (view === 'payment') {
    return (
      <main className="container">
        <h1>Foreclosure payment</h1>
        <p className="subtitle">Scan the QR code and complete the payment.</p>

        <section className="card">
          <p>Amount to pay</p>
          <h2>{formatCurrency(loanData.amountTaken)}</h2>
          <img
            className="qr"
            src={qrImage}
            alt="Payment QR code"
          />
          <a className="button" href={loanData.paymentLink} target="_blank" rel="noreferrer">
            Open payment link
          </a>
        </section>

        <button className="button secondary" onClick={() => setPaid(true)}>
          I have paid
        </button>
        <button className="text-btn" onClick={() => setView('home')}>
          ← Back
        </button>
      </main>
    );
  }

  return (
    <main className="container">
      <h1>{loanData.loanAppName}</h1>
      <p className="subtitle">Hello, {loanData.borrowerName}</p>

      <section className="card">
        <p>Loan amount taken</p>
        <h2>{formatCurrency(loanData.amountTaken)}</h2>
        <p className="muted">Loan ID: {loanData.loanId}</p>
      </section>

      <button className="button" onClick={() => setView('payment')}>
        Foreclose now
      </button>

      <p className="footnote">
        This flow is optimized for mobile app webview screens.
      </p>
    </main>
  );
}

export default App;
