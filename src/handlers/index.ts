import type { Request, Response } from 'express'
import slug from 'slug'
import User from "../models/User.ts";
import { checkPassowrd, hashPassword } from '../utils/auth.ts';
import { handleError } from '../utils/handleCustomErrors.ts';

export const createAccount = async (req: Request, res: Response) => {

    const { email, password } = req.body;
    if ((await User.findOne({ email }))) {
        return handleError('El usuario ya esta registrado', 409, res)
    }
    const handle = slug(req.body.handle, '');
    if ((await User.findOne({ handle }))) {
        return handleError('Nombre de usuario no disponible', 409, res)
    }

    const user = new User(req.body);
    user.password = await hashPassword(password);
    user.handle = handle;
    await user.save();

    res.status(201).json({
        msg: 'Servicio creado correctamente',
        status: 'Exitoso'
    });

};



export const login = async (req: Request, res: Response) => {

    //  Desestructuración del request
    const { email, password } = req.body;
    // Comprobar si el usuario existe
    const user = await User.findOne({ email });

    // Si no existe retornar 401

    if (!user) {
        return handleError('El usuario no existe', 401, res)
    }
    const isPasswordCorrect = await checkPassowrd(password, user.password);
    if (!isPasswordCorrect) res.status(401).json({ mesage: 'Credenciales invalidas' })

    res.status(200).json({ message: 'Usuario autenticado' })
}
// Forma 1 de guardar usuarios
// await User.create(req.body);
// Forma 2 de Guardar usuarios RECOMENDADA