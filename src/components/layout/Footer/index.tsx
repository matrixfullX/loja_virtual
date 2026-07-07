import { Container } from './styles'

const curretYear = new Date().getFullYear()

const Footer = () => (
  <Container>
    <p>{curretYear} &copy; GTS-Brasil Todos os direitos reservados</p>
  </Container>
)

export default Footer