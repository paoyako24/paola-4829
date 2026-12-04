import express, { Request, Response } from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/snailpay/charge', (req: Request, res: Response) => {
  const {
    cardNumber,
    expirationDate,
    cvv,
    fullName,
    amount,
    payerId = 'unknown',
    payerEmail = 'unknown',
    simulateSystemError = false,
  } = req.body;

  const baseResponse = {
    date_created: new Date().toISOString(),
    transaction_amount: Number(amount) || 0,
    payer_id: payerId,
    payer_email: payerEmail,
  };

  if (simulateSystemError === true) {
    return res.status(500).json({
      ...baseResponse,
      id: `sp_sys_${Date.now()}`,
      status: 'SYSTEM_ERROR',
      status_detail: 'Error interno del sistema en SnailPay. No se realizó ningún cargo.',
      authorization_code: null,
      reference: 'REF-SYS-500',
    });
  }

  const numericAmount = Number(amount);
  const isCardValid = cardNumber === '1234123412341234';
  const isExpValid = expirationDate === '12/26';
  const isCvvValid = cvv === '543';
  const isNameValid = typeof fullName === 'string' && fullName.trim().length > 0;
  const isAmountValid = !Number.isNaN(numericAmount) && numericAmount > 0;

  if (isCardValid && isExpValid && isCvvValid && isNameValid && isAmountValid) {
    return res.status(200).json({
      ...baseResponse,
      id: `sp_ok_${Date.now()}`,
      status: 'SUCCESS',
      status_detail: 'Transacción aprobada exitosamente',
      authorization_code: `AUTH-${Math.floor(100000 + Math.random() * 900000)}`,
      reference: `REF-SNAIL-${Math.floor(1000 + Math.random() * 9000)}`,
    });
  }

  return res.status(400).json({
    ...baseResponse,
    id: `sp_err_${Date.now()}`,
    status: 'TRANSACTION_ERROR',
    status_detail: 'Datos de pago inválidos o transacción rechazada.',
    authorization_code: null,
    reference: 'REF-ERR-400',
  });
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});