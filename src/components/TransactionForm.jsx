import { useEffect, useState } from "react"

export default function TransactionForm({handleFormSubmit, editItem,setEditItem}){
    const [formData,setFormData] = useState({
        title:'',
        amount:'',
        type:'income',
        category:''
    })
    const handleChange=(e)=>{
        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        })
    }
    const handleSubmit=(e)=>{
        e.preventDefault()
        handleFormSubmit({...formData,amount:Number(formData.amount)})        
        setFormData({
            title:'',
            amount:'',
            type:'',
            category:''
        })
        setEditItem(null)
    }

    const handleReset=()=>{
        setEditItem(null)
        setFormData({
            title:'',
            amount:'',
            type:'',
            category:''
        })
    }

    useEffect(()=>{
        if(editItem){
            console.log(editItem)
            setFormData({
                title:editItem?.title,
                amount:editItem?.amount,
                type:editItem?.type,
                category:editItem?.category
            })
        }
    },[editItem])

    return(
        <>
            <form className="trans-form" onSubmit={handleSubmit} onReset={handleReset}>
                <h2>{editItem ? "Update Your Transaction" : "Add Your Transaction"}</h2>
                <div className="grid-container">
                    <input required name='title' value={formData.title} onChange={handleChange} type='text'/>
                    <input required onChange={handleChange} name='amount' value={formData.amount} type='number'/>
                    <select required onChange={handleChange} name='type' value={formData.type}>
                        <option value='income'>Income</option>
                        <option value='expense'>Expense</option>
                    </select>
                    <select required onChange={handleChange} name='category' value={formData.category}>
                        <option value='Salary'>Salary</option>
                        <option value='Freelance'>Freelance</option>
                        <option value='Utilities'>Utilities</option>
                        <option value='Food'>Food</option>
                        <option value='Tech'>Tech</option>
                        <option value='Others'>Others</option>
                    </select>
                    <button type='submit'>{editItem ? "Update Transaction" : "Add Transaction"}</button>
                    {editItem && <button className="cancel" type="reset">Cancel</button>}
                </div>
            </form>
        </>
    )
}