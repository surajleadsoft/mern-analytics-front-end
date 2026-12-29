import { Toaster } from 'react-hot-toast'
import './App.css'
import TransactionForm from './components/TransactionForm'
import TransactionList from './components/TransactionList'
import { useCallback, useEffect, useState } from 'react'
import { createTransaction, deleteTransaction, fetchAnalytics, fetchTransactions, updateTransaction } from './services/api'
import Dashboard from './components/Dashboard'

function App() {

  const [transactions,setTransactions] = useState([])
  const [analytics,setAnalytics] = useState(null)
  const [filterType,setFilterType] = useState('')
  const [editItem,setEditItem] = useState(null)
  const [error,setError] = useState('')

  const loadData = useCallback(async()=>{
    setError('')
    const params = filterType ? {type:filterType} : {}
    const [txtRes,statsRes] = await Promise.all([
      fetchTransactions(params),
      fetchAnalytics()
    ])
    
    setTransactions(txtRes.data.data)
    setAnalytics(statsRes.data.data)
    
  },[filterType])
  
  useEffect(()=>{
    loadData()
  },[loadData])

  const handleFormSubmit = async(data)=>{
    try{
      let res = null
      if(editItem){
        res = await updateTransaction(editItem?._id,data)        
      } else{
        res = await createTransaction(data)
      }
      if(res?.data?.status === false){
        setError(res.data.message)
        return
      }
      await loadData()
    }catch(error){
      setError(error.response?.data?.message)
    }
  }

  const handleDelete = async(id)=>{
    if(!window.confirm('Do you want to delete this transaction?')) return
    try{
      await deleteTransaction(id)
      await loadData()
    }catch(error){
      setError('Failed to delete transaction')
    }
  }

  return (
    <>
      <Toaster
        position="top-center"
        reverseOrder={false}
        gutter={8}
        containerClassName=""
        containerStyle={{}}
        toasterId="default"
        toastOptions={{
          className: '',
          duration: 5000,
          removeDelay: 1000,
          style: {
            background: '#363636',
            color: '#fff',
          },
          success: {
            duration: 3000,
            iconTheme: {
              primary: 'green',
              secondary: 'black',
            },
          },
        }}
      />

      <div className="container">
        <div className="header">
          <h1>Financial Tracker</h1>
          {error && <div className="error-box">
            <p>{error}</p>
          </div>}
        </div>
        <Dashboard data={analytics?.summary} />
        <TransactionForm handleFormSubmit={handleFormSubmit} editItem={editItem} setEditItem={setEditItem} />
        <TransactionList transactions = {transactions} setFilterType={setFilterType} handleDelete={handleDelete} setEditItem={setEditItem} />
      </div>


    </>
  )
}

export default App
