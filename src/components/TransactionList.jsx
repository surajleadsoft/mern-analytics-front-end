export default function TransactionList({ transactions, setFilterType, handleDelete,setEditItem }) {
    return (
        <>
            <div className="table-container">
                {
                    transactions.length === 0 &&
                    <div className="details">
                        <p>No transactions available</p>
                    </div>
                }
                {
                    transactions.length > 0 &&
                    <>
                        <div className="filter">
                            <h2>Transactions</h2>
                            <select onChange={(e)=>setFilterType(e.target.value)}>
                                <option value='income'>Income only</option>
                                <option value='expense'>Expense only</option>
                            </select>
                        </div>
                        <table>
                            <thead>
                                <tr>
                                    <th>#</th>
                                    <th>Details</th>
                                    <th>Type</th>
                                    <th>Amount</th>
                                    <th>Category</th>
                                    <th></th>
                                </tr>
                            </thead>
                            <tbody>
                                {
                                    transactions.map((item,idx)=>{
                                        return(
                                            <tr key={idx}>
                                                <td>{idx+1}</td>
                                                <td>{item.title}</td>
                                                <td className="center">
                                                    <p className={item.type === 'income' ? 'income-badge' : 'expense-badge'}>
                                                        {item.type}
                                                    </p>
                                                </td>
                                                <td className={item.type}>{`${item.type ==='income' ? '+' :'-'} ${Number(item.amount).toFixed(2)}`}</td>
                                                <td>{item.category}</td>
                                                <td className="action-btns">
                                                    <button onClick={()=>setEditItem(item)}>Edit</button>
                                                    <button onClick={()=>handleDelete(item._id)}>Delete</button>
                                                </td>
                                            </tr>
                                        )
                                    })
                                }
                                
                            </tbody>
                        </table>
                    </>
                }
            </div>
        </>
    )
}