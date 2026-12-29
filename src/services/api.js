import axios from "axios"

const API = axios.create({
    baseURL:'https://mern-analytics-back-end.vercel.app/transaction',
    headers:{'Content-Type':'application/json'}
})

export const createTransaction = (data)=> API.post('/create',data)
export const updateTransaction = (id,data) => API.put(`/update/${id}`,data)
export const deleteTransaction = (id) => API.delete(`/delete/${id}`)
export const fetchTransactions = (params) => API.get('/get',{params})
export const fetchAnalytics = () => API.get('/analytics')