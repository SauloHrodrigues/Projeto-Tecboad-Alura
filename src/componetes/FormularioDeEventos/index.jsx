import { TituloDoFormulario } from "../TituloDoFormulario";
import { CampoDoFormulario } from "../CampoDoFormulario";
import { RotuloDoCampo } from "../RotuloDeCampo"
import { CampoDeEntrada } from "../CampoDeEntrada"
import "./formulario-de-evento.estilos.css"
import { Botao } from "../Botao";
import { ListaSuspensa } from "../ListaSuspensa";

export function FormularioDeEventos() {
  return (
    <form className="teste-form">
      <TituloDoFormulario> Preencha para criar um evento?  </TituloDoFormulario>

      <div className="campos">
        <CampoDoFormulario>
          <RotuloDoCampo htmlFor="nome">Qual o nome do evento?</RotuloDoCampo>
          <CampoDeEntrada id="nome" name="nome" type="text" placeholder="Digite o nome do evento" />
        </CampoDoFormulario>

        <CampoDoFormulario>
          <RotuloDoCampo htmlFor="data">Data do evento?</RotuloDoCampo>
          <CampoDeEntrada type="date" id="data" name="data" placeholder="Digite a data do evento" />
        </CampoDoFormulario>

        <CampoDoFormulario>
          <RotuloDoCampo htmlFor="dataEvento">Tema do evento</RotuloDoCampo>
          <ListaSuspensa>

          </ListaSuspensa>
        </CampoDoFormulario>
      </div>
       <div className='acoes'>
          <Botao>
            Criar evento
          </Botao>
          </div>
    </form>
  )
}