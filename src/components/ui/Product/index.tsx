import { Card, Imagem, Link } from './styles'

type Props = {
  id?: string
  img: string
  title: string
  description: string
}

const Product = ({ img, title, description }: Props) => (
  <Card>
    <Imagem src={img} alt="relogio digital" />
    <h3>{title}</h3>
    <p>{description}</p>
    <Link>Saiba Mais</Link>
  </Card>
)

export default Product