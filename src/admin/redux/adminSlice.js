import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import api from '../../services/api';

export const loadAdminData = createAsyncThunk('adminData/load', async () => {
  const [products, users, orders] = await Promise.all([
    api.get('/products'), api.get('/users'), api.get('/orders')
  ]);
  return { products: products.data, users: users.data, orders: orders.data };
});
export const saveProduct = createAsyncThunk('adminData/saveProduct', async (product) => {
  if (product.id) return (await api.patch(`/products/${product.id}`, product)).data;
  return (await api.post('/products', product)).data;
});
export const removeProduct = createAsyncThunk('adminData/removeProduct', async (id) => {
  return (await api.patch(`/products/${id}`, { deletedAt: new Date().toISOString() })).data;
});
export const restoreProduct = createAsyncThunk('adminData/restoreProduct', async (id) => {
  return (await api.patch(`/products/${id}`, { deletedAt: null })).data;
});
export const permanentlyDeleteProduct = createAsyncThunk('adminData/permanentlyDeleteProduct', async (id) => {
  await api.delete(`/products/${id}`);
  return id;
});
export const toggleUserBlock = createAsyncThunk('adminData/toggleUserBlock', async (user) => {
  return (await api.patch(`/users/${user.id}`, { blocked: !user.blocked })).data;
});
export const updateOrderStatus = createAsyncThunk('adminData/updateOrderStatus', async ({id,status}) => {
  return (await api.patch(`/orders/${id}`, {status})).data;
});
const adminSlice = createSlice({
 name:'adminData', initialState:{products:[],users:[],orders:[],loading:false,error:null}, reducers:{},
 extraReducers(builder){
  builder.addCase(loadAdminData.pending,s=>{s.loading=true;s.error=null})
   .addCase(loadAdminData.fulfilled,(s,a)=>{s.loading=false;Object.assign(s,a.payload)})
   .addCase(loadAdminData.rejected,(s,a)=>{s.loading=false;s.error=a.error.message})
   .addCase(saveProduct.fulfilled,(s,a)=>{const i=s.products.findIndex(p=>String(p.id)===String(a.payload.id));if(i<0)s.products.unshift(a.payload);else s.products[i]=a.payload})
   .addCase(removeProduct.fulfilled,(s,a)=>{const i=s.products.findIndex(p=>String(p.id)===String(a.payload.id));if(i>=0)s.products[i]=a.payload})
   .addCase(restoreProduct.fulfilled,(s,a)=>{const i=s.products.findIndex(p=>String(p.id)===String(a.payload.id));if(i>=0)s.products[i]=a.payload})
   .addCase(permanentlyDeleteProduct.fulfilled,(s,a)=>{s.products=s.products.filter(p=>String(p.id)!==String(a.payload))})
   .addCase(toggleUserBlock.fulfilled,(s,a)=>{const i=s.users.findIndex(u=>String(u.id)===String(a.payload.id));if(i>=0)s.users[i]=a.payload})
   .addCase(updateOrderStatus.fulfilled,(s,a)=>{const i=s.orders.findIndex(o=>String(o.id)===String(a.payload.id));if(i>=0)s.orders[i]=a.payload});
 }
});
export default adminSlice.reducer;
