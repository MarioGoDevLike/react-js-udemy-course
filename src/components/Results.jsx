import { calculateInvestmentResults, formatter } from "../util/investment";


export default function Results({inputValue, hasChanged}) {
    let valueChanged = hasChanged;
    let tenYearsData = [];

    if (!valueChanged) {
        return <p className="center">No investment calculated yet.</p>;
    }else{
        tenYearsData = calculateInvestmentResults({
            initialInvestment: +inputValue.initialInvestment,
            annualInvestment: +inputValue.annualInvestment,
            expectedReturn: +inputValue.expectedReturn,
            duration: +inputValue.duration,
        });
        valueChanged = false;
    }
    

    return <table id="result">
        <thead>
            <tr>
                <th>Year</th>
                <th>Investment Value</th>
                <th>Interest (Year)</th>
                <th>Total Interest</th>
                <th>Invested Capital</th>
            </tr>
        </thead>
        <tbody>
        {tenYearsData.map((data) => {
            const year = data.year;
            const investmentValue = inputValue.initialInvestment;
            const interest = data.interest;
            const valueEndOfYear = data.valueEndOfYear;
            const investedCapital = data.annualInvestment;
            return <tr key={year}>
                <td>{year}</td>
                <td>{formatter.format(valueEndOfYear)}</td>  
                <td>{formatter.format(interest)}</td>
                <td>{formatter.format(investedCapital)}</td>
                <td>{formatter.format(valueEndOfYear - interest)}</td>
            </tr>

        })}
        </tbody>

    </table>;
}