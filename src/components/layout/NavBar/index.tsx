import {Container, Link, List} from "./styles"

const NavBar = () => (
  <Container>
    <List className="container">
      <li><Link href="#relogios">Relógios</Link></li>
      <li><Link href="#fones">Fones</Link></li>
      <li><Link href="#utilitarios">Utilitários</Link></li>
    </List>
  </Container>
)

export default NavBar