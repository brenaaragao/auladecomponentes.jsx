const Events = () => {
    const hundleClick = () => {
        console.log("Executou clique")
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
        </div>
    );
};
export default Events;