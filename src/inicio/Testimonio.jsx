import './Testimonio.css';

function Testimonio(props) {
    return (
        <div className="testimonio-card">
            <span>{props.texto}</span>
            <div className="autor-info">
                <div className="autor-texto">
                    <h2 className="nombre">{props.nombre}</h2>
                    <h3 className="cargo">{props.cargo}</h3>
                </div>
                

            </div>

        </div>

    );
}

export default function Cardtestimonio() {
    return (
        <div id='testimonio' className="testimonial-section">
            <h1>Lo que dicen nuestros clientes</h1>
            <div className="contenedor-testimonios">
                <Testimonio
                    texto="Este servicio de protección contra incendios me brindó la tranquilidad que necesitaba para mi hogar. La instalación fue rápida y el equipo es altamente confiable."
                    nombre="Juan Pérez"
                    cargo="Gerente de Seguridad Tech Corp"

                />

                <Testimonio
                    texto="La fiabilidad y eficiencia del sistema de protección contra incendios superaron mis expectativas. El equipo de soporte siempre estuvo disponible para resolver mis dudas."
                    nombre="Ana Gómez"
                    cargo="Directora de Operaciones SafeHome"
                />

                <Testimonio
                    texto="Un servicio excepcional que combina tecnología avanzada con un equipo de profesionales dedicados. Me siento seguro sabiendo que mi propiedad está protegida."
                    nombre="Carlos Rodríguez"
                    cargo="Propietario de Inversiones Seguras"
                />
            </div>
        </div>
    );
}