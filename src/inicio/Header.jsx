import './Header.css';

function Headere() {
    return (
        <header  className='header-full-width'>
            <div className="header-conte" >
                <a href="#" className="logo">Fire Safety Co.</a>
                <nav className="alternativas-conteiner">
                    <ul className='lista-con'>
                        <li><a href="#inicio">Inicio</a></li>
                        <li><a href="#testimonio">Testimonio</a></li>
                        <li><a href="#contacto">Contacto</a></li>
                        <li><button onClick={"#"} className="btn-presupuesto">Solicitar Presupuesto</button></li>
                    </ul>
                </nav>
            </div>

        </header>


    );
}
export default Headere

