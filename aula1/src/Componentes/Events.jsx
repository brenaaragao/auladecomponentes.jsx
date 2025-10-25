const Events = () => {
    const hundleClick = () => {
        console.log("Executou clique")
    }
    const renderSomething = (x) =>{
        if(x){
            return <h1>Processo em Renderizamento!</h1>
        }else{
            return <h1>Processo Rederizado!</h1>
        }
        }
    return (
        <div>
            <div>
                <button onClick ={() => console.log("testando um evento")}>
                    Clique aqui
                </button>
            </div>
        <div>
            <button onClick={hundleClick}> Novo Clique </button>
        </div>
        {renderSomething(true)}
        </div>
    );
};
export default Events;