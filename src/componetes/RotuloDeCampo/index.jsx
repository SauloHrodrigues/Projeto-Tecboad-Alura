import './rotulo.estilo.css'
export 
 function RotuloDoCampo({children, htmlFor}) {
    return (
      <label className='rotulo' htmlFor={htmlFor}>
        {children}
      </label>
    )
  }
