import { useState } from "react";


function SalaryCalculator (){

const [stipendio, setStipendio] = useState(0);

return (

<h2>{stipendio}</h2>

);

}

export default SalaryCalculator;