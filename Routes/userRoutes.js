import express from 'express';
import { create, updateuser, deleteOneuser, login, gmailLogin, fetch, getCurrentUser, createUserOrder, getAllUserOrders, getUserOrders, getUserOrderById, updateUserOrderStatus } from '../controller/userController.js';
const route=express.Router();

route.get('/fetch', fetch);
route.get('/current', getCurrentUser);
route.post('/create',create);
route.put('/update/:id',updateuser);
route.delete('/delete/:id',deleteOneuser);
route.post('/login',login);
route.post('/gmailLogin',gmailLogin);
route.post('/createOrder',createUserOrder);
route.get('/getAllOrders',getAllUserOrders);
route.get('/getUserOrders',getUserOrders);
route.get('/getUserOrderById/:orderId',getUserOrderById);
route.put('/updateUserOrderStatus/:orderId',updateUserOrderStatus);
export default route;