import primero from '../Image/primero.png';
import segundo from '../Image/segundo.png';
import tercero from '../Image/tercero.png';
import cuarto from '../Image/cuarto.png';
import '../inicio/Servicio.css';
function Servicio(props) {
    return (
        <div className="servicio-card" >
            <img src={props.imagen} alt="" />
            <h2>{props.titulo}</h2>
            <p>{props.descripcion}</p>
        </div>
    );
}

export default function Proteccion() {
    return (
        <div  className="proteccion-section">
            <h1>Nuestro Servicio de Protección Contra Incendios </h1>
            <div className="servicios-container ">
                <Servicio
                    imagen={primero}
                    titulo="Instalación y Protección"
                    descripcion="Ofrecemos servicios de instalación y protección para garantizar la seguridad de tu hogar."
                />
                <Servicio
                    imagen={segundo}
                    titulo="Mantenimiento y Soporte"
                    descripcion="Mantenimiento regular y soporte técnico para asegurar que tus sistemas de seguridad funcionen de manera óptima."
                />
                <Servicio
                    imagen={tercero}
                    titulo="Alarmas y Monitoreo"
                    descripcion="Sistemas de alarmas avanzados y servicios de monitoreo 24/7 para proteger tu propiedad contra intrusiones y emergencias."
                />

                <Servicio
                    imagen={cuarto}
                    titulo="Capacitación y Consultoría"
                    descripcion="Capacitación especializada en el uso de sistemas de seguridad y consultoría para la implementación de soluciones efectivas. "
                />
            </div>
        </div>
    );
}