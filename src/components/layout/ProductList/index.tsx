import Product from "../../ui/Product";
import { Container, List } from "./styles";
import type { ListProducts } from "../../../utils/product";
import NameSection from "../../ui/NameSection";

const ProductList = ({ products, children }: ListProducts) => (
  <>
    <section>
      <NameSection children={children} />
      <Container>
        <List>
          {products?.map((product) => (
            <li key={product.id}>
            <Product
              img={product.img}
              title={product.title}
              description={product.description}
            />
          </li>
          ))}
        </List>
      </Container>
    </section>
  </>
)

export default ProductList