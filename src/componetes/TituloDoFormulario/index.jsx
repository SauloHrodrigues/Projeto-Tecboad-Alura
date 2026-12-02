import './titulo-formulario.estilo.css';

// no react componentes são funçoes qu começam com letra maiusculas
// function TituloDoFormulario(props) {
export function TituloDoFormulario({children}) {
  return (
    // <h2>{props.children}</h2>
    <h2 className='titulo-formulario'>{children}</h2>
  )
}