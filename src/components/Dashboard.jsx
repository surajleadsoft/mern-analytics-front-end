export default function Dashboard({data}){

    return(
        <>
            <div className="dash-container">
                <h2>Dashboard</h2>
                <div className="grid-container1">
                    <div className="box">
                        <p>Total Expense</p>
                        <h3>₹ {Number(data?.totalExpense).toFixed(2)}</h3>
                    </div>
                    <div className="box">
                        <p>Total Income</p>
                        <h3>₹ {Number(data?.totalIncome).toFixed(2)}</h3>
                    </div>
                    <div className="box">
                        <p>Net Balance</p>
                        <h3>₹ {Number(data?.netBalance).toFixed(2)}</h3>
                    </div>
                </div>
            </div>
        </>
    )
}