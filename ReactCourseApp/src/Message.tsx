//Por convención, se debe capitalizar la primera letra de cada palabra a la hora de nombrar una función,  en este caso un componente funcional (componente creado a partir de una función) (convención PascalCasing)
function Message() {
    //Aqui dentro ponemos lo que queremos que nuestro componente muestre, con JSX (JavaScript XML). JSX nos permite crear contenido dinámico fácilmente.
    const name = '';
    if (name)
        return <h1>Hola {name}</h1>;
    return <h1>Hello World</h1>;
}

export default Message;