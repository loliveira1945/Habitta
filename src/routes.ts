import { Router } from "express";

import { CreateUserController } from './controllers/user/CreateUserController';
import { AuthUserController } from './controllers/user/AuthUserController';
import { DetailUserController } from './controllers/user/DetailUserController';

import { isAuthenticated } from './middlewares/isAuthenticated';

import { CreatePropertyController } from './controllers/property/CreatePropertyController';
import { ListPropertiesController } from './controllers/property/ListPropertiesController';
import { DetailPropertyController } from './controllers/property/DetailPropertyController';

const router = Router();

router.post('/user', new CreateUserController().handle);
router.post('/auth', new AuthUserController().handle);
router.get('/me', isAuthenticated, new DetailUserController().handle);

router.post('/property', isAuthenticated, new CreatePropertyController().handle);
router.get('/properties', new ListPropertiesController().handle);
router.get('/property/:id', new DetailPropertyController().handle);

export { router };
