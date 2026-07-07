import logo from '../../../../assets/images/logo.png'
import { Container, ContainerItem, Logo, NomeMarca } from './styles'

const Header = () => (
  <Container>
    <ContainerItem className='container'>
      <Logo src={logo} alt='logo da marca' />
      <NomeMarca>GTS-Brasil</NomeMarca>
    </ContainerItem>
  </Container>
)

export default Header