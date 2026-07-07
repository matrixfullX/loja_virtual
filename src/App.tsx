import Footer from "./components/layout/Footer"
import Header from "./components/layout/Header"
import NavBar from "./components/layout/NavBar"

import { relogiosDigital } from "./data/relogiosDigital"
import { fones } from "./data/fones"
import { utilitarios } from "./data/utilitarios"

import ProductList from "./components/layout/ProductList"
import GlobalStyle from "./globalstyles"


function App() {
  return (
    <>
      <GlobalStyle />
        <Header />
        <NavBar />
      <div className="container">
        <ProductList children="Relogios" products={relogiosDigital} />
        <ProductList children="Fones" products={fones} />
        <ProductList children="Utilitários" products={utilitarios} />
      </div>
        <Footer />
    </>
  )
}

export default App
