import type {ReactNode} from "react"
import { Container } from "./styles"

type Props = {
  children: ReactNode
}

const NameSection = ({ children }: Props) => (
  <Container>
    {children}
  </Container>
)

export default NameSection