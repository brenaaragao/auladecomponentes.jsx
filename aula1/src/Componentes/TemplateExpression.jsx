const TemplateExpression = () => {
    const name="Brena Ellen";

    const data = {
        age: 31,
        job: "programador",
    };
    return (
        <div>
        <p>A soma é{2 + 2}</p>
        <h3> Bem-Vindo {name}</h3>
        <p>
            Sua idade é {data.age} e você trbalha como {data.job}
        </p>
    </div>
    );

};

export default TemplateExpression;