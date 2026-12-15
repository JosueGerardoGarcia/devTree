import { Router } from 'express'
import { body } from 'express-validator'
import { createAccount, login } from './handlers/index.ts';
import { handleInputErrors } from './middleware/validation.ts';

const router = Router();

// Autenticacion y registros
router.post('/auth/register',
    body('handle')
        .notEmpty()
        .withMessage('El campo handle no puede ir vacío'),
    body('name')
        .notEmpty()
        .withMessage('El campo name no puede ir vacío'),
    body('email')
        .notEmpty()
        .isEmail()
        .withMessage('E-mail no valido'),
    body('password')
        .isLength({ min: 8 })
        .withMessage('El campo password es muy corta, minimo 8'),
    createAccount,
    handleInputErrors);

router.post('/auth/login',
    body('email')
        .isEmail()
        .withMessage('E-mail no valido'),

    body('password')
        .notEmpty()
        .withMessage('El campo password es obligatorio'),

    login,
    handleInputErrors)
export default router
