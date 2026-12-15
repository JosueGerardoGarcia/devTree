import { Router } from 'express'

const router = Router();

// Autenticacion y registros

router.post('/auth/register', (req, res) => {
    console.log('Desde register', req.body);
})
export default router
