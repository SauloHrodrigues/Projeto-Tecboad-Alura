import './campo-formulario.estilo.css';

export function CampoDoFormulario({children}) {
  return(
    <fieldset className="campo-form">
      {children}
    </fieldset>
  )
}
